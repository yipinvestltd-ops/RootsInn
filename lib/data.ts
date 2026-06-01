export const rooms = [
  {
    id: "two-bedroom-apartment",
    name: "Two-Bedroom Apartment",
    price: 55,
    tagline: "Space for the whole family.",
    description:
      "Our two-bedroom apartment is the right choice for families, groups, or anyone who needs real space to settle in. Two separate bedrooms, a full kitchen, a comfortable living area, and enough room to feel at home rather than crammed in. Well-suited for stays of a week or longer.",
    longStayNote: "Staying a week or more? Ask us about our extended stay rate.",
    images: [
      "/images/rooms/two-bedroom/livingroom.png",
      "/images/rooms/two-bedroom/bedroom.png",
      "/images/rooms/two-bedroom/bathroom.png",
    ],
    amenities: [
      "Two separate bedrooms",
      "Full kitchen with cooker, fridge & utensils",
      "Private living and dining area",
      "Complimentary breakfast included",
      "Free high-speed WiFi",
      "Daily housekeeping",
      "Secure parking available",
      "Air conditioning",
      "Flat-screen TV",
      "En-suite bathrooms",
    ],
    badge: "Best for Families",
    family: true,
  },
  {
    id: "one-bedroom-apartment",
    name: "One-Bedroom Apartment",
    price: 40,
    tagline: "Your own space in Kigali.",
    description:
      "A fully furnished one-bedroom apartment with a kitchen, living area, and everything you need to work, rest, or settle in for an extended trip. Popular with business travelers, visiting professionals, and anyone who prefers the independence of an apartment over a standard hotel room.",
    longStayNote: null,
    images: [
      "/images/rooms/one-bedroom/bedroom.png",
      "/images/rooms/one-bedroom/livingroom.png",
      "/images/rooms/one-bedroom/bathroom.png",
    ],
    amenities: [
      "Private bedroom with queen bed",
      "Fully equipped kitchen",
      "Separate living area",
      "Complimentary breakfast included",
      "Free high-speed WiFi",
      "Daily housekeeping",
      "Secure parking available",
      "Air conditioning",
      "Flat-screen TV",
      "En-suite bathroom with shower",
    ],
    badge: "Most Popular",
    family: false,
  },
  {
    id: "double-twin-bedroom",
    name: "Double Twin Bedroom",
    price: 35,
    tagline: "Two beds. One comfortable stay.",
    description:
      "Our double twin room has two single beds — a practical and comfortable option for colleagues traveling together, friends sharing, or guests who simply prefer a twin setup. Clean, well-furnished, and quiet. Everything you need for a good night's sleep in Kigali.",
    longStayNote: null,
    images: [
      "/images/rooms/double-twin/bedroom.png",
      "/images/rooms/double-twin/bathroom.png",
    ],
    amenities: [
      "Two single beds",
      "En-suite bathroom with shower",
      "Complimentary breakfast included",
      "Free high-speed WiFi",
      "Air conditioning",
      "Flat-screen TV",
      "Work desk and chair",
      "Daily housekeeping",
      "Wardrobe and storage",
    ],
    badge: null,
    family: false,
  },
  {
    id: "double-deluxe-bedroom",
    name: "Double Deluxe Bedroom",
    price: 30,
    tagline: "Clean, comfortable, and ready for you.",
    description:
      "Our double deluxe room is well-designed for solo travelers and couples looking for a reliable, comfortable base in Kigali. A proper double bed, a clean en-suite bathroom, good WiFi, and breakfast in the morning. Straightforward and exactly what a good room should be.",
    longStayNote: null,
    images: [
      "/images/rooms/double-deluxe/bedroom.png",
      "/images/rooms/double-deluxe/bathroom.png",
    ],
    amenities: [
      "Double bed with quality linen",
      "En-suite bathroom with shower",
      "Complimentary breakfast included",
      "Free high-speed WiFi",
      "Air conditioning",
      "Flat-screen TV",
      "Work desk and chair",
      "Daily housekeeping",
      "Wardrobe and storage",
    ],
    badge: "Great Value",
    family: false,
  },
];

