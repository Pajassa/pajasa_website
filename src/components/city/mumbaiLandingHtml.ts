// City landing content from the approved Google Sites design
// (https://sites.google.com/view/pajasademo/full-page-embed),
// minus its own header and footer, recoloured to the PAJASA light theme.
// Behaviour (filters, FAQ, enquiry pop-up) lives in CityLanding.tsx.
export const MUMBAI_LANDING_HTML = `
<section id="home" class="relative overflow-hidden bg-[#1E1B4B]">
    <div class="relative w-full sm:min-h-[540px] lg:min-h-[600px]">
      <div class="relative z-10 max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 justify-center sm:min-h-[540px] lg:min-h-[600px] px-4 sm:px-10 lg:px-8 py-8 sm:py-16">
        <div class="max-w-xl space-y-3 sm:space-y-5">
          <h1 class="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]">
            <span class="text-[#F59A16]">PREMIUM</span> Service Apartments in <span class="text-[#F59A16]">Mumbai</span>
          </h1>
          <p class="text-sm sm:text-lg text-white/90 font-medium leading-relaxed">
            Fully Furnished Service Apartments in Mumbai for Business Stays, Relocations &amp; Extended Stays.
          </p>
        </div>
        <div id="heroSearchMount" data-city="mumbai" class="w-full sm:max-w-sm lg:w-[380px] shrink-0 mx-auto lg:mx-0 min-h-[330px] sm:min-h-[380px]"></div>
      </div>
    </div>
  </section>

  <!-- ===================================================================== -->
  <!-- 3. PROPERTY SEARCH & 10x2 LISTING SECTION                             -->
  <!-- ===================================================================== -->
  <section id="properties-section" class="py-14 lg:py-20 bg-slate-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        <!-- LEFT FILTER SIDEBAR (Sticky on Desktop) -->
        <aside class="hidden" aria-hidden="true">
          <div class="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <div class="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 class="font-display font-bold text-base text-[#3F3F3F] flex items-center gap-2">
                <svg class="w-4 h-4 text-[#F59A16]" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                <span>Filter Properties</span>
              </h3>
              <button id="resetFiltersBtn" type="button" class="text-xs font-semibold text-[#F59A16] hover:text-[#e08a0b] cursor-pointer">
                Reset All
              </button>
            </div>

            <!-- Search by Area Dropdown -->
            <div class="mt-5">
              <label for="areaFilter" class="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Search by Area
              </label>
              <select id="areaFilter" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-medium text-[#3F3F3F] focus:outline-none focus:ring-2 focus:ring-[#F59A16]">
                <option value="ALL">All Areas in Mumbai</option><!--CITY_AREAS-->
              </select>
            </div>

            <!-- Apartment Type Checkboxes -->
            <div class="mt-6">
              <span class="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Apartment Type
              </span>
              <div class="space-y-2.5 text-sm text-slate-700"><!--CITY_TYPES--></div>
            </div>
          </div>

          <!-- Dark Executive Callout Box -->
          <div class="bg-white rounded-2xl p-6 text-[#3F3F3F] shadow-sm border border-[#E8E8E8]">
            <span class="text-[11px] font-bold uppercase tracking-widest text-[#F59A16] block">BULK / TEAM STAY?</span>
            <p class="mt-2 text-sm text-[#666666] leading-relaxed">
              Get special monthly corporate rates with GST invoice.
            </p>
            <button type="button" onclick="openEnquireModal('Bulk / Team Stay Corporate Tariff')" class="mt-4 w-full py-2.5 px-4 rounded-xl bg-[#F59A16] hover:bg-[#e08a0b] text-[#3F3F3F] font-display font-bold text-xs transition-colors cursor-pointer">
              Request Corporate Tariff
            </button>
          </div>
        </aside>

        <!-- RIGHT PROPERTY LISTING CARDS (10x2 Grid = 20 Properties) -->
        <div class="lg:col-span-12">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <h2 class="font-display font-extrabold text-2xl sm:text-3xl text-[#3F3F3F]">
                Luxury Service Apartments in Mumbai
              </h2>
            </div>
            <span id="propertyCountBadge" class="inline-flex items-center px-4 py-1.5 rounded-full bg-[#F59A16] border border-[#F59A16] text-xs font-bold text-[#1f1f1f] shadow-2xs self-start sm:self-auto"><!--CITY_COUNT--></span>
          </div>

          <!-- 10x2 Property Grid: All 20 Cards Present in HTML DOM by Default -->
          <div id="propertyGrid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"><!--CITY_CARDS--></div>

          <!-- Empty Filter State -->
          <div id="emptyState" class="hidden bg-white rounded-2xl border border-slate-200 p-12 text-center mt-6">
            <h3 class="font-display font-bold text-lg text-[#3F3F3F]">No properties match your selected filters</h3>
            <p class="text-sm text-slate-500 mt-1">Try selecting a different Mumbai area or resetting your apartment type checkboxes.</p>
            <button type="button" onclick="resetAllFilters()" class="mt-5 px-5 py-2.5 rounded-xl bg-[#F59A16] text-[#3F3F3F] text-xs font-bold hover:bg-[#e08a0b] transition-colors cursor-pointer">
              Reset Filters
            </button>
          </div>
        </div>

      </div>
    </div>
  </section>

  <!-- ===================================================================== -->
  <!-- 4. WARM CREAM EDITORIAL & COMPARISON SECTIONS (Sections A - D)        -->
  <!-- ===================================================================== -->
  <!--CITY_GUIDE-->
  <section id="about-pajasa" class="pt-16 pb-0 lg:pt-24 lg:pb-0 bg-[#F7F4EE] border-t border-[#E6E1D6]">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">

      <div>
        <h2 class="font-display font-extrabold text-2xl sm:text-3xl text-[#3F3F3F] tracking-tight">
          What Are Serviced Apartments in Mumbai
        </h2>
        <p class="mt-3 text-sm sm:text-base text-[#4B5563] max-w-3xl leading-relaxed">
          Serviced apartments in Mumbai are fully furnished residential spaces available for short-term and long-term stays. Unlike conventional hotel rooms, they typically offer separate living areas, bedrooms and kitchen facilities, providing guests with a more residential experience. Example PAJASA apartments provide fully furnished service apartments in Mumbai and top metro cities in India.
        </p>
      </div>

      <!-- SECTION A: What you get in a Mumbai serviced apartment -->
      <div>
        <h2 class="font-display font-extrabold text-2xl sm:text-3xl text-[#3F3F3F] tracking-tight">
          What Is Included in a Serviced Apartment in Mumbai?
        </h2>

        <!-- 12 crisp white cards in a 4-column grid -->
        <div class="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div class="bg-white rounded-xl border border-[#E6E1D6] p-5 shadow-2xs">
            <h3 class="font-display font-bold text-sm sm:text-base text-[#3F3F3F]">Fully furnished</h3>
            <p class="mt-1.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Living area, bedrooms, wardrobes and quality linen.</p>
          </div>
          <div class="bg-white rounded-xl border border-[#E6E1D6] p-5 shadow-2xs">
            <h3 class="font-display font-bold text-sm sm:text-base text-[#3F3F3F]">Air conditioning and TV</h3>
            <p class="mt-1.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">AC and a flat-screen or Smart TV in the bedrooms.</p>
          </div>
          <div class="relative bg-white rounded-xl border border-[#E6E1D6] p-5 shadow-2xs">
            <svg class="absolute top-3 right-3 w-5 h-5" viewBox="0 0 24 24" fill="#F59A16" role="img" aria-label="Featured amenity"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <h3 class="font-display font-bold text-sm sm:text-base text-[#3F3F3F] pr-6">Dedicated workspace</h3>
            <p class="mt-1.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">A desk and chair so you can work comfortably from home.</p>
          </div>
          <div class="bg-white rounded-xl border border-[#E6E1D6] p-5 shadow-2xs">
            <h3 class="font-display font-bold text-sm sm:text-base text-[#3F3F3F]">High-speed Wi-Fi</h3>
            <p class="mt-1.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Free internet for work from home.</p>
          </div>
          <div class="bg-white rounded-xl border border-[#E6E1D6] p-5 shadow-2xs">
            <h3 class="font-display font-bold text-sm sm:text-base text-[#3F3F3F]">Equipped kitchen</h3>
            <p class="mt-1.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Cook yourself, or have the caretaker prepare homely meals.</p>
          </div>
          <div class="relative bg-white rounded-xl border border-[#E6E1D6] p-5 shadow-2xs">
            <svg class="absolute top-3 right-3 w-5 h-5" viewBox="0 0 24 24" fill="#F59A16" role="img" aria-label="Featured amenity"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <h3 class="font-display font-bold text-sm sm:text-base text-[#3F3F3F] pr-6">Complimentary breakfast</h3>
            <p class="mt-1.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Available in PAJASA apartments; confirm on each listing.</p>
          </div>
          <div class="bg-white rounded-xl border border-[#E6E1D6] p-5 shadow-2xs">
            <h3 class="font-display font-bold text-sm sm:text-base text-[#3F3F3F]">Housekeeping</h3>
            <p class="mt-1.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Daily or weekly cleaning and linen changes.</p>
          </div>
          <div class="relative bg-white rounded-xl border border-[#E6E1D6] p-5 shadow-2xs">
            <svg class="absolute top-3 right-3 w-5 h-5" viewBox="0 0 24 24" fill="#F59A16" role="img" aria-label="Featured amenity"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <h3 class="font-display font-bold text-sm sm:text-base text-[#3F3F3F] pr-6">Dedicated caretaker</h3>
            <p class="mt-1.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">One point of contact for help at any hour.</p>
          </div>
          <div class="bg-white rounded-xl border border-[#E6E1D6] p-5 shadow-2xs">
            <h3 class="font-display font-bold text-sm sm:text-base text-[#3F3F3F]">Power backup</h3>
            <p class="mt-1.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Keeps lights, Wi-Fi and cooling running.</p>
          </div>
          <div class="relative bg-white rounded-xl border border-[#E6E1D6] p-5 shadow-2xs">
            <svg class="absolute top-3 right-3 w-5 h-5" viewBox="0 0 24 24" fill="#F59A16" role="img" aria-label="Featured amenity"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
            <h3 class="font-display font-bold text-sm sm:text-base text-[#3F3F3F] pr-6">GST corporate billing</h3>
            <p class="mt-1.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">GST-compliant invoices for company bookings.</p>
          </div>
          <div class="bg-white rounded-xl border border-[#E6E1D6] p-5 shadow-2xs">
            <h3 class="font-display font-bold text-sm sm:text-base text-[#3F3F3F]">Washing machine and fridge</h3>
            <p class="mt-1.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Laundry and food storage at home.</p>
          </div>
          <div class="bg-white rounded-xl border border-[#E6E1D6] p-5 shadow-2xs">
            <h3 class="font-display font-bold text-sm sm:text-base text-[#3F3F3F]">24/7 security</h3>
            <p class="mt-1.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">CCTV and controlled access in the building.</p>
          </div>
        </div>
      </div>

      <!-- SECTION B: Service apartments in Mumbai by length of stay -->
      <div>
        <h2 class="font-display font-extrabold text-2xl sm:text-3xl text-[#3F3F3F] tracking-tight">
          Service apartments in Mumbai by length of stay
        </h2>
        <p class="mt-3 text-sm sm:text-base text-[#4B5563] max-w-3xl leading-relaxed">
          Whether you need a few nights, a monthly rental or a two-month assignment, the longer you stay the lower your effective nightly cost.
        </p>

        <!-- 5 top-ruled columns -->
        <div class="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          <div class="border-t-2 border-[#F59A16] pt-4">
            <h3 class="font-display font-bold text-base text-[#3F3F3F]">1–6 nights</h3>
            <span class="block text-xs font-bold text-[#F59A16] mt-1">short term rental apartments in mumbai</span>
            <p class="mt-2.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Nightly rates on studios and 1 BHKS, for client meetings and short visits.</p>
          </div>
          <div class="border-t-2 border-[#F59A16] pt-4">
            <h3 class="font-display font-bold text-base text-[#3F3F3F]">1–3 weeks</h3>
            <span class="block text-xs font-bold text-[#F59A16] mt-1">Weekly Service Apartments in Mumbai</span>
            <p class="mt-2.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Weekly stays for audits, site visits and induction programmes.</p>
          </div>
          <div class="border-t-2 border-[#F59A16] pt-4">
            <h3 class="font-display font-bold text-base text-[#3F3F3F]">1 month</h3>
            <span class="block text-xs font-bold text-[#F59A16] mt-1">service apartments in mumbai for 1 month</span>
            <p class="mt-2.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Monthly rentals bring the nightly cost down, with utilities included.</p>
          </div>
          <div class="border-t-2 border-[#F59A16] pt-4">
            <h3 class="font-display font-bold text-base text-[#3F3F3F]">2 months</h3>
            <span class="block text-xs font-bold text-[#F59A16] mt-1">service apartments in mumbai for 2 months or more</span>
            <p class="mt-2.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Service apartments in Mumbai for 2 months suit project phases and house-hunting during a move.</p>
          </div>
          <div class="border-t-2 border-[#F59A16] pt-4">
            <h3 class="font-display font-bold text-base text-[#3F3F3F]">3 months or more</h3>
            <span class="block text-xs font-bold text-[#F59A16] mt-1">service apartments in mumbai monthly basis</span>
            <p class="mt-2.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Extended stay rentals with monthly consolidated GST invoicing.</p>
          </div>
        </div>
      </div>

      <!-- SECTION C: Where to stay in Mumbai -->
      <div>
        <h2 class="font-display font-extrabold text-2xl sm:text-3xl text-[#3F3F3F] tracking-tight">
          Where to stay in Mumbai
        </h2>
        <p class="mt-3 text-sm sm:text-base text-[#4B5563] max-w-3xl leading-relaxed">
          Pick the neighbourhood closest to your office. Each area has its own page with apartments, nearby business parks and transport links.
        </p>

        <!-- 6 white area cards (3x2 grid) -->
        <div class="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div class="bg-white rounded-xl border border-[#E6E1D6] p-6 flex flex-col justify-between shadow-2xs">
            <div>
              <h3 class="font-display font-bold text-lg text-[#3F3F3F]">Service apartments in Powai</h3>
              <p class="mt-2.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                A lakeside business district with the most listings. Popular with teams working at SEEPZ, MIDC and L&amp;T, and for Japanese-expat housing around Hiranandani.
              </p>
            </div>
            <span class="mt-4 block text-xs font-bold text-[#F59A16]">Near SEEPZ, MIDC, IIT Bombay, L&amp;T</span>
          </div>

          <div class="bg-white rounded-xl border border-[#E6E1D6] p-6 flex flex-col justify-between shadow-2xs">
            <div>
              <h3 class="font-display font-bold text-lg text-[#3F3F3F]">Service apartments in BKC</h3>
              <p class="mt-2.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                Mumbai's financial hub for banks, consultancies and global firms, with premium apartments in Bandra East.
              </p>
            </div>
            <span class="mt-4 block text-xs font-bold text-[#F59A16]">Near Bandra Kurla Complex</span>
          </div>

          <div class="bg-white rounded-xl border border-[#E6E1D6] p-6 flex flex-col justify-between shadow-2xs">
            <div>
              <h3 class="font-display font-bold text-lg text-[#3F3F3F]">Service apartments in Lower Parel and Worli</h3>
              <p class="mt-2.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                Offices, media houses and dining in the old mill district. Well suited to senior executives and short business trips.
              </p>
            </div>
            <span class="mt-4 block text-xs font-bold text-[#F59A16]">Near Kamala Mills, Parel</span>
          </div>

          <div class="bg-white rounded-xl border border-[#E6E1D6] p-6 flex flex-col justify-between shadow-2xs">
            <div>
              <h3 class="font-display font-bold text-lg text-[#3F3F3F]">Service apartments in Andheri, Juhu and Kalina</h3>
              <p class="mt-2.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                Convenient for the airport and the Andheri East business parks, with quieter beachside options in Juhu.
              </p>
            </div>
            <span class="mt-4 block text-xs font-bold text-[#F59A16]">Near the airport and MIDC</span>
          </div>

          <div class="bg-white rounded-xl border border-[#E6E1D6] p-6 flex flex-col justify-between shadow-2xs">
            <div>
              <h3 class="font-display font-bold text-lg text-[#3F3F3F]">Service apartments in Goregaon and Malad</h3>
              <p class="mt-2.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                Western suburbs with IT parks, the Bombay Exhibition Centre and good rail connectivity.
              </p>
            </div>
            <span class="mt-4 block text-xs font-bold text-[#F59A16]">Near Mindspace Malad</span>
          </div>

          <div class="bg-white rounded-xl border border-[#E6E1D6] p-6 flex flex-col justify-between shadow-2xs">
            <div>
              <h3 class="font-display font-bold text-lg text-[#3F3F3F]">Service apartments in Colaba, Fort and Nariman Point</h3>
              <p class="mt-2.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                South Mumbai's traditional business and banking district for finance, legal and government work.
              </p>
            </div>
            <span class="mt-4 block text-xs font-bold text-[#F59A16]">Near Nariman Point</span>
          </div>
        </div>

        <!-- More Mumbai areas pill tags -->
        <div class="mt-8">
          <h3 class="font-display font-bold text-sm text-[#3F3F3F]">More Mumbai areas</h3>
          <div class="mt-3 flex flex-wrap gap-2.5">
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Chandivali</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Hiranandani Gardens</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Vikhroli</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Chembur</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Dadar</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Bandra East</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Kandivali</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Thane</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Navi Mumbai</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Versova</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Santacruz</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Airoli</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Peninsula Business Park</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">NESCO IT Park</span>
          </div>
        </div>
      </div>

      <!-- SECTION D: Which Mumbai area is right for you? -->
      <div>
        <h2 class="font-display font-extrabold text-3xl sm:text-4xl text-[#292929] tracking-tight">
          Which Mumbai area is right for you?
        </h2>
        <p class="mt-2 text-sm sm:text-base text-[#666666] max-w-[600px] leading-relaxed">
          Mumbai is long and narrow, and traffic decides your day. Choose the area closest to your office rather than the cheapest rate.
        </p>

        <div class="hidden sm:block mt-6 bg-white rounded-xl border border-[#E6E1D6] overflow-hidden shadow-2xs">
          <div class="hidden sm:block overflow-x-auto">
          <table class="w-full min-w-[700px] text-left border-collapse text-xs sm:text-sm">
            <colgroup>
              <col class="w-[22%]" />
              <col class="w-[38%]" />
              <col class="w-[40%]" />
            </colgroup>
            <thead>
              <tr class="border-b-2 border-[#F59A16] bg-white text-[#3F3F3F]">
                <th class="py-4 px-5 font-bold">Area</th>
                <th class="py-4 px-5 font-bold">Best for</th>
                <th class="py-4 px-5 font-bold">Nearby offices and landmarks</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#E6E1D6] text-[#4B5563]">
              <tr>
                <td class="py-4 px-5 font-bold text-[#3F3F3F]">Powai</td>
                <td class="py-4 px-5">IT, engineering and Japanese-expat professionals</td>
                <td class="py-4 px-5">SEEPZ, MIDC, IIT Bombay, L&amp;T, Hiranandani Gardens</td>
              </tr>
              <tr>
                <td class="py-4 px-5 font-bold text-[#3F3F3F]">BKC (Bandra East)</td>
                <td class="py-4 px-5">Banking, consulting and global firms</td>
                <td class="py-4 px-5">Bandra Kurla Complex</td>
              </tr>
              <tr>
                <td class="py-4 px-5 font-bold text-[#3F3F3F]">Lower Parel and Parel</td>
                <td class="py-4 px-5">Executives, media and corporate offices</td>
                <td class="py-4 px-5">Kamala Mills, Parel business district</td>
              </tr>
              <tr>
                <td class="py-4 px-5 font-bold text-[#3F3F3F]">Andheri, Kalina and Juhu</td>
                <td class="py-4 px-5">Airport access and short trips</td>
                <td class="py-4 px-5">MIDC, Andheri East offices, Juhu beach</td>
              </tr>
              <tr>
                <td class="py-4 px-5 font-bold text-[#3F3F3F]">Goregaon and Malad</td>
                <td class="py-4 px-5">IT teams and exhibitions</td>
                <td class="py-4 px-5">Bombay Exhibition Centre, Mindspace Malad</td>
              </tr>
            </tbody>
          </table>
          </div>
        </div>

        <div class="mt-4 space-y-3 sm:hidden">
          <article class="rounded-xl border border-[#E6E1D6] border-l-4 border-l-[#E4A51B] bg-white px-4 py-5">
            <h3 class="font-display font-bold text-base text-[#292929]">Powai</h3>
            <dl class="mt-3 grid grid-cols-[116px_1fr] gap-y-3 text-sm"><dt class="font-semibold text-[#3F3F3F]">Best for</dt><dd class="text-[#666666]">IT, engineering and Japanese-expat professionals</dd><dt class="font-semibold text-[#3F3F3F]">Nearby</dt><dd class="text-[#666666]">SEEPZ, MIDC, IIT Bombay, L&amp;T, Hiranandani Gardens</dd></dl>
          </article>
          <article class="rounded-xl border border-[#E6E1D6] border-l-4 border-l-[#E4A51B] bg-white px-4 py-5">
            <h3 class="font-display font-bold text-base text-[#292929]">BKC (Bandra East)</h3>
            <dl class="mt-3 grid grid-cols-[116px_1fr] gap-y-3 text-sm"><dt class="font-semibold text-[#3F3F3F]">Best for</dt><dd class="text-[#666666]">Banking, consulting and global firms</dd><dt class="font-semibold text-[#3F3F3F]">Nearby</dt><dd class="text-[#666666]">Bandra Kurla Complex</dd></dl>
          </article>
          <article class="rounded-xl border border-[#E6E1D6] border-l-4 border-l-[#E4A51B] bg-white px-4 py-5">
            <h3 class="font-display font-bold text-base text-[#292929]">Lower Parel and Parel</h3>
            <dl class="mt-3 grid grid-cols-[116px_1fr] gap-y-3 text-sm"><dt class="font-semibold text-[#3F3F3F]">Best for</dt><dd class="text-[#666666]">Executives, media and corporate offices</dd><dt class="font-semibold text-[#3F3F3F]">Nearby</dt><dd class="text-[#666666]">Kamala Mills, Parel business district</dd></dl>
          </article>
          <article class="rounded-xl border border-[#E6E1D6] border-l-4 border-l-[#E4A51B] bg-white px-4 py-5">
            <h3 class="font-display font-bold text-base text-[#292929]">Andheri, Kalina and Juhu</h3>
            <dl class="mt-3 grid grid-cols-[116px_1fr] gap-y-3 text-sm"><dt class="font-semibold text-[#3F3F3F]">Best for</dt><dd class="text-[#666666]">Airport access and short trips</dd><dt class="font-semibold text-[#3F3F3F]">Nearby</dt><dd class="text-[#666666]">MIDC, Andheri East offices, Juhu beach</dd></dl>
          </article>
          <article class="rounded-xl border border-[#E6E1D6] border-l-4 border-l-[#E4A51B] bg-white px-4 py-5">
            <h3 class="font-display font-bold text-base text-[#292929]">Goregaon and Malad</h3>
            <dl class="mt-3 grid grid-cols-[116px_1fr] gap-y-3 text-sm"><dt class="font-semibold text-[#3F3F3F]">Best for</dt><dd class="text-[#666666]">IT teams and exhibitions</dd><dt class="font-semibold text-[#3F3F3F]">Nearby</dt><dd class="text-[#666666]">Bombay Exhibition Centre, Mindspace Malad</dd></dl>
          </article>
        </div>

        <!-- Business parks and offices near our Mumbai apartments -->
        <div class="mt-12">
          <h2 class="font-display font-extrabold text-xl sm:text-2xl text-[#3F3F3F] tracking-tight">
            Business parks and offices near our Mumbai apartments
          </h2>
          <p class="mt-2.5 text-sm sm:text-base text-[#4B5563]">
            Looking for a service apartment near a specific office? These are the corporate addresses our guests ask about most.
          </p>
          <div class="mt-4 flex flex-wrap gap-2.5">
            <button type="button" onclick="openEnquireModal('Service apartments near SEEPZ')" class="px-4 py-2 rounded-full bg-white border border-[#E6E1D6] hover:border-[#F59A16] text-xs font-medium text-[#3F3F3F] transition-colors cursor-pointer">Service apartments near SEEPZ</button>
            <button type="button" onclick="openEnquireModal('Service apartments near MIDC Andheri')" class="px-4 py-2 rounded-full bg-white border border-[#E6E1D6] hover:border-[#F59A16] text-xs font-medium text-[#3F3F3F] transition-colors cursor-pointer">Service apartments near MIDC Andheri</button>
            <button type="button" onclick="openEnquireModal('Service apartments near NESCO IT Park')" class="px-4 py-2 rounded-full bg-white border border-[#E6E1D6] hover:border-[#F59A16] text-xs font-medium text-[#3F3F3F] transition-colors cursor-pointer">Service apartments near NESCO IT Park</button>
            <button type="button" onclick="openEnquireModal('Service apartments near Bombay Exhibition Centre')" class="px-4 py-2 rounded-full bg-white border border-[#E6E1D6] hover:border-[#F59A16] text-xs font-medium text-[#3F3F3F] transition-colors cursor-pointer">Service apartments near Bombay Exhibition Centre</button>
            <button type="button" onclick="openEnquireModal('Service apartments near Mindspace Malad')" class="px-4 py-2 rounded-full bg-white border border-[#E6E1D6] hover:border-[#F59A16] text-xs font-medium text-[#3F3F3F] transition-colors cursor-pointer">Service apartments near Mindspace Malad</button>
            <button type="button" onclick="openEnquireModal('Service apartments near Peninsula Business Park')" class="px-4 py-2 rounded-full bg-white border border-[#E6E1D6] hover:border-[#F59A16] text-xs font-medium text-[#3F3F3F] transition-colors cursor-pointer">Service apartments near Peninsula Business Park</button>
            <button type="button" onclick="openEnquireModal('Service apartments near Kamala Mills')" class="px-4 py-2 rounded-full bg-white border border-[#E6E1D6] hover:border-[#F59A16] text-xs font-medium text-[#3F3F3F] transition-colors cursor-pointer">Service apartments near Kamala Mills</button>
            <button type="button" onclick="openEnquireModal('Service apartments near Bandra Kurla Complex')" class="px-4 py-2 rounded-full bg-white border border-[#E6E1D6] hover:border-[#F59A16] text-xs font-medium text-[#3F3F3F] transition-colors cursor-pointer">Service apartments near Bandra Kurla Complex</button>
            <button type="button" onclick="openEnquireModal('Service apartments near Nariman Point')" class="px-4 py-2 rounded-full bg-white border border-[#E6E1D6] hover:border-[#F59A16] text-xs font-medium text-[#3F3F3F] transition-colors cursor-pointer">Service apartments near Nariman Point</button>
            <button type="button" onclick="openEnquireModal('Service apartments near IIT Bombay')" class="px-4 py-2 rounded-full bg-white border border-[#E6E1D6] hover:border-[#F59A16] text-xs font-medium text-[#3F3F3F] transition-colors cursor-pointer">Service apartments near IIT Bombay</button>
          </div>
        </div>
      </div>

    </div>
  </section>

  <!-- ===================================================================== -->
  <!-- SECTION E: APARTMENT TYPES AND WHAT THEY COST -->
  <section class="pt-8 pb-16 lg:pt-8 lg:pb-20 bg-[#F8F7F4] border-t border-b border-[#E6E1D6]">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 class="font-display font-extrabold text-2xl sm:text-3xl text-[#292929]">
        Serviced Apartment Types and Nightly Rates in Mumbai
      </h2>
      <p class="mt-4 text-sm sm:text-base text-[#555555] max-w-[800px] leading-relaxed">
        Rates below are taken from our current Mumbai listings. Monthly and long-stay corporate rates are lower: email your requirement for a quote.
      </p>

      <div class="mt-6 rounded-xl border border-[#E6E1D6] bg-white overflow-hidden">
        <table class="hidden sm:table w-full text-left border-collapse text-sm">
          <thead><tr class="border-b-2 border-[#E4A51B] bg-white text-[#292929]">
            <th class="py-5 px-4 font-bold w-[30%]">Type</th><th class="py-5 px-4 font-bold w-[28%]">Best for</th><th class="py-5 px-4 font-bold w-[26%]">Example areas</th><th class="py-5 px-4 font-bold">Nightly rate <span class="font-normal">(approx)</span></th>
          </tr></thead>
          <tbody class="divide-y divide-[#E6E1D6] text-[#555555]">
            <tr><td class="py-5 px-4 font-bold text-[#292929]">Private Room in 4 BHK Shared Apartment</td><td class="py-5 px-4">A solo traveller who wants a shared home</td><td class="py-5 px-4">BKC</td><td class="py-5 px-4 font-normal text-[#292929] whitespace-nowrap">₹6,000–7,000</td></tr>
            <tr><td class="py-5 px-4 font-bold text-[#292929]">1 BHK Serviced Apartment</td><td class="py-5 px-4">Professionals and couples</td><td class="py-5 px-4">Hiranandani Gardens, Powai</td><td class="py-5 px-4 font-normal text-[#292929] whitespace-nowrap">₹8,000–9,000</td></tr>
            <tr><td class="py-5 px-4 font-bold text-[#292929]">Studio Serviced Apartment</td><td class="py-5 px-4">Short trips and solo stays</td><td class="py-5 px-4">Juhu</td><td class="py-5 px-4 font-normal text-[#292929] whitespace-nowrap">₹8,500–9,500</td></tr>
            <tr><td class="py-5 px-4 font-bold text-[#292929]">2 BHK Serviced Apartment</td><td class="py-5 px-4">Two colleagues, families, extended stays</td><td class="py-5 px-4">Powai, Lower Parel, Kalina, Goregaon</td><td class="py-5 px-4 font-normal text-[#292929] whitespace-nowrap">₹10,000–12,500</td></tr>
            <tr><td class="py-5 px-4 font-bold text-[#292929]">3 BHK Serviced Apartment</td><td class="py-5 px-4">Teams and group bookings</td><td class="py-5 px-4">Powai, Hiranandani</td><td class="py-5 px-4 font-normal text-[#292929] whitespace-nowrap">₹10,500–12,500</td></tr>
          </tbody>
        </table>
        <div class="space-y-3 px-1 pb-1 sm:hidden">
          <article class="rounded-xl border border-[#E6E1D6] border-l-4 border-l-[#E4A51B] bg-white px-4 py-5 text-sm">
            <h4 class="font-bold text-base text-[#292929]">Private Room in 4 BHK Shared Apartment</h4>
            <dl class="mt-4 grid grid-cols-[108px_1fr] gap-y-3"><dt class="font-bold">Best for</dt><dd class="text-[#555555]">A solo traveller who wants a shared home</dd><dt class="font-bold">Example areas</dt><dd class="text-[#555555]">BKC</dd><dt class="font-bold">Nightly rate</dt><dd class="font-normal text-[#292929]">₹6,000–7,000</dd></dl>
          </article>
          <article class="rounded-xl border border-[#E6E1D6] border-l-4 border-l-[#E4A51B] bg-white px-4 py-5 text-sm">
            <h4 class="font-bold text-base text-[#292929]">1 BHK Serviced Apartment</h4>
            <dl class="mt-4 grid grid-cols-[108px_1fr] gap-y-3"><dt class="font-bold">Best for</dt><dd class="text-[#555555]">Professionals and couples</dd><dt class="font-bold">Example areas</dt><dd class="text-[#555555]">Hiranandani Gardens, Powai</dd><dt class="font-bold">Nightly rate</dt><dd class="font-normal text-[#292929]">₹8,000–9,000</dd></dl>
          </article>
          <article class="rounded-xl border border-[#E6E1D6] border-l-4 border-l-[#E4A51B] bg-white px-4 py-5 text-sm">
            <h4 class="font-bold text-base text-[#292929]">Studio Serviced Apartment</h4>
            <dl class="mt-4 grid grid-cols-[108px_1fr] gap-y-3"><dt class="font-bold">Best for</dt><dd class="text-[#555555]">Short trips and solo stays</dd><dt class="font-bold">Example areas</dt><dd class="text-[#555555]">Juhu</dd><dt class="font-bold">Nightly rate</dt><dd class="font-normal text-[#292929]">₹8,500–9,500</dd></dl>
          </article>
          <article class="rounded-xl border border-[#E6E1D6] border-l-4 border-l-[#E4A51B] bg-white px-4 py-5 text-sm">
            <h4 class="font-bold text-base text-[#292929]">2 BHK Serviced Apartment</h4>
            <dl class="mt-4 grid grid-cols-[108px_1fr] gap-y-3"><dt class="font-bold">Best for</dt><dd class="text-[#555555]">Two colleagues, families, extended stays</dd><dt class="font-bold">Example areas</dt><dd class="text-[#555555]">Powai, Lower Parel, Kalina, Goregaon</dd><dt class="font-bold">Nightly rate</dt><dd class="font-normal text-[#292929]">₹10,000–12,500</dd></dl>
          </article>
          <article class="rounded-xl border border-[#E6E1D6] border-l-4 border-l-[#E4A51B] bg-white px-4 py-5 text-sm">
            <h4 class="font-bold text-base text-[#292929]">3 BHK Serviced Apartment</h4>
            <dl class="mt-4 grid grid-cols-[108px_1fr] gap-y-3"><dt class="font-bold">Best for</dt><dd class="text-[#555555]">Teams and group bookings</dd><dt class="font-bold">Example areas</dt><dd class="text-[#555555]">Powai, Hiranandani</dd><dt class="font-bold">Nightly rate</dt><dd class="font-normal text-[#292929]">₹10,500–12,500</dd></dl>
          </article>
        </div>
      </div>

      <!-- Side-by-Side Comparison Below -->
      <div class="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-10">
        <!-- Left: Serviced apartment or hotel in Mumbai? -->
        <div>
          <h3 class="font-display font-extrabold text-xl text-[#3F3F3F]">Service Apartments vs Hotels in Mumbai</h3>
          <table class="mt-4 w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr class="border-b-2 border-[#F59A16] text-[#3F3F3F]">
                <th class="py-2.5 pr-3 font-bold">Features</th>
                <th class="py-2.5 px-3 font-bold">Serviced apartment</th>
                <th class="py-2.5 pl-3 font-bold">Hotel room</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[#E6E1D6] text-[#4B5563]">
              <tr>
                <td class="py-3 pr-3 font-bold text-[#3F3F3F]">Space</td>
                <td class="py-3 px-3">Separate living, dining and bedrooms</td>
                <td class="py-3 pl-3">A single room</td>
              </tr>
              <tr>
                <td class="py-3 pr-3 font-bold text-[#3F3F3F]">Kitchen</td>
                <td class="py-3 px-3">Fully equipped, or a caretaker cooks</td>
                <td class="py-3 pl-3">Room service only</td>
              </tr>
              <tr>
                <td class="py-3 pr-3 font-bold text-[#3F3F3F]">Stay length</td>
                <td class="py-3 px-3">Daily, weekly or monthly</td>
                <td class="py-3 pl-3">Mostly nightly</td>
              </tr>
              <tr>
                <td class="py-3 pr-3 font-bold text-[#3F3F3F]">Privacy</td>
                <td class="py-3 px-3">One dedicated caretaker</td>
                <td class="py-3 pl-3">Shared lobbies and many staff</td>
              </tr>
              <tr>
                <td class="py-3 pr-3 font-bold text-[#3F3F3F]">Long-stay cost</td>
                <td class="py-3 px-3">Lower, with utilities included</td>
                <td class="py-3 pl-3">Rises with every night</td>
              </tr>
            </tbody>
          </table>
        </div>

        <!-- Right: Budgeting a month in Mumbai -->
        <div>
          <h3 class="font-display font-extrabold text-xl text-[#3F3F3F]">Budgeting a month in Mumbai</h3>
          <p class="mt-2.5 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
            Indicative extra monthly costs besides the apartment rate. Utilities and housekeeping are included in your tariff.
          </p>
          <div class="mt-4 divide-y divide-[#E6E1D6] border-b border-[#E6E1D6] text-xs sm:text-sm">
            <div class="py-3.5 flex items-center justify-between">
              <span class="font-bold text-[#3F3F3F]">Food and groceries</span>
              <span class="font-bold text-[#3F3F3F]">₹8,000–12,000</span>
            </div>
            <div class="py-3.5 flex items-center justify-between">
              <span class="font-bold text-[#3F3F3F]">Local transport</span>
              <span class="font-bold text-[#3F3F3F]">₹3,000–5,000</span>
            </div>
            <div class="py-3.5 flex items-center justify-between">
              <span class="font-bold text-[#3F3F3F]">Miscellaneous</span>
              <span class="font-bold text-[#3F3F3F]">₹5,000–8,000</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ===================================================================== -->
  <!-- SECTION F: CORPORATE, TIERS & RELOCATION STAYS (Warm Cream #F7F4EE)   -->
  <!-- ===================================================================== -->
  <section class="pt-16 pb-8 lg:pt-24 lg:pb-12 bg-[#F7F4EE]">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">

      <!-- Corporate service apartments in Mumbai -->
      <div>
        <h2 class="font-display font-extrabold text-2xl sm:text-3xl text-[#3F3F3F] tracking-tight">
          Corporate service apartments in Mumbai
        </h2>
        <p class="mt-3 text-sm sm:text-base text-[#4B5563] max-w-3xl leading-relaxed">
          Housing for IT and MNC teams, project crews, relocating employees and visiting executives, billed the way your finance team needs.
        </p>

        <!-- 4 top-ruled columns -->
        <div class="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="border-t-2 border-[#F59A16] pt-4">
            <h3 class="font-display font-bold text-base text-[#3F3F3F]">GST invoices</h3>
            <p class="mt-2 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Valid B2B tax invoices from our Maharashtra registration, so your team can claim input tax credit.</p>
          </div>
          <div class="border-t-2 border-[#F59A16] pt-4">
            <h3 class="font-display font-bold text-base text-[#3F3F3F]">Dedicated relationship manager</h3>
            <p class="mt-2 text-xs sm:text-sm text-[#4B5563] leading-relaxed">One contact for bookings, changes, check-in and any issue during the stay.</p>
          </div>
          <div class="border-t-2 border-[#F59A16] pt-4">
            <h3 class="font-display font-bold text-base text-[#3F3F3F]">Flexible leases</h3>
            <p class="mt-2 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Short stays, monthly rentals, project-based accommodation and bulk inventory for teams.</p>
          </div>
          <div class="border-t-2 border-[#F59A16] pt-4">
            <h3 class="font-display font-bold text-base text-[#3F3F3F]">Zero brokerage</h3>
            <p class="mt-2 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Book directly with PAJASA. We handle sourcing, onboarding and ongoing support.</p>
          </div>
        </div>

        <div class="mt-8">
          <h3 class="font-display font-bold text-sm text-[#3F3F3F]">Industries we house in Mumbai</h3>
          <div class="mt-3 flex flex-wrap gap-2.5">
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">IT</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Pharma</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Banking</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Insurance</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Petrochemicals</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Consulting</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Manufacturing</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Retail</span>
            <span class="px-4 py-1.5 rounded-full bg-white border border-[#E6E1D6] text-xs font-medium text-[#3F3F3F]">Engineering</span>
          </div>
        </div>
      </div>

      <!-- Budget, executive and luxury service apartments in Mumbai -->
      <div>
        <h2 class="font-display font-extrabold text-2xl sm:text-3xl text-[#3F3F3F] tracking-tight">
          Budget, executive and luxury service apartments in Mumbai
        </h2>
        <p class="mt-3 text-sm sm:text-base text-[#4B5563] max-w-3xl leading-relaxed">
          Every PAJASA apartment passes the same quality checklist, so the difference between tiers is space, location and finish, not basics like cleanliness and security.
        </p>

        <!-- 3 white cards -->
        <div class="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
          <div class="bg-white rounded-xl border border-[#E6E1D6] p-6 flex flex-col justify-between shadow-2xs">
            <div>
              <h3 class="font-display font-bold text-lg text-[#3F3F3F]">Budget and studio apartments in Mumbai</h3>
              <span class="block text-xs font-bold text-[#F59A16] mt-1">From ₹6,500 a night</span>
              <p class="mt-3 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                A private room in a shared 4 BHK in BKC, or a studio in Juhu. Compact, fully equipped and cost-effective.
              </p>
            </div>
            <p class="mt-4 text-xs text-[#4B5563]"><strong class="text-[#3F3F3F]">Good for:</strong> solo travellers and short stays</p>
          </div>

          <div class="bg-white rounded-xl border border-[#E6E1D6] p-6 flex flex-col justify-between shadow-2xs">
            <div>
              <h3 class="font-display font-bold text-lg text-[#3F3F3F]">Executive 1 BHK &amp; 2 BHK service apartments in Mumbai</h3>
              <span class="block text-xs font-bold text-[#F59A16] mt-1">₹8,500–12,500 a night</span>
              <p class="mt-3 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                Separate bedroom or two, a living room and a kitchen in Powai, Lower Parel, Kalina and Goregaon.
              </p>
            </div>
            <p class="mt-4 text-xs text-[#4B5563]"><strong class="text-[#3F3F3F]">Good for:</strong> professionals, couples and two colleagues sharing</p>
          </div>

          <div class="bg-white rounded-xl border border-[#E6E1D6] p-6 flex flex-col justify-between shadow-2xs">
            <div>
              <h3 class="font-display font-bold text-lg text-[#3F3F3F]">Premium 3 BHK apartments in Mumbai</h3>
              <span class="block text-xs font-bold text-[#F59A16] mt-1">₹10,500–12,500 a night</span>
              <p class="mt-3 text-xs sm:text-sm text-[#4B5563] leading-relaxed">
                Spacious 3 bedroom, 3 bathroom apartments in Powai and Hiranandani, with room for a whole team or family.
              </p>
            </div>
            <p class="mt-4 text-xs text-[#4B5563]"><strong class="text-[#3F3F3F]">Good for:</strong> teams, senior managers and families</p>
          </div>
        </div>
      </div>

      <!-- Relocation, medical and family stays in Mumbai -->
      <div>
        <h2 class="font-display font-extrabold text-2xl sm:text-3xl text-[#3F3F3F] tracking-tight">
          Fully Furnished Serviced Apartments in Mumbai for Families and Relocation
        </h2>
        <p class="mt-3 text-sm sm:text-base text-[#4B5563] max-w-3xl leading-relaxed">
          Whether you are moving to Mumbai for a new job, accompanying a family member for medical treatment or visiting relatives for an extended period, a serviced apartment can make your stay more comfortable.
        </p>

        <!-- 4 top-ruled columns -->
        <div class="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div class="border-t-2 border-[#F59A16] pt-4">
            <h3 class="font-display font-bold text-base text-[#3F3F3F]">Relocation stays</h3>
            <p class="mt-2 text-xs sm:text-sm text-[#4B5563] leading-relaxed">A furnished home while you find a house or wait for your belongings, on a monthly basis.</p>
          </div>
          <div class="border-t-2 border-[#F59A16] pt-4">
            <h3 class="font-display font-bold text-base text-[#3F3F3F]">Japanese expat apartments</h3>
            <p class="mt-2 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Apartments in and around Hiranandani, Powai, popular with the Japanese community and visiting teams.</p>
          </div>
          <div class="border-t-2 border-[#F59A16] pt-4">
            <h3 class="font-display font-bold text-base text-[#3F3F3F]">Medical stays</h3>
            <p class="mt-2 text-xs sm:text-sm text-[#4B5563] leading-relaxed">A kitchen, privacy and space for the family. Tell us your hospital and we will suggest a nearby area, for example Parel, Bandra or Andheri.</p>
          </div>
          <div class="border-t-2 border-[#F59A16] pt-4">
            <h3 class="font-display font-bold text-base text-[#3F3F3F]">Holiday and family stays</h3>
            <p class="mt-2 text-xs sm:text-sm text-[#4B5563] leading-relaxed">Beachside options in Juhu and larger 2 and 3 BHK apartments for family trips.</p>
          </div>
        </div>
      </div>

    </div>
  </section>

  <!-- ===================================================================== -->
  <!-- 5. HOW TO BOOK SERVICE APARTMENTS IN MUMBAI MONTHLY BASIS (6 Cards)   -->
  <!-- ===================================================================== -->
  <section class="pt-8 pb-16 lg:pt-12 lg:pb-20 bg-[#F7F4EE] text-[#3F3F3F]">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center max-w-6xl mx-auto mb-14">
        <span class="text-xs font-bold uppercase tracking-widest text-[#F59A16]">SIMPLE 6-STEP PROCESS</span>
        <h2 class="font-display font-extrabold text-2xl sm:text-3xl text-[#3F3F3F] mt-2 lg:whitespace-nowrap">
          How to book Service Apartments in Mumbai Monthly Basis
        </h2>
        <p class="text-sm sm:text-base text-[#666666] mt-3 max-w-3xl mx-auto">
          A transparent, zero-brokerage workflow tailored for monthly corporate bookings and executive relocations.
        </p>
      </div>

      <!-- 6 booking steps -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        <!-- Card 01 -->
        <div class="bg-white border border-[#E6E1D6] rounded-2xl p-6 flex flex-col justify-between hover:border-[#e08a0b]/60 transition-all group">
          <div>
            <div class="flex items-center justify-between mb-5">
              <span class="w-10 h-10 rounded-xl bg-[#F59A16] text-[#3F3F3F] font-display font-extrabold text-base flex items-center justify-center shadow">01</span>
            </div>
            <h3 class="font-display font-bold text-lg text-[#3F3F3F]">Know your stay needs</h3>
            <p class="text-sm text-[#666666] mt-2 leading-relaxed">
              Define your preferred Mumbai business hub, apartment configuration (Studio to 3 BHK), check-in dates, and number of guests.
            </p>
          </div>
        </div>

        <!-- Card 02 -->
        <div class="bg-white border border-[#E6E1D6] rounded-2xl p-6 flex flex-col justify-between hover:border-[#e08a0b]/60 transition-all group">
          <div>
            <div class="flex items-center justify-between mb-5">
              <span class="w-10 h-10 rounded-xl bg-[#F59A16] text-[#3F3F3F] font-display font-extrabold text-base flex items-center justify-center shadow">02</span>
            </div>
            <h3 class="font-display font-bold text-lg text-[#3F3F3F]">Explore Properties as per location</h3>
            <p class="text-sm text-[#666666] mt-2 leading-relaxed">
              Browse PAJASA’s verified listings near BKC, Powai, Andheri East, Lower Parel, or Worli with real photos and clear amenities.
            </p>
          </div>
        </div>

        <!-- Card 03 -->
        <div class="bg-white border border-[#E6E1D6] rounded-2xl p-6 flex flex-col justify-between hover:border-[#e08a0b]/60 transition-all group">
          <div>
            <div class="flex items-center justify-between mb-5">
              <span class="w-10 h-10 rounded-xl bg-[#F59A16] text-[#3F3F3F] font-display font-extrabold text-base flex items-center justify-center shadow">03</span>
            </div>
            <h3 class="font-display font-bold text-lg text-[#3F3F3F]">Check for availability</h3>
            <p class="text-sm text-[#666666] mt-2 leading-relaxed">
              Submit a quick enquiry to receive real-time monthly inventory, all-inclusive corporate quotes, and tailored options within hours.
            </p>
          </div>
        </div>

        <!-- Card 04 -->
        <div class="bg-white border border-[#E6E1D6] rounded-2xl p-6 flex flex-col justify-between hover:border-[#e08a0b]/60 transition-all group">
          <div>
            <div class="flex items-center justify-between mb-5">
              <span class="w-10 h-10 rounded-xl bg-[#F59A16] text-[#3F3F3F] font-display font-extrabold text-base flex items-center justify-center shadow">04</span>
            </div>
            <h3 class="font-display font-bold text-lg text-[#3F3F3F]">Take a property visit</h3>
            <p class="text-sm text-[#666666] mt-2 leading-relaxed">
              Schedule an in-person walkthrough or a live video tour with our Mumbai field executive to inspect the apartment firsthand.
            </p>
          </div>
        </div>

        <!-- Card 05 -->
        <div class="bg-white border border-[#E6E1D6] rounded-2xl p-6 flex flex-col justify-between hover:border-[#e08a0b]/60 transition-all group">
          <div>
            <div class="flex items-center justify-between mb-5">
              <span class="w-10 h-10 rounded-xl bg-[#F59A16] text-[#3F3F3F] font-display font-extrabold text-base flex items-center justify-center shadow">05</span>
            </div>
            <h3 class="font-display font-bold text-lg text-[#3F3F3F]">Book Service apartments in Mumbai by PAJASA</h3>
            <p class="text-sm text-[#666666] mt-2 leading-relaxed">
              Lock in your monthly stay with simple digital documentation, zero brokerage, and instant GST-compliant confirmation.
            </p>
          </div>
        </div>

        <!-- Card 06 -->
        <div class="bg-white border border-[#F59A16]/40 rounded-2xl p-6 flex flex-col justify-between hover:border-[#F59A16] transition-all group">
          <div>
            <div class="flex items-center justify-between mb-5">
              <span class="w-10 h-10 rounded-xl bg-[#F59A16] text-[#3F3F3F] font-display font-extrabold text-base flex items-center justify-center shadow">06</span>
              <span class="w-9 h-9 rounded-full bg-[#F59A16]/20 text-[#F59A16] flex items-center justify-center" title="Check In Ready">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </span>
            </div>
            <h3 class="font-display font-bold text-lg text-[#3F3F3F]">Check In Hassle free</h3>
            <p class="text-sm text-[#666666] mt-2 leading-relaxed">
              Arrive to a sanitized, fully stocked apartment with active Wi-Fi and dedicated 24/7 PAJASA hospitality support throughout your stay.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- ===================================================================== -->
  <!-- 6. CTA BANNER, FAQS ACCORDION & FOOTER                                -->
  <!-- ===================================================================== -->
  <!-- Dark Navy Corporate CTA Banner -->
  <section class="py-16 bg-gradient-to-r from-[#F59A16] via-[#F59A16] to-[#e08a0b]">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="bg-white rounded-3xl p-8 sm:p-12 lg:p-14 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-8 border border-[#E8E8E8]">
        <div class="max-w-2xl text-center lg:text-left">
          <span class="inline-block px-3.5 py-1 rounded-full bg-[#F59A16]/20 text-[#F59A16] text-xs font-bold uppercase tracking-wider mb-3">
            CORPORATE &amp; LONG-STAY DESK
          </span>
          <h2 class="font-display font-extrabold text-2xl sm:text-4xl text-[#3F3F3F] leading-tight">
            Looking for Tailored Corporate Stays in Mumbai?
          </h2>
          <p class="text-[#666666] text-sm sm:text-base mt-3 leading-relaxed">
            Connect with our Mumbai accommodation specialists for exclusive monthly rates, multi-apartment team bookings, and immediate move-in options.
          </p>
        </div>

        <div class="flex flex-col sm:flex-row items-center gap-4 shrink-0 w-full sm:w-auto">
          <button type="button" onclick="openEnquireModal('Corporate Priority Callback')" class="w-full sm:w-auto px-7 py-4 bg-[#F59A16] hover:bg-[#e08a0b] text-[#3F3F3F] font-display font-bold text-sm sm:text-base rounded-2xl shadow-lg transition-all cursor-pointer text-center">
            Enquire Now
          </button>
          <a href="https://api.whatsapp.com/send?phone=917738777602" target="_blank" rel="noopener noreferrer" class="w-full sm:w-auto px-7 py-4 bg-[#F59A16]/10 hover:bg-[#F59A16]/20 text-[#3F3F3F] border border-[#E8E8E8] font-display font-bold text-sm sm:text-base rounded-2xl transition-all text-center flex items-center justify-center gap-2">
            <svg class="w-5 h-5 text-[#F59A16]" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.86 9.86 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <span>Chat with us</span>
          </a>
        </div>
      </div>
    </div>
  </section>

  <!-- Interactive FAQ Accordion -->
  <section class="py-16 lg:py-20 bg-slate-50">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-12">
        <span class="text-xs font-bold uppercase tracking-widest text-[#F59A16]">GOT QUESTIONS?</span>
        <h2 class="font-display font-extrabold text-2xl sm:text-3xl text-[#3F3F3F] mt-1">
          Frequently Asked Questions (FAQs)
        </h2>
        <p class="text-sm sm:text-base text-slate-600 mt-2">
          Everything you need to know about booking PAJASA Service Apartments in Mumbai.
        </p>
      </div>

      <div id="faqContainer" class="space-y-4">
        <!-- FAQ 1 -->
        <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
          <button type="button" onclick="toggleFaq(0)" class="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors cursor-pointer">
            <span class="font-display font-bold text-sm sm:text-base text-[#3F3F3F]">What is included in the tariff of PAJASA Service Apartments in Mumbai?</span>
            <span id="faqIcon-0" class="w-8 h-8 rounded-full bg-amber-100 text-[#e08a0b] flex items-center justify-center shrink-0 transition-transform duration-200 rotate-180">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>
            </span>
          </button>
          <div id="faqBody-0" class="block px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
            Our all-inclusive corporate tariff covers fully furnished accommodation, high-speed Wi-Fi broadband, daily housekeeping with linen changes, fully equipped kitchen access, Smart TV, washing machine, 24/7 security, and water/gas utilities. Electricity is included up to generous corporate limits.
          </div>
        </div>

        <!-- FAQ 2 -->
        <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
          <button type="button" onclick="toggleFaq(1)" class="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors cursor-pointer">
            <span class="font-display font-bold text-sm sm:text-base text-[#3F3F3F]">Can we book PAJASA service apartments on a monthly basis for corporate relocation?</span>
            <span id="faqIcon-1" class="w-8 h-8 rounded-full bg-slate-100 text-[#3F3F3F] flex items-center justify-center shrink-0 transition-transform duration-200">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>
            </span>
          </button>
          <div id="faqBody-1" class="hidden px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
            Yes! PAJASA specializes in monthly and extended stays (30 days to 12+ months) in Mumbai. Monthly bookings enjoy discounted corporate rates, zero brokerage fees, and flexible extension options.
          </div>
        </div>

        <!-- FAQ 3 -->
        <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
          <button type="button" onclick="toggleFaq(2)" class="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors cursor-pointer">
            <span class="font-display font-bold text-sm sm:text-base text-[#3F3F3F]">Do you provide GST-compliant invoices for corporate reimbursements?</span>
            <span id="faqIcon-2" class="w-8 h-8 rounded-full bg-slate-100 text-[#3F3F3F] flex items-center justify-center shrink-0 transition-transform duration-200">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>
            </span>
          </button>
          <div id="faqBody-2" class="hidden px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
            Absolutely. PAJASA Apartments provides 100% compliant GST tax invoices under our Maharashtra corporate hospitality registration, enabling seamless input tax credit and hassle-free HR/finance reimbursement.
          </div>
        </div>

        <!-- FAQ 4 -->
        <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
          <button type="button" onclick="toggleFaq(3)" class="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors cursor-pointer">
            <span class="font-display font-bold text-sm sm:text-base text-[#3F3F3F]">Are the kitchens fully functional for self-cooking during long stays?</span>
            <span id="faqIcon-3" class="w-8 h-8 rounded-full bg-slate-100 text-[#3F3F3F] flex items-center justify-center shrink-0 transition-transform duration-200">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>
            </span>
          </button>
          <div id="faqBody-3" class="hidden px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
            Yes, every 1 BHK, 2 BHK, and 3 BHK service apartment includes a private modular kitchen equipped with a gas/induction stove, refrigerator, microwave, electric kettle, cookware, dinnerware, and cutlery. Studios feature convenient kitchenette setups.
          </div>
        </div>

        <!-- FAQ 5 -->
        <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
          <button type="button" onclick="toggleFaq(4)" class="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors cursor-pointer">
            <span class="font-display font-bold text-sm sm:text-base text-[#3F3F3F]">Can we inspect the apartment before confirming a monthly booking?</span>
            <span id="faqIcon-4" class="w-8 h-8 rounded-full bg-slate-100 text-[#3F3F3F] flex items-center justify-center shrink-0 transition-transform duration-200">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>
            </span>
          </button>
          <div id="faqBody-4" class="hidden px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
            Yes. You or your company’s relocation coordinator can schedule a physical property visit or a live video walkthrough with our Mumbai team prior to booking.
          </div>
        </div>

        <!-- FAQ 6 -->
        <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-2xs">
          <button type="button" onclick="toggleFaq(5)" class="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-slate-50/80 transition-colors cursor-pointer">
            <span class="font-display font-bold text-sm sm:text-base text-[#3F3F3F]">What is the minimum stay duration at PAJASA Service Apartments in Mumbai?</span>
            <span id="faqIcon-5" class="w-8 h-8 rounded-full bg-slate-100 text-[#3F3F3F] flex items-center justify-center shrink-0 transition-transform duration-200">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" /></svg>
            </span>
          </button>
          <div id="faqBody-5" class="hidden px-6 pb-5 pt-1 text-sm text-slate-600 leading-relaxed border-t border-slate-100">
            We cater to both short-term business trips (starting from 3–7 nights in select residences) as well as monthly and long-term corporate assignments.
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- Corporate Footer -->
  


  <!-- ===================================================================== -->
  <!-- INTERACTIVE CORPORATE ENQUIRY / QUICK-VIEW MODAL                      -->
  <!-- ===================================================================== -->
  <div id="enquireModal" class="fixed inset-0 z-50 hidden items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
    <div class="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-200 animate-fadeIn">
      <div class="bg-[#FAFAF8] border-b border-[#E8E8E8] px-6 py-5 flex items-center justify-between">
        <div>
          <span class="text-[11px] font-bold uppercase tracking-widest text-[#F59A16]">PAJASA Mumbai Desk</span>
          <h3 id="modalTitle" class="font-display font-bold text-lg text-[#3F3F3F] mt-0.5">Enquire About Service Apartment</h3>
        </div>
        <button type="button" onclick="closeEnquireModal()" class="w-9 h-9 rounded-full bg-[#F59A16]/10 hover:bg-[#F59A16]/20 text-[#3F3F3F] flex items-center justify-center transition-colors cursor-pointer">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <form id="enquiryForm" onsubmit="handleEnquirySubmit(event)" class="p-6 space-y-4">
        <div id="modalPropertySummary" class="hidden p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-[#3F3F3F] font-medium"></div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
            <input type="text" required placeholder="e.g. Rohan Mehta" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#F59A16]" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">Phone / WhatsApp *</label>
            <input type="tel" required placeholder="+91 98XXX XXXXX" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#F59A16]" />
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">Work Email *</label>
            <input type="email" required placeholder="name@company.com" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#F59A16]" />
          </div>
          <div>
            <label class="block text-xs font-semibold text-slate-700 mb-1">Stay Duration</label>
            <select class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#F59A16]">
              <option>Monthly Basis (30+ Nights)</option>
              <option>1 - 3 Weeks</option>
              <option>2 Months Assignment</option>
              <option>3+ Months Corporate Lease</option>
            </select>
          </div>
        </div>

        <div>
          <label class="block text-xs font-semibold text-slate-700 mb-1">Preferred Area &amp; Requirement</label>
          <textarea rows="2" placeholder="Specify preferred Mumbai location, apartment configuration, or GST billing need..." class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#F59A16]"></textarea>
        </div>

        <button type="submit" class="w-full py-3.5 bg-[#F59A16] hover:bg-[#e08a0b] text-[#3F3F3F] font-display font-bold text-sm rounded-xl shadow-md transition-all cursor-pointer">
          Get Instant Availability &amp; Tariff
        </button>
      </form>

      <div id="enquirySuccess" class="hidden p-8 text-center">
        <div class="w-14 h-14 rounded-full bg-[#FFF3E0] text-[#F59A16] flex items-center justify-center mx-auto mb-4">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h4 class="font-display font-bold text-xl text-[#3F3F3F]">Enquiry Received!</h4>
        <p class="text-sm text-slate-600 mt-2">
          Our Mumbai Corporate Desk has received your request and will share matching apartment options &amp; monthly tariffs shortly.
        </p>
        <button type="button" onclick="closeEnquireModal()" class="mt-6 px-6 py-2.5 bg-[#F59A16] text-[#3F3F3F] text-sm font-semibold rounded-xl hover:bg-[#e08a0b] transition-colors cursor-pointer">
          Back to Properties
        </button>
      </div>
    </div>
  </div>

  <!-- ===================================================================== -->
  <!-- JAVASCRIPT: LIVE FILTERING (ON EXISTING 20 DOM CARDS), FAQ & MODAL    -->
  <!-- ===================================================================== -->
  
`;
