import { Helmet } from "react-helmet-async";
import { site } from "@/data/site";

interface SeoProps {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: "website" | "article";
}

export function Seo({ title, description, path, image = "/assets/brand/fdppug-banner.jpg", type = "website" }: SeoProps) {
  const canonical = `${site.url}${path === "/" ? "/" : path}`;
  const imageUrl = image.startsWith("http") ? image : `${site.url}${image}`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={imageUrl} />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
    </Helmet>
  );
}

export function OrganisationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    alternateName: site.shortName,
    url: site.url,
    logo: `${site.url}/assets/logo/fdppug-logo.png`,
    description: site.description,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: "7th Floor Rumee Towers, Plot 19 Lumumba Avenue",
      addressLocality: "Kampala",
      addressCountry: "UG",
    },
    areaServed: "Uganda",
  };
  return <script type="application/ld+json">{JSON.stringify(data)}</script>;
}