export const services = [
  {
    id: "accommodation",
    name: "Comfortable rooms and apartments, properly done.",
    description:
      "We offer four types of accommodation — from double rooms for short stays to fully furnished two-bedroom apartments for families and long-term guests. Every space is kept clean, well-maintained, and stocked with the essentials. Housekeeping is included in all stays.",
    image: "/images/hero/hero-4.png",
    icon: "🏠",
  },
  {
    id: "breakfast",
    name: "A proper breakfast, every morning.",
    description:
      "Your day starts better when breakfast is already handled. We serve a full complimentary breakfast each morning — hot and cold options, fresh fruit, juice, tea, and coffee. Included in your rate. No vouchers, no upgrades, no extras.",
    image: "/images/dining/breakfast-1.jpg",
    icon: "🍳",
  },
  {
    id: "wifi",
    name: "WiFi that actually works.",
    description:
      "We know WiFi matters — for work calls, for staying in touch, for streaming after a long day. Our connection is fast, stable, and available throughout the property. Password provided at check-in.",
    image: "/images/hero/hero-2.png",
    icon: "📶",
  },
  {
    id: "parking",
    name: "On-site parking with peace of mind.",
    description:
      "If you're arriving with a vehicle, we have secure on-site parking available to guests. No extra charge, no need to find street parking in an unfamiliar city. Your car is looked after while you focus on your stay.",
    image: "/images/hero/hero-1.png",
    icon: "🚗",
  },
  {
    id: "housekeeping",
    name: "A clean room, every day.",
    description:
      "Our housekeeping team keeps your room in order throughout your stay. Daily service is standard — beds made, bathroom clean, fresh towels ready. For long-stay guests in apartments, we adapt the schedule to work around you.",
    image: "/images/rooms/one-bedroom/bedroom.png",
    icon: "✨",
  },
  {
    id: "airport-transfer",
    name: "We'll pick you up from the airport.",
    description:
      "Arriving in a new city is easier when someone is waiting for you. Let us know your flight details and we'll arrange a pickup from Kigali International Airport directly to Roots Inn. Contact us in advance to confirm availability and pricing.",
    image: "/images/kigali/night-panorama.jpg",
    icon: "✈️",
  },
  {
    id: "support",
    name: "Someone is always available.",
    description:
      "Day or night, if you need something, a member of our team is reachable. Whether it's an early check-in request, a late-night question, or help arranging something for your day — we're here. You don't need to figure things out alone.",
    image: "/images/dining/top-view-dining.png",
    icon: "🕐",
  },
];

export const attractions = [
  {
    id: "volcanoes",
    name: "Volcanoes National Park",
    label: "Mountain Gorillas",
    description: "Home to Rwanda's mountain gorillas — a two-hour drive from Kigali",
    image: "/images/attractions/volcanoes-gorillas.jpg",
    category: "Nature",
  },
  {
    id: "akagera",
    name: "Akagera National Park",
    label: "Big Five Safari",
    description: "Big-five safari in East Africa's finest park",
    image: "/images/attractions/akagera-safari.webp",
    category: "Nature",
  },
  {
    id: "nyungwe",
    name: "Nyungwe Forest",
    label: "Canopy Walk",
    description: "Ancient rainforest, canopy walks, and chimpanzee tracking",
    image: "/images/attractions/nyungwe-forest.webp",
    category: "Nature",
  },
  {
    id: "lake-kivu",
    name: "Lake Kivu",
    label: "Scenic Lake",
    description: "A vast, peaceful lake on Rwanda's western border",
    image: "/images/attractions/lake-kivu.webp",
    category: "Nature",
  },
  {
    id: "nyandungu",
    name: "Nyandungu Eco-Park",
    label: "City Nature",
    description: "A green oasis right inside Kigali — ideal for morning walks",
    image: "/images/attractions/nyandungu-ecopark.webp",
    category: "City",
  },
  {
    id: "convention-center",
    name: "Kigali Convention Centre",
    label: "Events & Conferences",
    description: "Rwanda's world-class conference and event hub",
    image: "/images/attractions/convention-center.webp",
    category: "City",
  },
  {
    id: "city-center",
    name: "Kigali City Centre",
    label: "Urban Exploration",
    description: "Modern, clean, walkable — one of Africa's most livable capitals",
    image: "/images/attractions/city-center.jpg",
    category: "City",
  },
  {
    id: "kimironko",
    name: "Kimironko Market",
    label: "Local Culture",
    description: "Kigali's largest and most colorful local market",
    image: "/images/attractions/kimironko-market.webp",
    category: "Culture",
  },
  {
    id: "inema",
    name: "Inema Arts Centre",
    label: "Art & Culture",
    description: "Contemporary Rwandan art in a vibrant gallery space",
    image: "/images/attractions/inema-arts.webp",
    category: "Culture",
  },
  {
    id: "kigali-night",
    name: "Kigali After Dark",
    label: "City Lights",
    description: "The city at night — illuminated hills and a skyline that surprises",
    image: "/images/kigali/night-panorama.jpg",
    category: "City",
  },
];

