export const SITE = {
  name: "SHRII RAM ENTERPRISESZ",
  shortName: "Shrii Ram Enterprisesz",
  owner: "Rahul Chouhan",
  tagline: "Quality You Can Trust",
  years: 12,
  sites: 180,
  phone: "+91 99935 18555",
  phoneRaw: "+919993518555",
  altPhone: "+91 87179 62876",
  altPhoneRaw: "+918717962876",
  whatsappNumber: "919993518555",
  catalogueUrl: "https://wa.me/c/919993518555",
  mapsUrl: "https://maps.app.goo.gl/BrfQhUDymVKpi9Pf9?g_st=aw",
  mapsEmbed:
    "https://www.google.com/maps?q=Orawala+Complex,+A.B.+Road,+Rau,+Indore,+Madhya+Pradesh+453331&output=embed",
  addressLine: "17, Orawala Complex, A.B. Road",
  city: "Rau, Indore",
  region: "Madhya Pradesh",
  postalCode: "453331",
  fullAddress: "17, Orawala Complex, A.B. Road, Rau, Indore, Madhya Pradesh 453331",
} as const;

export function waLink(message: string) {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const WA = {
  general: waLink("Hello Shrii Ram Enterprisesz, I would like to know more about your construction materials."),
  price: waLink("Hello Shrii Ram Enterprisesz, please share the latest price list and quotation for my project."),
  visit: waLink("Hello Shrii Ram Enterprisesz, I would like to schedule a visit to your display yard."),
  product: (name: string) =>
    waLink(`Hello Shrii Ram Enterprisesz, I am interested in ${name}. Please share the latest price and available details.`),
};

export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: SITE.name,
  slogan: SITE.tagline,
  founder: SITE.owner,
  telephone: [SITE.phoneRaw, SITE.altPhoneRaw],
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.addressLine,
    addressLocality: "Rau, Indore",
    addressRegion: SITE.region,
    postalCode: SITE.postalCode,
    addressCountry: "IN",
  },
  hasMap: SITE.mapsUrl,
  areaServed: "Indore, Madhya Pradesh",
};
