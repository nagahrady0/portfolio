import { setRequestLocale } from "next-intl/server";
import CustomCursor from "@/components/ui/cursor/CustomCursor";
import SiteHeader from "@/components/layouts/navbar/SiteHeader";
import SettingsPanel from "@/components/layouts/SettingsPanel/SettingsPanel";
import Footer from "@/components/layouts/footer/footer";

import Hero from "@/components/sections/hero/hero";
import About from "@/components/sections/about/about";
import Skills from "@/components/sections/skills/skills";
import Portfolio from "@/components/sections/portfolio/portfolio";
import Contact from "@/components/sections/contact/contact";
import Loader from "@/components/sections/loader/loader";

export default async function Home({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div>
      <Loader />
      <CustomCursor />
      <SiteHeader />
      <main>
        <Hero />
        <About />
        <Skills />
        <Portfolio />
        <Contact />
      </main>
      <SettingsPanel />
      <Footer />
    </div>
  );
}
