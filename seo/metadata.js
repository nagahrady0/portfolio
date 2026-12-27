export function getMetadata(locale) {
  const isAr = locale === 'ar';
  const baseUrl = "https://nagahrady.site";

  const title = isAr
    ? "نجاح راضي | مطور Full Stack"
    : "Nagah Rady | Full Stack Developer";

  const description = isAr
    ? "مطور Full Stack أبني مواقع سريعة وسهلة الاستخدام باستخدام Next.js و Node.js."
    : "Full Stack Developer building fast, user-friendly websites with Next.js and Node.js.";

  return {
    metadataBase: new URL(baseUrl),
    title,
    description,
    alternates: {
      canonical: `${baseUrl}/${locale}`,
      languages: {
        en: `${baseUrl}/en`,
        ar: `${baseUrl}/ar`,
        'x-default': `${baseUrl}/en`,
      },
    },

    openGraph: {
      title,
      description,
      url: `${baseUrl}/${locale}`,
      siteName: "Nagah Rady Portfolio",
      locale: isAr ? "ar_EG" : "en_US",
      images: [
        { url: "/og-image.png", width: 1200, height: 630, alt: "Nagah Rady Portfolio" },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.png"],
    },
    verification: {
      google: "rAiM1JbVGGrZ5JkQnP6WYDyU-K15AY2mq2ltV2JWBnc", // التوكن الجديد
    },
  };
}