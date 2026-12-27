import { company, SITE_URL } from "@/content/site-content";

export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: company.name,
    description: company.tagline,
    url: SITE_URL,
    telephone: company.contact.phoneDisplay,
    email: company.contact.email,
    taxID: company.contact.gstin,
    address: {
      "@type": "PostalAddress",
      streetAddress: "B/304, Namrata Complex, Honey Park Road, Adajan",
      addressLocality: company.address.city,
      addressRegion: company.address.state,
      postalCode: company.address.postalCode,
      addressCountry: "IN",
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
