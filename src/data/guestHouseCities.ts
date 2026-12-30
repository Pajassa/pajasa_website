// Content for the "Guest House Management Company in <City>" pages (/services/guest-house-management/<slug>/).
// Mumbai follows the approved Google Sites draft word for word; the other cities use the same
// structure with their own business districts. Shared wording lives in the page template.

export type GuestHouseArea = { name: string; note: string };

export type GuestHouseCity = {
  slug: string;
  /** City name as written in headings */
  name: string;
  /** Short list used in the hero sentence */
  heroAreas: string;
  /** Business districts named in the "About" copy */
  aboutAreas: string;
  /** Offices a visiting employee might arrive at (editorial section) */
  officeAreas: string;
  /** Districts named in "How to choose" */
  chooseAreas: string;
  /** Full coverage list used in the company paragraph, USP and quote section */
  coverage: string;
  /** City-specific setup advice (approvals, compliance) */
  setupNote: string;
  /** City-specific paragraph on why companies there use guest houses */
  cityNote: string;
  /** Eight locality cards */
  areas: GuestHouseArea[];
  /** Options for the quote form's locality select */
  localities: string[];
};

export const GUEST_HOUSE_CITIES: GuestHouseCity[] = [
  {
    slug: 'mumbai',
    name: 'Mumbai',
    heroAreas: 'BKC, Andheri East, Powai, Lower Parel, Worli, and Navi Mumbai',
    aboutAreas: 'BKC, Lower Parel, Andheri, Powai, and Goregaon',
    officeAreas: 'BKC, Lower Parel, or Andheri',
    chooseAreas: 'BKC, Andheri East, Powai, Lower Parel, Goregaon, and Mindspace Airoli',
    coverage: 'BKC, Andheri, Powai, Lower Parel, Worli, Goregaon, Malad, Thane, and Navi Mumbai',
    setupNote:
      'First, you’ll need to obtain proper approvals and NOCs from the cooperative housing society. Next, you’ll want to factor in recurring rental and maintenance costs.',
    cityNote:
      'The most obvious benefit is significant cost savings compared to booking peak-rate Mumbai business hotels year-round.',
    areas: [
      { name: 'BKC', note: 'Bandra Kurla Complex & Commercial District' },
      { name: 'Andheri East', note: 'SEEPZ, MIDC & International Airport' },
      { name: 'Powai', note: 'Hiranandani & Powai Business District' },
      { name: 'Lower Parel', note: 'Peninsula Business Park & One Intl Center' },
      { name: 'Worli', note: 'Corporate HQs & Sea-Face Residences' },
      { name: 'Goregaon', note: 'NESCO IT Park & Mindspace Malad corridor' },
      { name: 'Nariman Point', note: 'South Mumbai Financial Hub' },
      { name: 'Navi Mumbai', note: 'Mindspace Airoli, Ghansoli & Thane' },
    ],
    localities: ['BKC', 'Andheri East', 'Powai', 'Lower Parel', 'Worli', 'Goregaon', 'Malad', 'Nariman Point', 'Thane', 'Navi Mumbai'],
  },
  {
    slug: 'pune',
    name: 'Pune',
    heroAreas: 'Hinjewadi, Kharadi, Magarpatta, Viman Nagar, Baner, and Pimpri-Chinchwad',
    aboutAreas: 'Hinjewadi, Kharadi, Magarpatta, Baner, and Viman Nagar',
    officeAreas: 'Hinjewadi, Kharadi, or Magarpatta',
    chooseAreas: 'Hinjewadi, Kharadi, Magarpatta, Baner, Viman Nagar, and the Chakan industrial belt',
    coverage: 'Hinjewadi, Wakad, Baner, Kharadi, Viman Nagar, Magarpatta, Hadapsar, Koregaon Park, and Pimpri-Chinchwad',
    setupNote:
      'First, you’ll need a no-objection letter from the housing society and a registered leave-and-licence agreement for the flat. Next, you’ll want to factor in recurring rental, society maintenance, and utility costs.',
    cityNote:
      'The most obvious benefit is significant cost savings compared to booking hotels near Pune’s IT parks for training batches and project teams that stay for weeks at a time.',
    areas: [
      { name: 'Hinjewadi', note: 'Rajiv Gandhi Infotech Park, Phases 1–3' },
      { name: 'Kharadi', note: 'EON IT Park & World Trade Center' },
      { name: 'Magarpatta', note: 'Magarpatta City SEZ & Hadapsar' },
      { name: 'Viman Nagar', note: 'Pune Airport & Kalyani Nagar' },
      { name: 'Baner', note: 'Balewadi High Street & Business Bay' },
      { name: 'Wakad', note: 'Residential gateway to Hinjewadi' },
      { name: 'Koregaon Park', note: 'Central Pune & Bund Garden Road' },
      { name: 'Pimpri-Chinchwad', note: 'Bhosari MIDC & Chakan auto belt' },
    ],
    localities: ['Hinjewadi', 'Wakad', 'Baner', 'Kharadi', 'Viman Nagar', 'Magarpatta', 'Hadapsar', 'Koregaon Park', 'Pimpri-Chinchwad', 'Chakan'],
  },
  {
    slug: 'new-delhi',
    name: 'New Delhi',
    heroAreas: 'Connaught Place, Aerocity, Nehru Place, Saket, Gurugram, and Noida',
    aboutAreas: 'Connaught Place, Aerocity, Nehru Place, Gurugram, and Noida',
    officeAreas: 'Connaught Place, Gurugram, or Noida',
    chooseAreas: 'Connaught Place, Aerocity, Nehru Place, Cyber City Gurugram, and Noida Sector 62',
    coverage: 'Connaught Place, Aerocity, Nehru Place, Saket, Vasant Kunj, Okhla, Gurugram, and Noida',
    setupNote:
      'First, you’ll need written consent from the owner and, where applicable, the Resident Welfare Association (RWA), along with police verification for staff and tenants. Next, you’ll want to factor in recurring rental, maintenance, and power backup costs.',
    cityNote:
      'The most obvious benefit is significant cost savings compared to booking business hotels in Aerocity and Connaught Place year-round, especially for teams that move between Delhi, Gurugram, and Noida.',
    areas: [
      { name: 'Connaught Place', note: 'Central Business District & Barakhamba Road' },
      { name: 'Aerocity', note: 'IGI Airport hospitality district' },
      { name: 'Nehru Place', note: 'IT & commercial hub, South Delhi' },
      { name: 'Saket', note: 'District Centre & Press Enclave Road' },
      { name: 'Vasant Kunj', note: 'Embassy & airport-side residences' },
      { name: 'Okhla', note: 'Okhla Industrial Area & Jasola' },
      { name: 'Gurugram', note: 'DLF Cyber City & Golf Course Road' },
      { name: 'Noida', note: 'Sector 62 & Sector 125–135 IT corridor' },
    ],
    localities: ['Connaught Place', 'Aerocity', 'Nehru Place', 'Saket', 'Vasant Kunj', 'Okhla', 'Gurugram', 'Noida'],
  },
  {
    slug: 'hyderabad',
    name: 'Hyderabad',
    heroAreas: 'HITEC City, Gachibowli, the Financial District, Kondapur, Banjara Hills, and Begumpet',
    aboutAreas: 'HITEC City, Gachibowli, the Financial District, Kondapur, and Madhapur',
    officeAreas: 'HITEC City, Gachibowli, or the Financial District',
    chooseAreas: 'HITEC City, Gachibowli, the Financial District, Kondapur, and Begumpet',
    coverage: 'HITEC City, Madhapur, Gachibowli, the Financial District, Kondapur, Banjara Hills, Jubilee Hills, Begumpet, and Shamshabad',
    setupNote:
      'First, you’ll need consent from the owner and the gated community’s association, which often register visitors and staff at the gate. Next, you’ll want to factor in recurring rental, community maintenance, and utility costs.',
    cityNote:
      'The most obvious benefit is significant cost savings compared to booking hotels around HITEC City and the Financial District for the long project stays common in Hyderabad’s technology and pharma sectors.',
    areas: [
      { name: 'HITEC City', note: 'Madhapur IT corridor & Cyber Towers' },
      { name: 'Gachibowli', note: 'Financial District & Nanakramguda' },
      { name: 'Kondapur', note: 'Residential hub near the IT parks' },
      { name: 'Banjara Hills', note: 'Road No. 1–12 corporate offices' },
      { name: 'Jubilee Hills', note: 'Executive residences & film district' },
      { name: 'Begumpet', note: 'Central business district & old airport' },
      { name: 'Kukatpally', note: 'KPHB & JNTU corridor' },
      { name: 'Shamshabad', note: 'Rajiv Gandhi International Airport' },
    ],
    localities: ['HITEC City', 'Madhapur', 'Gachibowli', 'Financial District', 'Kondapur', 'Banjara Hills', 'Jubilee Hills', 'Begumpet', 'Kukatpally', 'Shamshabad'],
  },
  {
    slug: 'chennai',
    name: 'Chennai',
    heroAreas: 'OMR, Guindy, Nungambakkam, T. Nagar, Sholinganallur, and the Sriperumbudur belt',
    aboutAreas: 'OMR, Guindy, Nungambakkam, Anna Salai, and Sholinganallur',
    officeAreas: 'OMR, Guindy, or Nungambakkam',
    chooseAreas: 'OMR, Guindy, Nungambakkam, Ambattur, and the Sriperumbudur–Oragadam manufacturing belt',
    coverage: 'OMR, Sholinganallur, Siruseri, Guindy, Nungambakkam, T. Nagar, Anna Salai, Ambattur, and Sriperumbudur',
    setupNote:
      'First, you’ll need consent from the owner and the apartment association, and a registered rental agreement for the property. Next, you’ll want to factor in recurring rental, maintenance, and water supply costs.',
    cityNote:
      'The most obvious benefit is significant cost savings compared to booking hotels on OMR and in Guindy year-round, particularly for engineers and auditors on long assignments at Chennai’s IT parks and manufacturing plants.',
    areas: [
      { name: 'OMR', note: 'Old Mahabalipuram Road IT Expressway' },
      { name: 'Sholinganallur', note: 'ELCOT SEZ & SIPCOT Siruseri' },
      { name: 'Guindy', note: 'Industrial Estate & Olympia Tech Park' },
      { name: 'Nungambakkam', note: 'Consulates & corporate offices' },
      { name: 'T. Nagar', note: 'Central Chennai commercial district' },
      { name: 'Anna Salai', note: 'Mount Road business corridor' },
      { name: 'Ambattur', note: 'Ambattur Industrial Estate' },
      { name: 'Sriperumbudur', note: 'Oragadam auto & electronics belt' },
    ],
    localities: ['OMR', 'Sholinganallur', 'Siruseri', 'Guindy', 'Nungambakkam', 'T. Nagar', 'Anna Salai', 'Ambattur', 'Sriperumbudur'],
  },
  {
    slug: 'goa',
    name: 'Goa',
    heroAreas: 'Panaji, Porvorim, Margao, Vasco da Gama, Verna, and the North Goa coast',
    aboutAreas: 'Panaji, Porvorim, Margao, Verna, and Vasco da Gama',
    officeAreas: 'Panaji, Verna, or Vasco da Gama',
    chooseAreas: 'Panaji, Porvorim, Margao, Verna Industrial Estate, and the port at Vasco da Gama',
    coverage: 'Panaji, Porvorim, Calangute, Candolim, Mapusa, Margao, Verna, Vasco da Gama, and Ponda',
    setupNote:
      'First, you’ll need the owner’s consent and, for any property hosting paying guests, registration under the Goa Registration of Tourist Trade rules. Next, you’ll want to factor in recurring rental, maintenance, and monsoon upkeep costs.',
    cityNote:
      'The most obvious benefit is significant cost savings compared to booking resort-rate hotels during Goa’s peak season, for teams at the port, the pharma and manufacturing units in Verna, and company offsites.',
    areas: [
      { name: 'Panaji', note: 'State capital & government offices' },
      { name: 'Porvorim', note: 'Secretariat & North Goa business hub' },
      { name: 'Calangute', note: 'Calangute–Candolim coastal belt' },
      { name: 'Mapusa', note: 'North Goa commercial town & Mopa Airport' },
      { name: 'Margao', note: 'South Goa commercial centre' },
      { name: 'Verna', note: 'Verna Industrial Estate' },
      { name: 'Vasco da Gama', note: 'Mormugao Port & Dabolim Airport' },
      { name: 'Ponda', note: 'Kundaim Industrial Estate & central Goa' },
    ],
    localities: ['Panaji', 'Porvorim', 'Calangute', 'Candolim', 'Mapusa', 'Margao', 'Verna', 'Vasco da Gama', 'Ponda'],
  },
  {
    slug: 'bengaluru',
    name: 'Bengaluru',
    heroAreas: 'Whitefield, Electronic City, Outer Ring Road, Koramangala, Manyata Tech Park, and MG Road',
    aboutAreas: 'Whitefield, Electronic City, Outer Ring Road, Koramangala, and Manyata Tech Park',
    officeAreas: 'Whitefield, Outer Ring Road, or Electronic City',
    chooseAreas: 'Whitefield, Electronic City, the Outer Ring Road tech corridor, Manyata Tech Park, and MG Road',
    coverage: 'Whitefield, Marathahalli, Bellandur, Electronic City, Koramangala, HSR Layout, Indiranagar, MG Road, and Hebbal',
    setupNote:
      'First, you’ll need consent from the owner and the apartment owners’ association, and a registered rental agreement for the property. Next, you’ll want to factor in recurring rental, maintenance, and water tanker or backup costs.',
    cityNote:
      'The most obvious benefit is significant cost savings compared to booking hotels near Bengaluru’s tech parks year-round, and shorter commutes for teams who would otherwise spend hours in traffic.',
    areas: [
      { name: 'Whitefield', note: 'ITPL & EPIP Zone' },
      { name: 'Outer Ring Road', note: 'Marathahalli–Bellandur tech corridor' },
      { name: 'Electronic City', note: 'Phase 1 & 2 IT parks, Hosur Road' },
      { name: 'Koramangala', note: 'Startup & commercial hub' },
      { name: 'HSR Layout', note: 'Residential hub near Sarjapur Road' },
      { name: 'Indiranagar', note: '100 Feet Road & Old Airport Road' },
      { name: 'MG Road', note: 'Central Business District & UB City' },
      { name: 'Hebbal', note: 'Manyata Tech Park & airport road' },
    ],
    localities: ['Whitefield', 'Marathahalli', 'Bellandur', 'Electronic City', 'Koramangala', 'HSR Layout', 'Indiranagar', 'MG Road', 'Hebbal'],
  },
  {
    slug: 'ahmedabad',
    name: 'Ahmedabad',
    heroAreas: 'SG Highway, Prahlad Nagar, Navrangpura, GIFT City, Bodakdev, and Sanand',
    aboutAreas: 'SG Highway, Prahlad Nagar, Navrangpura, Bodakdev, and GIFT City',
    officeAreas: 'SG Highway, Prahlad Nagar, or GIFT City',
    chooseAreas: 'SG Highway, Prahlad Nagar, Navrangpura, GIFT City, and the Sanand–Changodar industrial belt',
    coverage: 'SG Highway, Prahlad Nagar, Bodakdev, Satellite, Vastrapur, Navrangpura, Ashram Road, Gandhinagar, and GIFT City',
    setupNote:
      'First, you’ll need a no-objection letter from the housing society and a registered rent agreement for the flat. Next, you’ll want to factor in recurring rental, society maintenance, and utility costs.',
    cityNote:
      'The most obvious benefit is significant cost savings compared to booking hotels along SG Highway and in GIFT City for project teams and plant visitors who stay for weeks at a time.',
    areas: [
      { name: 'SG Highway', note: 'Corporate offices & IT parks' },
      { name: 'Prahlad Nagar', note: 'Corporate Road & business towers' },
      { name: 'Navrangpura', note: 'CG Road & central business district' },
      { name: 'Bodakdev', note: 'Judges Bungalow Road & Sindhu Bhavan Road' },
      { name: 'Satellite', note: 'Residential hub near Vastrapur' },
      { name: 'Ashram Road', note: 'Banking & commercial corridor' },
      { name: 'GIFT City', note: 'Gujarat International Finance Tec-City' },
      { name: 'Sanand', note: 'Sanand GIDC & Changodar industrial belt' },
    ],
    localities: ['SG Highway', 'Prahlad Nagar', 'Bodakdev', 'Satellite', 'Vastrapur', 'Navrangpura', 'Ashram Road', 'Gandhinagar', 'GIFT City', 'Sanand'],
  },
];

export const guestHouseCityBySlug = (slug: string) => GUEST_HOUSE_CITIES.find((c) => c.slug === slug);
export const GUEST_HOUSE_HUB = '/services/guest-house-management/';
export const guestHousePath = (slug: string) => `${GUEST_HOUSE_HUB}${slug}/`;
