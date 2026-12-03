import { RESTAURANT } from "@/content/site";
import type { Menu as MenuData } from "@/content/menuTypes";
import menuData from "@/content/menu.json";

import { Hero } from "@/components/Hero";
import { Philosophy } from "@/components/Philosophy";
import { SignatureDishes } from "@/components/SignatureDishes";
import { Menu } from "@/components/Menu";
import { Gallery } from "@/components/Gallery";
import { PrivateDining } from "@/components/PrivateDining";
import { Accolades } from "@/components/Accolades";
import { Location } from "@/components/Location";
import { ReserveCta } from "@/components/ReserveCta";

const menu = menuData as MenuData;

const restaurantSchema = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: RESTAURANT.name,
  alternateName: RESTAURANT.nameZh,
  image: [
    `${RESTAURANT.website}/hero-poster.jpg`,
    `${RESTAURANT.website}/hero.mp4`,
  ],
  url: RESTAURANT.website,
  telephone: RESTAURANT.phone,
  email: RESTAURANT.email,
  servesCuisine: ["Cantonese", "Chinese", "Dim Sum", "Sichuan"],
  priceRange: "$$$$",
  acceptsReservations: true,
  currenciesAccepted: "USD",
  address: {
    "@type": "PostalAddress",
    streetAddress: RESTAURANT.address.street,
    addressLocality: RESTAURANT.address.city,
    addressRegion: RESTAURANT.address.region,
    postalCode: RESTAURANT.address.postalCode,
    addressCountry: RESTAURANT.address.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: RESTAURANT.geo.lat,
    longitude: RESTAURANT.geo.lng,
  },
  openingHoursSpecification: RESTAURANT.hours
    .filter((h) => !h.closed)
    .map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.day,
      opens: "17:30",
      closes: "22:00",
    })),
  hasMenu: `${RESTAURANT.website}#menu`,
  sameAs: [
    RESTAURANT.social.instagram,
    RESTAURANT.social.facebook,
    RESTAURANT.social.xiaohongshu,
  ],
  areaServed: { "@type": "City", name: RESTAURANT.address.city },
};

export default function Home() {
  return (
    <>
      {/* SEO: LocalBusiness / Restaurant structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantSchema) }}
      />

      <Hero />

      {/* editorial rhythm + massive negative space */}
      <Philosophy />
      <SignatureDishes />
      <Menu categories={menu.categories} />
      <Gallery />
      <PrivateDining />
      <Accolades />
      <Location />
      <ReserveCta />
    </>
  );
}
