export default function JsonLd({ locale }) {
  const isAr = locale === "ar";
  const siteUrl = "https://nagahrady.site";

  const data = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: isAr ? "نجاح راضي علي" : "Nagah Rady",
    alternateName: ["نجاح راضي", "Nagah Rady"],
    url: siteUrl,
    image: `${siteUrl}/logo.png`,
    jobTitle: "Full Stack Developer",
    description: isAr
      ? "مطور ويب Full Stack، أعمل بـ Next.js و Node.js و Express و GraphQL و Sequelize، وأساعد العملاء في بناء وتحسين مواقعهم."
      : "Full Stack Developer working with Next.js, Node.js, Express, GraphQL and Sequelize, helping clients build and improve their websites.",
    knowsAbout: ["Next.js", "Node.js", "Express.js", "GraphQL", "Sequelize"],
    sameAs: [
      "https://www.facebook.com/nagah.rady.10",
      "https://github.com/nagahrady0",
      "https://www.behance.net/nagahrady",
    ],
    address: {
      "@type": "PostalAddress",
      addressLocality: isAr ? "السنطة" : "El Santa",
      addressRegion: isAr ? "الغربية" : "Gharbia",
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