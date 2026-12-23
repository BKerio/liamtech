/**
 * Copy and data for the public site. Prices and claims here are shown to customers:
 * keep them in step with what the business actually offers.
 */

export type Unit = {
  slug: string;
  name: string;
  short: string;
  price: string;
  priceBasis: string;
  image: string;
  imagePosition?: string;
  alt: string;
  suits: string;
  summary: string;
  body: string[];
  features: string[];
  included: string[];
  note?: string;
};

export const UNITS: Unit[] = [
  {
    slug: "vip-trailer",
    name: "VIP 1+1 trailer",
    short: "VIP trailer",
    price: "KSh 15,000",
    priceBasis: "per event",
    image: "/static/img/photos/vip-trailer.jpg",
    alt: "White VIP toilet trailer with two cabins and fold-down steps",
    suits: "Weddings, ruracios, corporate functions",
    summary:
      "A towable trailer with a ladies' cabin and a gents' cabin, each with a flushing ceramic toilet, basin, mirror and lighting.",
    body: [
      "This is the unit guests remember for the right reasons. Each cabin has a flushing ceramic toilet, running water at the basin, a mirror and interior lighting, so it feels like an indoor washroom rather than a portable one.",
      "The trailer carries its own fresh-water tank and lighting, so it works at a garden, farm or tented venue with no water or power connection. We level it on arrival and fit the steps; all you need is firm, reasonably flat ground that a vehicle can reach.",
    ],
    features: [
      "Separate ladies' and gents' cabins",
      "Flushing ceramic toilets",
      "Basin with running water, mirror and vanity",
      "Interior LED lighting",
      "On-board fresh-water tank",
    ],
    included: [
      "Delivery, levelling and set-up before guests arrive",
      "Hand soap, paper towels, tissue and air freshener",
      "Collection after the event",
      "Optional uniformed attendant for the day",
    ],
  },
  {
    slug: "standard-toilet",
    name: "Standard portable toilet",
    short: "Standard unit",
    price: "KSh 5,000",
    priceBasis: "per unit, per day",
    image: "/static/img/photos/standard-unit.jpg",
    alt: "Row of standard portable toilet cabins on grass",
    suits: "Construction sites, markets, festivals, large gatherings",
    summary:
      "A single, lockable, ventilated cabin with a chemical holding tank. Tough, quick to place, and easy to add in numbers.",
    body: [
      "The standard unit is the workhorse of the fleet: a single moulded cabin with a chemical holding tank that keeps odour down between services. It is light enough to place almost anywhere a pickup can reach.",
      "On events we deliver them in banks, usually alongside a handwash station. On sites they stay as long as the job runs, with scheduled emptying and cleaning. Weekly and monthly site rates are lower than the day rate.",
    ],
    features: [
      "Lockable door with privacy indicator",
      "Ventilated cabin with anti-slip floor",
      "Chemical holding tank for odour control",
      "Coat hook and tissue holder",
    ],
    included: [
      "Delivery, placement and collection",
      "First chemical and water charge",
      "Tissue and hand sanitiser",
      "Scheduled servicing on long-term hire",
    ],
  },
  {
    slug: "accessible-unit",
    name: "Accessible unit",
    short: "Accessible unit",
    price: "On request",
    priceBasis: "quoted with your order",
    image: "/static/img/photos/hero-trailer.jpg",
    imagePosition: "18% 60%",
    alt: "Toilet trailer with a ramp entrance set up beside an event marquee",
    suits: "Public events, churches, functions with elderly guests",
    summary:
      "A larger cabin with a step-free entrance, room to turn a wheelchair, and grab rails beside the toilet.",
    body: [
      "If your guest list includes wheelchair users, elderly relatives or parents with small children, one accessible unit makes a real difference. The entrance is step-free, the cabin is wide enough to turn a wheelchair, and there are grab rails where they are needed.",
      "We recommend at least one on any public event, and we place it on the firmest, flattest ground closest to the seating.",
    ],
    features: [
      "Step-free entrance",
      "Wide cabin with turning space",
      "Heavy-duty grab rails",
      "Hand basin",
    ],
    included: [
      "Delivery and careful placement on level ground",
      "Tissue, soap and sanitiser",
      "Collection after the event",
    ],
    note: "Availability is limited, so mention it early when you book.",
  },
  {
    slug: "handwash-station",
    name: "Handwash station",
    short: "Handwash station",
    price: "Add-on",
    priceBasis: "priced with your toilets",
    image: "/static/img/photos/handwash-station.jpg",
    alt: "Freestanding handwash station with a water container and soap dispenser",
    suits: "Catering areas, food stalls, work sites",
    summary:
      "A freestanding station with clean water, soap and a waste-water container. Place it by the toilets or by the food.",
    body: [
      "Standard portable toilets do not have a basin, so a handwash station next to each bank of toilets is the simplest way to keep an event hygienic. They are also useful wherever food is served or handled.",
      "Stations can be hired on their own for site canteens, markets and outdoor kitchens.",
    ],
    features: [
      "Clean-water tank",
      "Hands-free or tap dispensing",
      "Liquid soap",
      "Waste-water container",
    ],
    included: [
      "Delivery and placement",
      "Filled with clean water and stocked with soap",
      "Refills on multi-day hire",
    ],
  },
];

