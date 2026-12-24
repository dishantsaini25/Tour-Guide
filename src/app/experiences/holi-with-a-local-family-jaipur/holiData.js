// All content for the Holi page lives here, so it can be updated without touching the design.
// Sections whose data is empty (null or []) are hidden automatically.
// Source: details shared by Sir on 17 Dec 2026.

export const HOLI = {
  slug: "holi-with-a-local-family-jaipur",
  name: "Festival of Colours: Holi 2027",
  title: "Holi with a Local Family in Jaipur",
  bookingName: "Festival of Colours: Holi 2027 (22 March)",
  date: "2027-03-22",
  dateLabel: "Monday, 22 March 2027",
  eveLabel: "Holika Dahan: Sunday, 21 March 2027",
  venueName: "Sri Sri Villa, Raah's farmhouse",
  waText: 'Hello! I\'d like to book "Festival of Colours: Holi 2027" on Monday, 22 March 2027 with Raah India Experiences.',

  intro:
    "Skip the crowded streets and celebrate Holi the way Jaipur families do. Join Raah at Sri Sri Villa, our farmhouse, for organic colours, music, dancing and traditional drinks with a local family, followed by an evening reunion over dinner.",

  facts: [
    { label: "Date", value: "Monday, 22 March 2027" },
    { label: "Colours", value: "11:00 AM – 2:00 PM" },
    { label: "Evening", value: "Reunion with dinner" },
    { label: "Venue", value: "Sri Sri Villa, Raah's farmhouse" },
  ],

  // Price depends on how many guests are in your group.
  pricing: [
    { guests: "1 guest", price: "₹3,500", unit: "per person", colour: "pink" },
    { guests: "2 guests", price: "₹5,000", unit: "for two", colour: "yellow" },
    { guests: "3 to 4 guests", price: "₹2,000", unit: "per person", colour: "green" },
    { guests: "5 or more guests", price: "₹1,500", unit: "per person", colour: "blue" },
  ],
  lowPriceINR: 1500,
  highPriceINR: 3500,
  pricingNotes: ["Small group or private", "No maximum group size", "Alcoholic beverages are extra", "Transport is not included"],

  timeline: [
    { title: "A traditional welcome", text: "Arrive at Sri Sri Villa to a traditional Rajasthani welcome with a turban and garlands." },
    { title: "Meet the family", text: "The celebration begins with an introduction to the family and the story and meaning of Holi." },
    { title: "Colours, music and dance", text: "From 11 AM to 2 PM: organic colours, snacks, traditional drinks, music and dancing with the family." },
    { title: "Evening reunion and dinner", text: "Freshen up and shower, then come together again in the evening for dinner with the family." },
  ],

  included: [
    "Traditional welcome with turban and garlands",
    "Organic Holi colours",
    "Snacks and traditional drinks",
    "Music and dance",
    "Venue access at Sri Sri Villa",
    "Holi celebration and time with the family",
    "Evening dinner",
  ],
  notIncluded: ["Alcoholic beverages", "Transport to and from the venue"],

  goodToKnow: [
    "Wear old, comfortable clothes you are happy to lose. White looks best in photos.",
    "Oil your skin and hair the night before so the colours wash off easily.",
    "Bring a change of clothes. You can freshen up and shower at the venue before dinner.",
    "Monuments and most markets are closed on Holi, so this is the best way to spend the day.",
  ],

  aroundHoli: [
    { slug: "jaipur-at-dawn", name: "Jaipur at Dawn", when: "The day before Holi", text: "The old city's flower market and quiet lanes before the city wakes." },
    { slug: "living-walled-city", name: "Living the Walled City", when: "The day before Holi", text: "Neighbourhoods, bazaars and havelis, with Holi colours on sale in Tripolia Bazaar." },
    { slug: "beyond-the-pink", name: "Beyond the Pink", when: "The day after Holi", text: "An evening food walk through the old city, with festive sweets and snacks." },
  ],

  // Photos from Raah's past Holi celebrations at Sri Sri Villa.
  photos: [
    { src: "/images/experiences/holi/raah-holi-guests-dancing-farmhouse-jaipur.webp", alt: "Raah guests dancing in Holi colours at Sri Sri Villa, Jaipur" },
    { src: "/images/experiences/holi/raah-holi-guest-with-host-family-jaipur.webp", alt: "A Raah guest covered in Holi colours with a member of the host family" },
    { src: "/images/experiences/holi/raah-holi-dance-with-family-jaipur.webp", alt: "Guests and the host family dancing together on Holi" },
    { src: "/images/experiences/holi/raah-holi-guests-and-family-group-jaipur.webp", alt: "Raah guests and the host family together after playing Holi" },
    { src: "/images/experiences/holi/raah-holi-host-family-women-jaipur.webp", alt: "Women of the host family in Holi colours at the celebration" },
    { src: "/images/experiences/holi/raah-holi-colours-dance-jaipur.webp", alt: "Dancing with colours at Raah's Holi celebration in Jaipur" },
  ],

  faqs: [
    { q: "When is Holi in 2027?", a: "Holika Dahan, the bonfire night, is on Sunday, 21 March 2027, and the day of colours (Dhulandi) is on Monday, 22 March 2027. This celebration takes place on the day of colours." },
    { q: "How much does the Holi celebration cost?", a: "The price depends on your group size: ₹3,500 for one guest, ₹5,000 for two guests, ₹2,000 per person for 3 to 4 guests, and ₹1,500 per person for 5 or more guests. Alcoholic beverages are extra." },
    { q: "Where does the celebration take place?", a: "At Sri Sri Villa, Raah's farmhouse in Jaipur. Transport is not included, and we share the exact location when you book." },
    { q: "What time does it start?", a: "The colours start at 11:00 AM with snacks, dancing and drinks, and continue until 2:00 PM. After that you can freshen up and shower, and the family comes together again in the evening for dinner." },
    { q: "Are the colours safe?", a: "We use organic colours. If you have sensitive skin, oil your skin the night before and let us know in advance." },
    { q: "Can I book a private celebration?", a: "Yes. The celebration is available as a small group or a private experience, and there is no maximum group size." },
    { q: "What should I wear?", a: "Old, comfortable clothes that cover your arms and legs, ideally in white or light colours. Bring a change of clothes for the evening." },
  ],
};
