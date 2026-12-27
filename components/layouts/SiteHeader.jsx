"use client";

import Headroom from "react-headroom";
import Navbar from "@/components/layouts/navbar/navbar";

export default function SiteHeader() {
  return (
    <header>
      <Headroom>
        <Navbar />
      </Headroom>
    </header>
  );
}