export function getUnit(slug: string) {
  return UNITS.find((u) => u.slug === slug);
}

export type Sector = {
  slug: "events" | "construction";
  path: string;
  name: string;
  title: string;
  intro: string;
  image: string;
  alt: string;
  points: { title: string; text: string }[];
  recommended: string[];
  faqs: { q: string; a: string }[];
};

export const SECTORS: Record<Sector["slug"], Sector> = {
  events: {
    slug: "events",
    path: "/events/",
    name: "Events",
    title: "Toilets for weddings, ruracios and events",
    intro:
      "Guests notice the toilets. We deliver early, place the units where people can find them without walking past the high table, and keep them clean until the last guest leaves.",
    image: "/static/img/kenya/naivasha-grounds.jpg",
    alt: "Open grass grounds under acacia trees in Naivasha",
    points: [
      {
        title: "Set up before your caterers",
        text: "We deliver and level units the day before or early on the morning of the event, so set-up never waits on us.",
      },
      {
        title: "Sensible placement",
        text: "Close enough to be convenient, far enough from food and seating. Tell us the layout and we will suggest the best spot.",
      },
      {
        title: "An attendant who stays",
        text: "A uniformed attendant keeps cabins clean, restocks tissue and soap, and deals with anything that comes up during the day.",
      },
      {
        title: "Gone by morning",
        text: "We collect after the event, or the next morning if the venue prefers, and leave the ground as we found it.",
      },
    ],
    recommended: [
      "VIP 1+1 trailer for the main guests",
      "Standard units in a bank for larger crowds",
      "A handwash station next to every bank of standard units",
      "One accessible unit for public events",
    ],
    faqs: [
      {
        q: "How early do you deliver?",
        a: "Usually the day before, or early on the morning of the event. We agree a time with you or your planner when you book.",
      },
      {
        q: "Does the VIP trailer need water or power?",
        a: "No. It carries its own water tank and lighting. It does need firm, reasonably level ground that our vehicle can reach.",
      },
      {
        q: "What happens if the units need cleaning during the event?",
        a: "Book an attendant and they will keep the units clean and stocked throughout. Without one, we stock the units fully before handover.",
      },
    ],
  },
  construction: {
    slug: "construction",
    path: "/construction/",
    name: "Construction sites",
    title: "Site toilets that stay clean all project long",
    intro:
      "A site toilet only works if it is emptied on time. We place units where your crew can reach them, then service them on a fixed schedule for as long as the job runs.",
    image: "/static/img/kenya/nairobi-construction.jpg",
    alt: "Building going up in central Nairobi, with a yellow tower crane",
    points: [
      {
        title: "A fixed service day",
        text: "Weekly or twice-weekly, agreed at the start. Our vacuum truck empties the tank, the cabin is washed, chemical is recharged and tissue restocked.",
      },
      {
        title: "Licensed waste disposal",
        text: "Waste is taken away by vacuum truck and disposed of at approved facilities, in line with NEMA requirements.",
      },
      {
        title: "Weekly and monthly rates",
        text: "Long-term hire costs less per day than event hire. Add or remove units as your crew grows or the job winds down.",
      },
      {
        title: "Moved when the site changes",
        text: "When the work moves to another part of the site, tell us and we will reposition the units.",
      },
    ],
    recommended: [
      "Standard units, roughly one for every 20 workers",
      "A handwash station by the toilets and one by the canteen",
      "Weekly servicing as a minimum; twice weekly on busy sites",
    ],
    faqs: [
      {
        q: "How often are site toilets serviced?",
        a: "Weekly as standard, or twice weekly on larger crews. Each service includes emptying, washing, chemical recharge and restocking.",
      },
      {
        q: "Can I hire for just a few weeks?",
        a: "Yes. Weekly rates apply from the first week, and monthly rates for longer projects.",
      },
      {
        q: "What do you need from the site?",
        a: "A placement spot on firm ground that our vacuum truck can reach on service days.",
      },
    ],
  },
};

