// Gallery page is a client component, so its metadata lives here.
// Without this, /gallery inherited the homepage title and description and had no canonical.
export const metadata = {
  title: { absolute: "Jaipur Photo Gallery | Raah Experiences" },
  description: "Photos from our Jaipur walking tours: sunrise in the old city, Amber Fort, the Blue Hour, local food and the craftspeople of Jaipur.",
  alternates: {
    canonical: "https://www.raahexperiences.in/gallery",
  },  openGraph: {
    title: "Jaipur Photo Gallery | Raah Experiences",
    description: "Photos from our Jaipur walking tours: sunrise in the old city, Amber Fort, the Blue Hour, local food and the craftspeople of Jaipur.",
    url: "https://www.raahexperiences.in/gallery",
    siteName: "Raah Experiences",
    type: "website",
    images: ["https://www.raahexperiences.in/images/6591dcb7cdb1baca2de7cbf18d11b820.jpg"],
  },
};

export default function GalleryLayout({ children }) {
  return children;
}
