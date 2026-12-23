// Titles reviewed against the Ubersuggest short-title report. Keep these tied
// to the article slug so they only affect the matching HTML title.
const SHORT_TITLES = {
  'beaches-in-mumbai': 'Best Beaches in Mumbai to Visit | PAJASA Travel Guide',
  'cafes-in-trivandrum': 'Best Cafes in Trivandrum | PAJASA City Guide',
  'eon-it-park-pune': 'EON IT Park in Kharadi, Pune | PAJASA Business Guide',
  'juhu-beach': 'Juhu Beach, Mumbai | PAJASA Visitor Guide',
  'long-term-service-apartments-in-bengaluru': 'Long-Term Service Apartments in Bengaluru | PAJASA',
  'marine-drive-mumbai': 'Marine Drive, Mumbai | PAJASA Visitor Guide',
  'mumbai-travel-guide': 'Mumbai Travel Guide | Places to Visit and Things to Do',
  'nesco-it-park': 'NESCO IT Park, Goregaon | PAJASA Business Travel Guide',
  'places-in-kochi': 'Best Places to Visit in Kochi | PAJASA Travel Guide',
  'places-in-shimla': 'Best Places to Visit in Shimla | PAJASA Travel Guide',
  'raheja-mindspace-juinagar': 'Raheja Mindspace, Juinagar | PAJASA Business Park Guide',
  'ronnie-screwvala-the-man-who-made-it-happen': 'Ronnie Screwvala | The Entrepreneur Behind UTV',
  'seepz-andheri': 'SEEPZ in Andheri, Mumbai | PAJASA Business Guide',
  'solo-traveller-tips': 'Solo Travel Tips for Planning Your First Trip | PAJASA',
  'story-of-the-d-mart-radhakishan-damani': 'Radhakishan Damani and the Story of DMart',
  'the-capital-bkc': 'The Capital, BKC Mumbai | PAJASA Business Travel Guide',
  'the-man-behind-ola-bhavish-aggarwal': 'Bhavish Aggarwal | The Entrepreneur Behind Ola',
  'things-to-do-in-lucknow': 'Top Things to Do in Lucknow | PAJASA Travel Guide',
  'top-cafe-in-chennai': 'Best Cafes in Chennai | PAJASA City Guide',
  'top-cafe-in-dubai': 'Best Cafes in Dubai | PAJASA Coffee and Cafe Guide',
  'top-cafe-in-goa': 'Best Cafes in Goa | PAJASA Coffee and Cafe Guide',
  'top-cafe-in-jaipur': 'Best Cafes in Jaipur | PAJASA City Guide',
  'top-cafe-in-london': 'Best Cafes in London | PAJASA Coffee and Cafe Guide',
  'top-cafe-in-lucknow': 'Best Cafes in Lucknow | PAJASA City Guide',
  'top-cafe-in-mumbai': 'Best Cafes in Mumbai | PAJASA Coffee and Cafe Guide',
  'top-cafe-in-nashik': 'Best Cafes in Nashik | PAJASA City Guide',
  'top-cafe-in-pune': 'Best Cafes in Pune | PAJASA Coffee and Cafe Guide',
  'top-cafe-in-rajkot': 'Best Cafes in Rajkot | PAJASA City Guide',
  'top-cafe-in-surat': 'Best Cafes in Surat | PAJASA Coffee and Cafe Guide',
  'top-cafes-in-trichy': 'Best Cafes in Trichy | PAJASA Coffee and Cafe Guide',
  'top-night-clubs-in-bangalore': 'Best Nightclubs in Bangalore | PAJASA Nightlife Guide',
  'travel-insurance': 'Travel Insurance Guide | What to Know Before You Go',
  'water-sports-in-goa': 'Best Water Sports in Goa | PAJASA Travel Guide',
} satisfies Record<string, string>;

export function expandedBlogTitle(slug: string, title: string): string {
  // Let a descriptive title saved later in the CMS take precedence.
  if (title.trim().length >= 40 || !Object.hasOwn(SHORT_TITLES, slug)) return title;
  return SHORT_TITLES[slug as keyof typeof SHORT_TITLES];
}