export const SERVICE_AREAS = [
  { region: "Nairobi", places: "Karen, Runda, Westlands, Kileleshwa, Lang'ata, Embakasi, Utawala, Ruai" },
  { region: "Kiambu", places: "Kiambu town, Ruiru, Juja, Thika, Limuru, Kikuyu" },
  { region: "Kajiado", places: "Kitengela, Ngong, Rongai, Isinya, Kajiado town" },
  { region: "Machakos", places: "Syokimau, Mlolongo, Athi River, Machakos town" },
  { region: "Rift Valley", places: "Naivasha, Nakuru, Nyandarua, Eldoret, Nanyuki" },
  { region: "Further afield", places: "Mombasa, Kisumu and other towns by arrangement" },
];

export const RATE_CARD = [
  { item: "Standard portable toilet", basis: "Per unit, per day", price: "KSh 5,000", note: "Lower weekly and monthly site rates" },
  { item: "VIP 1+1 trailer", basis: "Per event", price: "KSh 15,000", note: "Ladies' and gents' cabins" },
  { item: "Accessible unit", basis: "Per event or day", price: "On request", note: "Limited availability" },
  { item: "Handwash station", basis: "Per station", price: "Add-on", note: "Priced with your toilets" },
  { item: "On-site attendant", basis: "Per day", price: "On request", note: "Recommended for events" },
];

export const FAQS = [
  {
    q: "How many toilets do I need?",
    a: "For a 4–6 hour event, plan on one toilet for every 50–75 guests, and more if alcohol is served. Our calculator above gives a starting point; we confirm the numbers with you before booking.",
  },
  {
    q: "What does the price include?",
    a: "Delivery, set-up, supplies (tissue, soap, sanitiser) and collection. The final price depends on the number of units, how long you need them and how far we travel, and we give you the full figure before you book.",
  },
  {
    q: "How far ahead should I book?",
    a: "As early as you can for weekend weddings, since VIP trailers go first. If your date is close, call us: same-day dispatch within Nairobi is available.",
  },
  {
    q: "Do you deliver outside Nairobi?",
    a: "Yes, to Kiambu, Kajiado, Machakos, Naivasha, Nakuru and further by arrangement. Tell us the location and we will quote the transport cost.",
  },
  {
    q: "Do you sell units?",
    a: "Yes. We supply new and refurbished portable toilets and can arrange trailers for schools, farms and estates. Ask us for current stock.",
  },
];

/** Kenyan photos from Wikimedia Commons. Their licences require the credit shown on the page and on /credits/. */
export type Photo = {
  slug: string;
  place: string;
  alt: string;
  artist: string;
  license: string;
  licenseUrl: string;
  source: string;
  position?: string;
};

export const PHOTOS: Record<string, Photo> = {
  "nairobi-skyline": {
    slug: "nairobi-skyline",
    place: "Nairobi",
    alt: "Nairobi city skyline at golden hour, seen from the KICC rooftop",
    artist: "Lebu Ayiga",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: "https://commons.wikimedia.org/wiki/File:Aerial_view_of_the_Nairobi_skyline_from_the_KICC_rooftop_at_golden_hour.jpg",
    position: "50% 60%",
  },
  "ceremony-dancer": {
    slug: "ceremony-dancer",
    place: "A Nairobi wedding",
    alt: "Close-up of a traditional dancer's ankle bells on the grass at a wedding",
    artist: "Antony Trivet",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: "https://commons.wikimedia.org/wiki/File:Wedding_Photographers_In_Nairobi_By_Antony_Trivet-1158.jpg",
    position: "60% 55%",
  },
  "nairobi-crane": {
    slug: "nairobi-crane",
    place: "Nairobi CBD",
    alt: "Tower crane over a construction site in the Nairobi CBD",
    artist: "Samuel Kiongo",
    license: "CC0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    source: "https://commons.wikimedia.org/wiki/File:Tower_crane_at_a_construction_site_in_Nairobi_CBD.jpg",
    position: "50% 40%",
  },
  "naivasha-grounds": {
    slug: "naivasha-grounds",
    place: "Naivasha",
    alt: "Open grass grounds under acacia trees in Naivasha",
    artist: "Ninara",
    license: "CC BY 2.0",
    licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    source: "https://commons.wikimedia.org/wiki/File:Naivasha,_Kenya_(53533642622).jpg",
  },
  "nairobi-construction": {
    slug: "nairobi-construction",
    place: "Nairobi",
    alt: "Building going up in central Nairobi, with a yellow tower crane",
    artist: "SuaveKevinKariuki",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: "https://commons.wikimedia.org/wiki/File:Construction_in_Nairobi.JPG",
  },
};

/** The home page hero cross-fades through these, in order. */
export const HERO_PHOTOS = ["nairobi-skyline", "ceremony-dancer", "nairobi-crane", "naivasha-grounds"].map((k) => PHOTOS[k]);

/** The credited photo behind an image path, if it is one of ours from Commons. */
export function photoFor(src: string): Photo | undefined {
  return Object.values(PHOTOS).find((p) => src.endsWith(`/${p.slug}.jpg`));
}
