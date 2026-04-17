import { useEffect } from 'react';

const SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      "@id": "https://roypropertycare.com/#business",
      "name": "Roy Property Care",
      "alternateName": "RPC",
      "description": "Professional handyman and property repair services in Far Rockaway, NY. Specializing in general repairs, plumbing, electrical, painting, and furniture assembly.",
      "url": "https://roypropertycare.com",
      "telephone": "+15188883007",
      "email": "office@roypropertycare.com",
      "priceRange": "$$",
      "image": "https://roypropertycare.com/og-image.jpg",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "5145 Almeda Ave, Apt 6F",
        "addressLocality": "Far Rockaway",
        "addressRegion": "NY",
        "postalCode": "11691",
        "addressCountry": "US"
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 40.6026,
        "longitude": -73.7559
      },
      "openingHoursSpecification": [
        { "@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"], "opens": "08:00", "closes": "18:00" },
        { "@type": "OpeningHoursSpecification", "dayOfWeek": "Saturday", "opens": "08:00", "closes": "18:00" }
      ],
      "areaServed": [
        { "@type": "City", "name": "Far Rockaway", "sameAs": "https://en.wikipedia.org/wiki/Far_Rockaway,_Queens" },
        { "@type": "City", "name": "Queens" },
        { "@type": "City", "name": "Brooklyn" },
        { "@type": "State", "name": "New York" }
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Handyman Services",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "General Repairs", "description": "Doors, windows, locks, fixtures and general home maintenance." } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Plumbing", "description": "Leak repairs, faucet installation, fixture replacement, and pipe maintenance." } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Electrical", "description": "Light fixtures, outlet and switch repairs, ceiling fan installation." } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Painting & Drywall", "description": "Interior painting, wall repairs, ceiling repairs, and drywall patching." } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Assembly & Installation", "description": "Furniture assembly, TV mounting, shelf and cabinet installation." } }
        ]
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "5.0",
        "reviewCount": "6",
        "bestRating": "5",
        "worstRating": "1"
      },
      "sameAs": []
    },
    {
      "@type": "FAQPage",
      "@id": "https://roypropertycare.com/#faq",
      "mainEntity": [
        { "@type": "Question", "name": "What areas do you serve?", "acceptedAnswer": { "@type": "Answer", "text": "We are based in Far Rockaway, NY (11691) and serve Queens, Brooklyn, Nassau County, Long Island, and 19 states nationwide." } },
        { "@type": "Question", "name": "Do you offer free estimates?", "acceptedAnswer": { "@type": "Answer", "text": "Yes! We provide free estimates for all services. Fill out our contact form or call (518) 888-3007." } },
        { "@type": "Question", "name": "Are your technicians licensed and insured?", "acceptedAnswer": { "@type": "Answer", "text": "All RPC technicians are experienced, background-checked professionals and we carry full liability insurance." } },
        { "@type": "Question", "name": "How quickly can you respond?", "acceptedAnswer": { "@type": "Answer", "text": "Our average response time is same-day or next morning for local requests. For urgent repairs call us directly." } }
      ]
    }
  ]
};

export default function LocalBusinessSchema() {
  useEffect(() => {
    const existing = document.getElementById('rpc-schema');
    if (existing) existing.remove();
    const script = document.createElement('script');
    script.id = 'rpc-schema';
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(SCHEMA);
    document.head.appendChild(script);
    return () => { const el = document.getElementById('rpc-schema'); if (el) el.remove(); };
  }, []);
  return null;
}