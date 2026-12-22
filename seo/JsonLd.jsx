export default function JsonLd() {
  const siteUrl = "https://nagahrady.site";

  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: "نجاح راضي علي",
    alternateName: ["بشمهندس نجاح راضي", "Nagah Rady"],
    url: siteUrl,
    image: `${siteUrl}/logo.png`,
    jobTitle: "Full Stack Developer (Freelancer)",
    description:
      "مطور ويب Full Stack، أعمل بـ Next.js و Node.js و Express و GraphQL و Sequelize، وأساعد العملاء في بناء وتحسين مواقعهم.",
    knowsAbout: ["Next.js", "Node.js", "Express.js", "GraphQL", "Sequelize"],
    sameAs: [
      "https://www.facebook.com/nagah.rady.10",
      "https://github.com/nagahrady0",
      "https://www.behance.net/nagahrady",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: "السنطة",
      addressRegion: "الغربية",
      addressCountry: "EG",
    },
    email: "nagahrady6@gmail.com",
    telephone: "+201027149300",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}