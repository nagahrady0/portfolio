import createMiddleware from 'next-intl/middleware';

const intlMiddleware = createMiddleware({
  locales: ['en', 'ar'],
  defaultLocale: 'en',
  alternateLinks: false
});

export default function proxy(request) {
  return intlMiddleware(request);
}

export const config = {
  matcher: ['/((?!api|_next|sitemap\\.xml|robots\\.txt|.*\\..*).*)']
};