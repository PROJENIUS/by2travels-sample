/**
 * All site content in one place: company details, packages, destinations,
 * reviews and FAQs. Packages, prices, reviews and FAQs come from the
 * current by2travel.com site; edit them here and every page updates.
 */

export const SITE = {
  name: "By2 Travel",
  tagline: "Your trusted travel partner for handcrafted domestic and international holidays.",
  phone: "+91 95149 99915",
  phoneHref: "tel:+919514999915",
  landline: "0452 425 2828",
  phone2: "+91 63845 77778",
  whatsapp: "919514999915", // one number for every WhatsApp button
  email: "sales@by2travel.com",
  address: "No. 30C, Rakesh Towers, 3rd floor, Subramania Pillai Street, Bypass Road, S.S. Colony (above Indian Bank), Madurai – 625016, Tamil Nadu",
  mapQuery: "Rakesh Towers, Bypass Road, S.S. Colony, Madurai 625016",
  social: {
    instagram: "https://www.instagram.com/by2_travel/",
    youtube: "https://www.youtube.com/@by2travel608",
    facebook: "https://facebook.com/profile.php?id=61566417782298",
  },
};

export const waLink = (text = "Hi By2 Travel! I'd like help planning a holiday.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const rupees = (n) => `₹${Number(n).toLocaleString("en-IN")}`;

const img = (n) => `/img/pkg/${n}`;

/* type: intl | india | south | honeymoon   ·   fixed = group departure dates */
export const PACKAGES = [
  { slug: "best-of-vietnam-hanoi-da-nang", title: "Best of Vietnam – Hanoi & Da Nang", place: "Vietnam", type: "intl", price: 115000, nights: 5, image: img("vietnam.webp"), fixed: ["2027-02-22"], meals: "Breakfast", hotel: 3, flights: false, group: 40 },
  { slug: "vietnam-north-south", title: "Vietnam North to South", place: "Vietnam", type: "intl", price: 59000, nights: 6, image: img("vietnam-ns.webp"), fixed: ["2027-02-23"], meals: "Breakfast", hotel: 3, flights: false },
  { slug: "vietnam-hanoi-danang-phuquoc-hcmc", title: "Vietnam Grand Tour – Hanoi, Da Nang, Phu Quoc & Ho Chi Minh City", place: "Vietnam", type: "intl", price: 71600, nights: 10, image: img("hanoi.webp"), fixed: ["2027-02-22"], meals: "Breakfast", hotel: 3, flights: false },
  { slug: "vietnam-hanoi-danang-hcmc", title: "Vietnam – Hanoi, Da Nang & Ho Chi Minh City", place: "Vietnam", type: "intl", price: 51000, nights: 6, image: img("danang.webp"), fixed: ["2027-02-22"], meals: "Breakfast", hotel: 3, flights: false },
  { slug: "north-vietnam-hanoi", title: "North Vietnam – Hanoi Heritage & Heart", place: "Vietnam", type: "intl", price: 35500, nights: 3, image: img("hanoi.webp"), fixed: ["2027-02-23"], meals: "Breakfast + Lunch", hotel: 3, flights: false },
  { slug: "central-vietnam-da-nang", title: "Central Vietnam – Da Nang", place: "Vietnam", type: "intl", price: 32300, nights: 3, image: img("danang.webp"), fixed: ["2027-02-22"], meals: "Breakfast + Lunch", hotel: 3, flights: false },
  { slug: "phu-quoc-island", title: "Phu Quoc Island Escape", place: "Vietnam", type: "intl", price: 43300, nights: 4, image: img("phu-quoc.webp"), fixed: ["2027-03-15"], meals: "Breakfast", hotel: 3, flights: false },
  { slug: "vietnam-cambodia", title: "Vietnam & Cambodia – North to South", place: "Vietnam & Cambodia", type: "intl", price: 94200, nights: 9, image: img("vietnam-cambodia.jpeg"), meals: "Breakfast", hotel: 3, flights: false },
  { slug: "sri-lanka-explorer", title: "Sri Lanka Explorer – Sigiriya, Kandy & Colombo", place: "Sri Lanka", type: "intl", price: 49000, nights: 4, image: img("srilanka.webp"), fixed: ["2027-01-26", "2027-02-03"], meals: "Breakfast", hotel: 3, flights: false },
  { slug: "sri-lanka", title: "Sri Lanka Getaway", place: "Sri Lanka", type: "intl", price: 33000, nights: 4, image: img("srilanka.webp"), fixed: ["2027-01-26"], meals: "Breakfast", hotel: 3, flights: false },
  { slug: "dubai-dreamscape", title: "Dubai Dreamscape – Dubai & Abu Dhabi", place: "Dubai", type: "intl", price: 89500, nights: 4, image: img("dubai.jpeg"), fixed: ["2027-01-15"], meals: "Breakfast", hotel: 3, flights: true, best: true },
  { slug: "singapore-malaysia-thailand", title: "Singapore, Malaysia & Thailand – Trio", place: "Singapore · Malaysia · Thailand", type: "intl", price: 130000, nights: 8, image: img("trio.webp"), meals: "Breakfast", hotel: 3, flights: false, best: true },
  { slug: "singapore-malaysia", title: "Singapore & Malaysia – Dual Delight", place: "Singapore · Malaysia", type: "intl", price: 107700, nights: 5, image: img("singapore-malaysia.webp"), meals: "All meals", hotel: 3, flights: false },
  { slug: "thailand-vacation", title: "Thailand Vacation – Bangkok & Pattaya", place: "Thailand", type: "intl", price: 49900, nights: 3, image: img("thailand.webp"), fixed: ["2027-02-22"], meals: "Breakfast", hotel: 3, flights: false },
  { slug: "thailand-paradise-in-motion", title: "Thailand – Paradise in Motion", place: "Thailand", type: "intl", price: 17000, nights: 3, image: img("thailand-2.jpg"), meals: "Breakfast", hotel: 3, flights: false, best: true },
  { slug: "scenic-malaysia", title: "Scenic Malaysia – Kuala Lumpur", place: "Malaysia", type: "intl", price: 58200, nights: 3, image: img("kuala-lumpur.jpg"), fixed: ["2027-01-18"], meals: "Breakfast", hotel: 3, flights: false },
  { slug: "malaysia-wonders", title: "Malaysia Wonders – City to Island", place: "Malaysia", type: "intl", price: 19000, nights: 3, image: img("kuala-lumpur.jpg"), meals: "Breakfast", hotel: 3, flights: false },
  { slug: "maldives-island-bliss", title: "Island Bliss in the Maldives", place: "Maldives", type: "honeymoon", price: 33000, nights: 3, image: img("maldives.jpg"), meals: "Breakfast", hotel: 4, flights: false, best: true },
  { slug: "kashmir-snow-kingdom", title: "Kashmir – Kingdom of Snow", place: "Kashmir", type: "india", price: 40000, nights: 4, image: img("kashmir.webp"), fixed: ["2027-01-09", "2027-01-22"], meals: "Breakfast + Dinner", hotel: 3, flights: false },
  { slug: "kashmir-heaven-on-earth", title: "Kashmir – Heaven on Earth", place: "Kashmir", type: "honeymoon", price: 21000, nights: 4, image: img("kashmir.webp"), meals: "Breakfast + Dinner", hotel: 3, flights: false },
  { slug: "leh-ladakh-riders-heaven", title: "Rider's Heaven – Leh Ladakh", place: "Ladakh", type: "india", price: 25000, nights: 4, image: img("ladakh.webp"), meals: "Breakfast + Dinner", hotel: 3, flights: false, best: true },
  { slug: "vibrant-gujarat", title: "Vibrant Gujarat", place: "Gujarat", type: "india", price: 34500, nights: 6, image: img("gujarat.webp"), meals: "Breakfast + Dinner", hotel: 3, flights: true },
  { slug: "badrinath-kedarnath-yatra", title: "Badrinath – Kedarnath Yatra", place: "Uttarakhand", type: "india", price: 29700, nights: 7, image: img("kedarnath.webp"), meals: "Breakfast + Dinner", hotel: 3, flights: false },
  { slug: "nainital-lake-paradise", title: "Nainital – The Lake Paradise", place: "Nainital", type: "india", price: 25500, nights: 4, image: img("nainital.webp"), meals: "Breakfast", hotel: 3, flights: false },
  { slug: "amritsar-punjab", title: "Punjab – Amritsar Special", place: "Punjab", type: "india", price: 13300, nights: 3, image: img("amritsar.webp"), meals: "Breakfast", hotel: 3, flights: false },
  { slug: "manali-winter-escape", title: "Manali – Winter Escape", place: "Himachal", type: "honeymoon", price: 11750, nights: 3, image: img("manali.webp"), meals: "Breakfast", hotel: 3, flights: false },
  { slug: "meghalaya-abode-of-clouds", title: "Meghalaya – Abode of the Clouds", place: "Meghalaya", type: "india", price: 29000, nights: 4, image: img("meghalaya.webp"), meals: "Breakfast", hotel: 3, flights: false },
  { slug: "andaman-blue-odyssey", title: "Andaman – Blue Odyssey", place: "Andaman", type: "honeymoon", price: 40000, nights: 4, image: img("andaman.webp"), meals: "Breakfast", hotel: 3, flights: false },
  { slug: "golden-triangle", title: "Golden Triangle – Delhi, Agra & Jaipur", place: "North India", type: "india", price: 19900, nights: 4, image: img("golden-triangle.webp"), meals: "Breakfast", hotel: 3, flights: false },
  { slug: "rajasthan-imperial-heart", title: "Rajasthan – The Imperial Heart of India", place: "Rajasthan", type: "india", price: 25500, nights: 5, image: img("rajasthan.webp"), meals: "Breakfast", hotel: 3, flights: false },
  { slug: "darjeeling-queen-of-hills", title: "Darjeeling – Queen of the Hills", place: "Darjeeling", type: "honeymoon", price: 19400, nights: 3, image: img("darjeeling.webp"), meals: "Breakfast", hotel: 3, flights: false },
  { slug: "odisha-heritage", title: "Odisha – Heritage & Spiritual Escape", place: "Odisha", type: "india", price: 28000, nights: 4, image: img("odisha.jpeg"), meals: "Breakfast", hotel: 3, flights: false },
  { slug: "coorg-mist-and-mountains", title: "Coorg – A Symphony of Mist & Mountains", place: "Coorg", type: "south", price: 19000, nights: 3, image: img("coorg.jpg"), meals: "Breakfast", hotel: 3, flights: false },
  { slug: "kerala-serenity", title: "Kerala Serenity – Munnar, Thekkady & Alleppey", place: "Kerala", type: "south", price: 19250, nights: 4, image: img("kerala.webp"), meals: "Breakfast", hotel: 3, flights: false, best: true },
  { slug: "munnar-special", title: "Munnar Special", place: "Kerala", type: "south", price: 12500, nights: 2, image: img("munnar.webp"), meals: "Breakfast", hotel: 3, flights: false },
];

export const TYPES = [
  { key: "all", label: "All holidays" },
  { key: "fixed", label: "Group departures" },
  { key: "intl", label: "International" },
  { key: "india", label: "India" },
  { key: "honeymoon", label: "Honeymoon" },
  { key: "south", label: "South India" },
];

export const BUDGETS = [
  { key: "any", label: "Any budget", min: 0, max: Infinity },
  { key: "25", label: "Under ₹25,000", min: 0, max: 25000 },
  { key: "50", label: "₹25,000 – ₹50,000", min: 25000, max: 50000 },
  { key: "100", label: "₹50,000 – ₹1 lakh", min: 50000, max: 100000 },
  { key: "100+", label: "₹1 lakh +", min: 100000, max: Infinity },
];

export const matchesType = (p, type) => type === "all" || (type === "fixed" ? Boolean(p.fixed) : p.type === type);

export const DESTINATIONS = [
  { name: "Vietnam", image: img("vietnam.webp"), q: "Vietnam", note: "Easy e-visa" },
  { name: "Thailand", image: img("thailand.webp"), q: "Thailand", note: "Visa on arrival" },
  { name: "Maldives", image: img("maldives.jpg"), q: "Maldives", note: "Honeymoon favourite" },
  { name: "Dubai", image: img("dubai.jpeg"), q: "Dubai", note: "Flights included" },
  { name: "Sri Lanka", image: img("srilanka.webp"), q: "Sri Lanka", note: "Short flight from Chennai" },
  { name: "Kashmir", image: img("kashmir.webp"), q: "Kashmir", note: "Snow season" },
  { name: "Kerala", image: img("kerala.webp"), q: "Kerala", note: "Backwaters & hills" },
  { name: "Ladakh", image: img("ladakh.webp"), q: "Ladakh", note: "For riders" },
];

export const REVIEWS = [
  { name: "Magesh Chandhran", trip: "Bhutan", text: "By2Travel made our Bhutan tour truly unforgettable! Their service was excellent from start to finish – smooth transport, clean stays, and well-planned sightseeing. Our guide was so kind and knowledgeable." },
  { name: "Kaviya Vaishnavi", trip: "Sri Lanka", text: "Our Sri Lanka trip was absolutely incredible. Everything was perfectly organized — from beautiful stays and smooth transport to immersive local experiences. Highly recommended!" },
  { name: "Arun Kumar", trip: "London", text: "Had an amazing trip to London, perfectly organized by by2travel. From flights and stay to sightseeing, everything was seamless. Their attention to detail and prompt support made it stress-free." },
  { name: "Mr. R", trip: "Bali", text: "From the lush rice terraces of Ubud to the beaches of Seminyak, every day was filled with adventure and relaxation. Timely transfers, top-quality stays and a friendly expert guide." },
  { name: "Ammai Yappan", trip: "Kerala", text: "What an incredible Kerala trip! Stunning backwaters, beautiful landscapes, and flawless planning. Huge thanks to the by2travel team for a truly unforgettable experience!" },
  { name: "Koti B", trip: "Kuala Lumpur", text: "I booked my birthday trip to Kuala Lumpur. They guided us throughout the tour, were very friendly and caring, and the food and resort were the best. The rooms were neat and clean." },
  { name: "Velan", trip: "Delhi", text: "Everything was well-organized — from transport to accommodation. The team was professional, responsive, and made the whole experience smooth and enjoyable." },
  { name: "Joshua Melvis", trip: "Manali", text: "The itinerary was carefully crafted, with a perfect balance of adventure, relaxation and culture. The hotel was comfortable and clean, with stunning views of the mountains." },
];

export const FAQS = [
  ["Can I change the itinerary and hotels?", "Yes, 100%. We customise sightseeing, resort upgrades, cab options and daily timings to suit your budget and the way you like to travel."],
  ["How do I book?", "Pick a holiday and press “Get my quote”, fill in the short trip planner, or chat with our planners on WhatsApp. An expert confirms the details with you before you pay."],
  ["What payment options do you accept?", "UPI, credit and debit cards, and net banking. Once paid, a PDF booking receipt is sent to your email and WhatsApp. Zero-down EMI is available on selected bookings."],
  ["What is the cancellation policy?", "Free cancellation options are available up to 7 days before departure. The detailed refund steps and timelines come with your booking receipt."],
  ["Is a private cab included?", "Yes — packages come with a dedicated private vehicle (sedan, SUV or tempo traveller), with driver allowance, tolls and parking included."],
  ["Are meals included?", "Breakfast is included every day at all hotels. Lunch and dinner can be added depending on your resort and package."],
  ["Will someone help us during the trip?", "Yes. You get a dedicated trip manager on phone and WhatsApp for the whole journey."],
  ["Do you give group discounts?", "Yes — families, friends and corporate groups of more than 6 travellers get group pricing. Ask us for a group quote."],
];

export const STATS = [
  { value: "20+", label: "Years of experience" },
  { value: "15,000+", label: "Happy travellers" },
  { value: "250+", label: "Destinations" },
  { value: "4.9★", label: "Customer rating" },
];

export const VISAS = [
  { title: "Tourist visa", text: "Dubai, Schengen, UK, USA, Singapore, Vietnam and more — forms, photos and appointments handled." },
  { title: "Business visa", text: "Invitation letters, documents and fast-track processing for work trips and conferences." },
  { title: "Student & work visa", text: "Step-by-step document checks so your application goes in right the first time." },
  { title: "Documentation", text: "Travel insurance, forex, flight bookings and hotel confirmations for your file." },
];

export const fmtDate = (iso) => new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