export const testimonials = [
  {
    id: 1,
    name: "Grace M.",
    type: "Business traveler",
    location: "Nairobi, Kenya",
    stars: 5,
    quote:
      "I stayed for a week on a work assignment and honestly didn't want to leave. The room was quiet, clean, and properly comfortable — not just 'clean enough.' Breakfast every morning was a real highlight. The staff knew my name by day two.",
  },
  {
    id: 2,
    name: "Thomas B.",
    type: "Tourist",
    location: "Amsterdam, Netherlands",
    stars: 5,
    quote:
      "We used Roots Inn as our base for a gorilla trekking trip and it was exactly what we needed. Good location, helpful staff who arranged our transport, and the rooftop dinner on our last night was genuinely special.",
  },
  {
    id: 3,
    name: "Amara S.",
    type: "Extended stay",
    location: "Dar es Salaam, Tanzania",
    stars: 5,
    quote:
      "I was in Kigali for three weeks for a training program. The one-bedroom apartment gave me space to actually live — kitchen, proper living area, everything. Much better value than the alternatives I'd looked at.",
  },
  {
    id: 4,
    name: "Jean-Pierre N.",
    type: "Family stay",
    location: "Brussels, Belgium",
    stars: 5,
    quote:
      "Traveled with my wife and two kids. The two-bedroom apartment was perfect — we had room to breathe and the kids had their own space. Breakfast was included and the parking was secure. Would book again without hesitation.",
  },
  {
    id: 5,
    name: "Dr. Fatima A.",
    type: "Conference attendee",
    location: "Lagos, Nigeria",
    stars: 5,
    quote:
      "I attend conferences in Kigali regularly and Roots Inn is now my default. The WiFi is genuinely fast — I was able to work from my room without any issues. The location is convenient and the staff are consistently professional.",
  },
  {
    id: 6,
    name: "Luca R.",
    type: "Solo traveler",
    location: "Milan, Italy",
    stars: 5,
    quote:
      "Kigali surprised me and so did Roots Inn. I expected basic and got something genuinely warm. The rooftop restaurant deserves its own review — best dinner I had in Rwanda.",
  },
];

export const faqs = [
  {
    id: 1,
    question: "What's included in the room rate?",
    answer:
      "Every stay at Roots Inn includes complimentary breakfast each morning, free high-speed WiFi, and access to secure on-site parking. There are no hidden charges at check-in. What you see is what you pay.",
  },
  {
    id: 2,
    question: "Do you offer discounts for longer stays?",
    answer:
      "Yes. If you're staying seven nights or more, we offer reduced rates for long-stay guests. Contact us via WhatsApp or email with your dates and we'll put together the best rate we can for you.",
  },
  {
    id: 3,
    question: "How do I get from the airport to Roots Inn?",
    answer:
      "We're around 15–20 minutes from Kigali International Airport. We can arrange a pickup for you — just share your arrival time when you book. If you prefer to make your own way, metered taxis and ride-hailing services are available at the airport and work reliably in Kigali.",
  },
  {
    id: 4,
    question: "Is breakfast available every morning?",
    answer:
      "Yes, every morning. A full complimentary breakfast is served daily for all guests. It's included in your room rate — no vouchers, no upgrades, just breakfast.",
  },
  {
    id: 5,
    question: "Can I check in early or check out late?",
    answer:
      "We do our best to accommodate early arrivals and late checkouts based on availability. Contact us before your travel date and we'll let you know what we can arrange. There's no guarantee, but we'll always try.",
  },
  {
    id: 6,
    question: "Is parking free for guests?",
    answer:
      "Yes. Secure on-site parking is available to all guests at no extra charge. If you're arriving with a vehicle, just let us know at check-in.",
  },
  {
    id: 7,
    question: "Do the apartments have a kitchen?",
    answer:
      "Yes. Both the one-bedroom and two-bedroom apartments have fully equipped kitchens with a cooker, refrigerator, and cooking utensils. They're suitable for guests who prefer to cook for themselves, though breakfast is still included every morning.",
  },
  {
    id: 8,
    question: "How do I make a booking?",
    answer:
      "The easiest way is to tap 'Book Now' on any page — it opens a WhatsApp conversation directly with our team. You can also email us at rootsinnkigali@gmail.com or call +250 780 967 647. We respond quickly and can confirm your booking the same day.",
  },
];

export const trustItems = [
  {
    icon: "breakfast",
    name: "Complimentary Breakfast",
    description: "A proper breakfast every morning — included in your rate, no extras.",
  },
  {
    icon: "wifi",
    name: "Free High-Speed WiFi",
    description: "Reliable internet throughout the property. Good for work, good for streaming.",
  },
  {
    icon: "parking",
    name: "Secure Parking",
    description: "On-site parking available for guests with vehicles. No extra charge.",
  },
  {
    icon: "support",
    name: "24/7 Support",
    description: "Someone is always available. Day or night, we're here when you need us.",
  },
];

