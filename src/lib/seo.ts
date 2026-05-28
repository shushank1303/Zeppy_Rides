export const siteConfig = {
  name: "Zeppy Rides",
  url: "https://zeppyrides.com",
  description:
    "Zeppy Rides is a women-led bike taxi platform launching soon in India — safe, affordable rides with verified female captains, built for women by women.",
  email: "shushankrajofficial13@gmail.com",
};

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    email: siteConfig.email,
    slogan: "Safe rides for women, by women",
  };
}
