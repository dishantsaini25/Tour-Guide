// Spanish content for the Holi page (/experiences/holi-en-jaipur).
// Same facts, prices and photos as holiData.js; only the language changes.
import { HOLI } from "./holiData";

export const HOLI_ES = {
  ...HOLI,
  slug: "holi-en-jaipur",
  name: "Festival de los Colores: Holi 2027",
  title: "Holi en Jaipur con una familia local",
  // Kept in English so the booking form selects the right experience.
  bookingName: HOLI.bookingName,
  dateLabel: "Lunes, 22 de marzo de 2027",
  eveLabel: "Holika Dahan: domingo, 21 de marzo de 2027",
  venueName: "Sri Sri Villa, la casa de campo de Raah",
  waText: '¡Hola! Me gustaría reservar "Festival de los Colores: Holi 2027" el lunes 22 de marzo de 2027 con Raah India Experiences.',

  intro:
    "Olvídate de las calles abarrotadas y celebra Holi como lo hacen las familias de Jaipur. Ven con Raah a Sri Sri Villa, nuestra casa de campo, para disfrutar de colores orgánicos, música, baile y bebidas tradicionales con una familia local, y vuelve por la tarde para una cena en familia.",

  facts: [
    { label: "Fecha", value: "Lunes, 22 de marzo de 2027" },
    { label: "Colores", value: "De 11:00 a 14:00" },
    { label: "Tarde", value: "Reencuentro con cena" },
    { label: "Lugar", value: "Sri Sri Villa, la casa de campo de Raah" },
  ],

  pricing: [
    { guests: "1 persona", price: "₹3.500", unit: "por persona", colour: "pink" },
    { guests: "2 personas", price: "₹5.000", unit: "para dos", colour: "yellow" },
    { guests: "De 3 a 4 personas", price: "₹2.000", unit: "por persona", colour: "green" },
    { guests: "5 personas o más", price: "₹1.500", unit: "por persona", colour: "blue" },
  ],
  pricingNotes: ["Grupo pequeño o privado", "Sin límite de personas", "Las bebidas alcohólicas no están incluidas", "El transporte no está incluido"],

  timeline: [
    { title: "Una bienvenida tradicional", text: "Llegas a Sri Sri Villa y te recibimos al estilo de Rajastán, con turbante y guirnaldas." },
    { title: "Conoce a la familia", text: "La celebración empieza con la presentación de la familia y la historia y el significado de Holi." },
    { title: "Colores, música y baile", text: "De 11:00 a 14:00: colores orgánicos, aperitivos, bebidas tradicionales, música y baile con la familia." },
    { title: "Reencuentro y cena", text: "Te refrescas y te duchas, y por la tarde volvemos a reunirnos para cenar con la familia." },
  ],

  included: [
    "Bienvenida tradicional con turbante y guirnaldas",
    "Colores orgánicos para Holi",
    "Aperitivos y bebidas tradicionales",
    "Música y baile",
    "Acceso a Sri Sri Villa",
    "Celebración de Holi y tiempo con la familia",
    "Cena por la tarde",
  ],
  notIncluded: ["Bebidas alcohólicas", "Transporte de ida y vuelta"],

  goodToKnow: [
    "Ponte ropa vieja y cómoda que no te importe perder. El blanco queda mejor en las fotos.",
    "Ponte aceite en la piel y el pelo la noche antes, así los colores se quitan más fácilmente.",
    "Trae ropa de cambio. Puedes refrescarte y ducharte en la casa antes de la cena.",
    "El día de Holi los monumentos y la mayoría de los mercados cierran, así que esta es la mejor forma de pasar el día.",
  ],

  aroundHoli: [
    { slug: "jaipur-at-dawn", name: "Jaipur at Dawn", when: "El día antes de Holi", text: "El mercado de flores de la ciudad vieja y sus callejuelas tranquilas antes de que despierte la ciudad." },
    { slug: "living-walled-city", name: "Living the Walled City", when: "El día antes de Holi", text: "Barrios, bazares y havelis, con los colores de Holi a la venta en el bazar de Tripolia." },
    { slug: "beyond-the-pink", name: "Beyond the Pink", when: "El día después de Holi", text: "Un paseo gastronómico al atardecer por la ciudad vieja, con dulces y aperitivos de fiesta." },
  ],

  photos: [
    { src: "/images/experiences/holi/raah-holi-guests-dancing-farmhouse-jaipur.webp", alt: "Viajeros de Raah bailando cubiertos de colores de Holi en Sri Sri Villa, Jaipur" },
    { src: "/images/experiences/holi/raah-holi-guest-with-host-family-jaipur.webp", alt: "Una viajera de Raah con los colores de Holi junto a un miembro de la familia anfitriona" },
    { src: "/images/experiences/holi/raah-holi-dance-with-family-jaipur.webp", alt: "Viajeros y la familia anfitriona bailando juntos en Holi" },
    { src: "/images/experiences/holi/raah-holi-guests-and-family-group-jaipur.webp", alt: "Viajeros de Raah y la familia anfitriona juntos después de jugar a Holi" },
    { src: "/images/experiences/holi/raah-holi-host-family-women-jaipur.webp", alt: "Mujeres de la familia anfitriona con los colores de Holi en la celebración" },
    { src: "/images/experiences/holi/raah-holi-colours-dance-jaipur.webp", alt: "Baile con colores en la celebración de Holi de Raah en Jaipur" },
  ],

  faqs: [
    { q: "¿Cuándo es Holi en 2027?", a: "Holika Dahan, la noche de la hoguera, es el domingo 21 de marzo de 2027, y el día de los colores (Dhulandi) es el lunes 22 de marzo de 2027. Esta celebración es el día de los colores." },
    { q: "¿Cuánto cuesta la celebración de Holi?", a: "El precio depende del tamaño del grupo: ₹3.500 para una persona, ₹5.000 para dos personas, ₹2.000 por persona para grupos de 3 a 4 y ₹1.500 por persona para grupos de 5 o más. Las bebidas alcohólicas no están incluidas." },
    { q: "¿Dónde se celebra?", a: "En Sri Sri Villa, la casa de campo de Raah en Jaipur. El transporte no está incluido, y te enviamos la ubicación exacta al reservar." },
    { q: "¿A qué hora empieza?", a: "Los colores empiezan a las 11:00 con aperitivos, baile y bebidas, y duran hasta las 14:00. Después puedes refrescarte y ducharte, y por la tarde la familia se vuelve a reunir para cenar." },
    { q: "¿Los colores son seguros?", a: "Usamos colores orgánicos. Si tienes la piel sensible, ponte aceite la noche antes y avísanos con antelación." },
    { q: "¿Puedo reservar una celebración privada?", a: "Sí. La celebración se puede hacer en grupo pequeño o como experiencia privada, y no hay límite de personas." },
    { q: "¿Qué ropa debo llevar?", a: "Ropa vieja y cómoda que te cubra los brazos y las piernas, mejor en blanco o en colores claros. Trae ropa de cambio para la tarde." },
    { q: "¿La celebración es en español?", a: "Sí. Todas las experiencias de Raah se pueden hacer en español sin coste adicional." },
  ],
};
