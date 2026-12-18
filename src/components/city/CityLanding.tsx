'use client';

import { memo, useEffect, type ReactNode } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { PER_PAGE } from '@/components/property/CityContent';
import { cityPagerHtml } from '@/components/city/cityPager';
import { areaPath } from '@/lib/areaLinks';
import { locationTypePath } from '@/lib/utils';
import type { BackendProperty } from '@/lib/api';

type W = Window & Record<string, unknown>;

// Renders an approved city landing design and wires up its inline handlers
// (filters, FAQ accordion, enquiry modal) exactly as the original page did.
const norm = (s: string) => s.toLowerCase().replace(/\(.*?\)/g, '').replace(/[^a-z0-9]/g, '');

// Keep the listing HTML stable while its filters update individual cards.
const LandingHtml = memo(function LandingHtml({ html }: { html: string }) {
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
});

export function CityLanding({ html, guide }: { html: string; guide: ReactNode }) {
  const router = useRouter();
  const queryString = useSearchParams().toString();
  useEffect(() => {
    const $ = (id: string) => document.getElementById(id);
    const areaFilter = $('areaFilter') as HTMLSelectElement | null;
    const typeBoxes = Array.from(document.querySelectorAll<HTMLInputElement>('.apt-type-checkbox'));
    const resetBtn = $('resetFiltersBtn');
    const grid = $('propertyGrid');
    const badge = $('propertyCountBadge');
    const empty = $('emptyState');
    let cards = Array.from(document.querySelectorAll<HTMLElement>('.property-card'));
    const modal = $('enquireModal');
    const modalTitle = $('modalTitle');
    const summary = $('modalPropertySummary');
    const form = $('enquiryForm');
    const success = $('enquirySuccess');
    if (!areaFilter || !grid || !badge || !empty || !modal) return;

    const pager = $('cityPagination');
    const basePath = pager?.dataset.base || '/';
    const routePage = Number(pager?.dataset.page) || 1;
    const totalCount = Number(pager?.dataset.total) || cards.length;
    const cityId = Number(pager?.dataset.cityId);
    // On a type page (/in/mumbai/2-bhk/) the server already filtered the cards, so no refetch is needed
    const serverType = pager?.dataset.type || '';
    const cityName = (basePath.split('/')[2] || '').replace(/^./, (letter) => letter.toUpperCase());
    let filtered = false;
    let allCardsLoaded = false;
    let loadPromise: Promise<void> | null = null;
    let filterRequest = 0;

    const ensureAllCards = () => {
      if (allCardsLoaded || !cityId) return Promise.resolve();
      loadPromise ??= Promise.all([
        fetch(`/api/location-data?city_id=${cityId}&view=cards`).then(async (response) => {
          if (!response.ok) throw new Error('Failed to load location properties');
          return response.json() as Promise<{ items: BackendProperty[]; total: number }>;
        }),
        import('@/components/city/cityLandingData'),
        import('@/lib/propertyAreas'),
      ]).then(([result, { renderCityCards }, { propertyAreas }]) => {
        grid.innerHTML = renderCityCards(result.items, cityName);
        cards = Array.from(grid.querySelectorAll<HTMLElement>('.property-card'));
        const existingAreas = new Set(Array.from(areaFilter.options, (option) => option.value));
        for (const area of propertyAreas(result.items, cityName)) {
          if (!existingAreas.has(area)) areaFilter.add(new Option(area, area));
        }
        allCardsLoaded = true;
      }).catch((error) => {
        loadPromise = null;
        throw error;
      });
      return loadPromise;
    };

    // Show one page of the matching cards and redraw the page links
    const applyFilters = async (page?: number) => {
      const request = ++filterRequest;
      const area = areaFilter.value;
      const types = typeBoxes.filter((c) => c.checked).map((c) => c.value);
      const serverState = area === 'ALL' && types.length === (serverType ? 1 : 0) && (types[0] || '') === serverType;
      filtered = !serverState;
      if (filtered && !allCardsLoaded) {
        try {
          await ensureAllCards();
        } catch {
          badge.textContent = 'Unable to load filtered properties. Please try again.';
          return;
        }
        if (request !== filterRequest) return;
      }
      const matches = cards.filter(
        (card) =>
          (area === 'ALL' || card.dataset.area === area) &&
          (types.length === 0 || types.includes(card.dataset.type || '')),
      );
      const n = filtered ? matches.length : totalCount;
      const totalPages = Math.max(1, Math.ceil(n / PER_PAGE));
      const current = Math.min(page ?? (filtered ? 1 : routePage), totalPages);
      const shown = new Set(!filtered && !allCardsLoaded
        ? matches
        : matches.slice((current - 1) * PER_PAGE, current * PER_PAGE));
      cards.forEach((card) => card.classList.toggle('hidden', !shown.has(card)));
      badge.textContent = `Showing ${n} ${n === 1 ? 'Property' : 'Properties'}`;
      grid.classList.toggle('hidden', n === 0);
      empty.classList.toggle('hidden', n !== 0);
      if (pager) pager.innerHTML = cityPagerHtml(basePath, current, totalPages);
    };
    // Unfiltered: links load the real /page/N/ URL. Filtered: switch pages in place.
    const onPagerClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[data-page]');
      if (!link || !filtered) return;
      e.preventDefault();
      applyFilters(Number(link.dataset.page));
      grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
    const resetAllFilters = () => {
      areaFilter.value = 'ALL';
      typeBoxes.forEach((c) => (c.checked = false));
      applyFilters();
    };
    const closeEnquireModal = () => {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    };
    const onBackdrop = (e: MouseEvent) => {
      if (e.target === modal) closeEnquireModal();
    };

    const w = window as unknown as W;
    const globals: Record<string, unknown> = {
      quickFilterArea: async (a: string, scroll = false) => {
        await ensureAllCards().catch(() => undefined);
        areaFilter.value = a;
        applyFilters();
        if (scroll) document.getElementById('properties-section')?.scrollIntoView({ behavior: 'smooth' });
      },
      resetAllFilters,
      // Hero search: area + apartment type, then jump to the listings
      heroSearch: async (area: string, type: string, scroll = true) => {
        if (area) await ensureAllCards().catch(() => undefined);
        const opt = Array.from(areaFilter.options).find((o) => o.value !== 'ALL' && norm(o.value) === norm(area));
        areaFilter.value = opt ? opt.value : 'ALL';
        typeBoxes.forEach((c) => (c.checked = !!type && c.value === type));
        applyFilters();
        if (scroll) document.getElementById('properties-section')?.scrollIntoView({ behavior: 'smooth' });
      },
      toggleFaq: (i: number) => {
        const body = $(`faqBody-${i}`);
        const icon = $(`faqIcon-${i}`);
        if (!body || !icon) return;
        const opening = body.classList.contains('hidden');
        body.classList.toggle('hidden', !opening);
        ['rotate-180', 'bg-amber-100', 'text-[#e08a0b]'].forEach((c) => icon.classList.toggle(c, opening));
      },
      openEnquireModal: (title: string, details = '') => {
        if (modalTitle) modalTitle.textContent = title;
        if (summary) {
          summary.textContent = details ? `Selected Residence: ${title} (${details})` : '';
          summary.classList.toggle('hidden', !details);
        }
        form?.classList.remove('hidden');
        success?.classList.add('hidden');
        modal.classList.remove('hidden');
        modal.classList.add('flex');
      },
      closeEnquireModal,
      handleEnquirySubmit: (e: Event) => {
        e.preventDefault();
        form?.classList.add('hidden');
        success?.classList.remove('hidden');
      },
    };
    Object.assign(w, globals);

    const onAreaChange = () => {
      if (areaFilter.value === 'ALL') return applyFilters();
      const selectedTypes = typeBoxes.filter((box) => box.checked);
      const type = selectedTypes.length === 1 ? selectedTypes[0].value : '';
      router.push(locationTypePath(areaPath(basePath.split('/')[2] || '', areaFilter.value), type));
    };
    const onTypeChange = () => applyFilters();
    areaFilter.addEventListener('change', onAreaChange);
    typeBoxes.forEach((c) => c.addEventListener('change', onTypeChange));
    pager?.addEventListener('click', onPagerClick);
    resetBtn?.addEventListener('click', resetAllFilters);
    modal.addEventListener('click', onBackdrop);

    // Apply filters encoded in the city URL, including same-page navigation.
    const qs = new URLSearchParams(window.location.search);
    if (qs.get('area') || qs.get('type')) {
      (w.heroSearch as (a: string, t: string) => void)(qs.get('area') || '', qs.get('type') || '');
    } else if (serverType) {
      // Type page: tick its type without refetching or scrolling
      (w.heroSearch as (a: string, t: string, scroll: boolean) => void)('', serverType, false);
    } else {
      resetAllFilters();
    }

    return () => {
      areaFilter.removeEventListener('change', onAreaChange);
      typeBoxes.forEach((c) => c.removeEventListener('change', onTypeChange));
      pager?.removeEventListener('click', onPagerClick);
      resetBtn?.removeEventListener('click', resetAllFilters);
      modal.removeEventListener('click', onBackdrop);
      Object.keys(globals).forEach((k) => delete w[k]);
    };
  }, [html, queryString, router]);

  const [listings, editorial] = html.split('<!--CITY_GUIDE-->', 2);
  return (
    <div className="city-landing bg-slate-50 text-slate-800 antialiased">
      <LandingHtml html={listings} />
      {guide}
      {editorial && <LandingHtml html={editorial} />}
    </div>
  );
}