export const galleryImages = [
  // Hero / Exterior
  { src: "/images/hero/hero-1.png", alt: "Roots Inn exterior at dusk, KG 20 Ave Kigali", category: "Property", width: 1400, height: 933 },
  { src: "/images/hero/hero-3.png", alt: "Roots Inn aerial view of garden and grounds at night", category: "Property", width: 1400, height: 1050 },
  { src: "/images/hero/hero-4.png", alt: "Roots Inn courtyard and gardens at sunset", category: "Property", width: 1400, height: 933 },
  { src: "/images/hero/hero-2.png", alt: "Roots Inn double deluxe bedroom interior", category: "Rooms" , width: 1400, height: 933 },
  // Rooms
  { src: "/images/rooms/two-bedroom/livingroom.png", alt: "Two-bedroom apartment living room with African art", category: "Rooms", width: 1400, height: 1050 },
  { src: "/images/rooms/two-bedroom/bedroom.png", alt: "Two-bedroom apartment master bedroom", category: "Rooms", width: 1400, height: 1050 },
  { src: "/images/rooms/two-bedroom/bathroom.png", alt: "Two-bedroom apartment bathroom", category: "Rooms", width: 1400, height: 1050 },
  { src: "/images/rooms/one-bedroom/bedroom.png", alt: "One-bedroom apartment bedroom with queen bed", category: "Rooms", width: 1400, height: 1050 },
  { src: "/images/rooms/one-bedroom/livingroom.png", alt: "One-bedroom apartment living and dining area", category: "Rooms", width: 1400, height: 1050 },
  { src: "/images/rooms/one-bedroom/bathroom.png", alt: "One-bedroom apartment modern bathroom", category: "Rooms", width: 1050, height: 1400 },
  { src: "/images/rooms/double-twin/bedroom.png", alt: "Double twin bedroom with two beds", category: "Rooms", width: 1400, height: 933 },
  { src: "/images/rooms/double-deluxe/bedroom.png", alt: "Double deluxe bedroom", category: "Rooms", width: 1400, height: 933 },
  // Dining
  { src: "/images/dining/top-view-dining.png", alt: "Rooftop terrace restaurant at dusk overlooking Kigali", category: "Dining", width: 1400, height: 933 },
  { src: "/images/dining/dining-area.png", alt: "Indoor dining room with warm lighting", category: "Dining", width: 1400, height: 933 },
  { src: "/images/dining/breakfast-1.jpg", alt: "Complimentary breakfast spread with fresh juice and eggs", category: "Dining", width: 1400, height: 788 },
  { src: "/images/dining/breakfast-2.jpg", alt: "Fresh breakfast with fruits and pastries", category: "Dining", width: 1400, height: 933 },
  { src: "/images/dining/meal-1.jpg", alt: "Grilled steak with fries and salad", category: "Dining", width: 1400, height: 933 },
  { src: "/images/dining/meal-2.jpg", alt: "Fresh meal at Roots Inn restaurant", category: "Dining", width: 1400, height: 933 },
  // Attractions
  { src: "/images/attractions/volcanoes-gorillas.jpg", alt: "Mountain gorillas in Volcanoes National Park, Rwanda", category: "Kigali & Beyond", width: 1400, height: 933 },
  { src: "/images/attractions/akagera-safari.webp", alt: "Giraffes and zebras at Akagera National Park", category: "Kigali & Beyond", width: 1400, height: 933 },
  { src: "/images/attractions/nyungwe-forest.webp", alt: "Canopy walkway in Nyungwe Forest National Park", category: "Kigali & Beyond", width: 1400, height: 933 },
  { src: "/images/attractions/lake-kivu.webp", alt: "Lake Kivu from the hillside", category: "Kigali & Beyond", width: 1400, height: 1050 },
  { src: "/images/attractions/nyandungu-ecopark.webp", alt: "Sunset reflection at Nyandungu Eco-Park, Kigali", category: "Kigali & Beyond", width: 1400, height: 933 },
  { src: "/images/attractions/convention-center.webp", alt: "Kigali Convention Centre aerial view", category: "Kigali & Beyond", width: 1400, height: 933 },
  { src: "/images/attractions/city-center.jpg", alt: "Kigali city center with green boulevards", category: "Kigali & Beyond", width: 1400, height: 933 },
  { src: "/images/attractions/kimironko-market.webp", alt: "Colorful crafts at Kimironko Market, Kigali", category: "Kigali & Beyond", width: 1400, height: 933 },
  { src: "/images/attractions/inema-arts.webp", alt: "Contemporary African art sculpture at Inema Arts Centre", category: "Kigali & Beyond", width: 1400, height: 933 },
  { src: "/images/kigali/night-panorama.jpg", alt: "Kigali skyline at night", category: "Kigali & Beyond", width: 1400, height: 933 },
];
