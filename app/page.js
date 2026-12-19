import Landing from "../components/Landing";
import { faqs } from "../lib/content";
import { SITE_URL, SITE_NAME, DESCRIPTION } from "../lib/site";

// Structured data so search engines can show the FAQs and understand the business.
const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE_NAME,
    legalName: "Sunblock Property Group Pty Ltd",
    url: SITE_URL,
    description: DESCRIPTION,
    areaServed: { "@type": "Country", name: "Australia" },
    image: `${SITE_URL}/media/vsl-poster.jpg`,
  },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Landing />
    </>
  );
}
