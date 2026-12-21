export default function JsonLd() {
  const siteUrl = "https://nagahrady.site"
  const data = {
    "@context": "https://schema.org",
    "@type": "Engineer",
    name: "نجاح راضي علي",
    alternateName: "بشمهندس نجاح راضي",
    url: siteUrl,
    image: `${siteUrl}/logo.png`,
    jobTitle: "Full Stack Developer Freelancer",
    sameAs:[
      "https://www.facebook.com/nagah.rady.10",
      "https://github.com/nagahrady0",
       "https://www.behance.net/nagahrady"
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "قرية منية طوخ مركز السنطة محافظة الغربية" ,
      addressLocality: "السنطة",
      addressRegion: "الغربية",
      addressCountry: "EG",
    },

    email: "nagahrady6@gmail.com", 
    telephone: "+20 1027149300",  
    description: "أنا مطور تطبيقات ويب كامل الشريحة ذو خبرة في تطوير الويب باستخدام لغات مثل Next.js, Node.js, express.js, graphqlو Sequelize. أساعد العملاء على تطوير وتحسين مواقع الويب الخاصة بهم.",
 
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}