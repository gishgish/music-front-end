import React from "react";
import Hero from "../components/Hero";
import FeaturedCreatives from "../components/FeaturedCreatives";
import PopularServices from "../components/PopularServices";
import TrustedSection from "../components/TrustedSection";
import CallToAction from "../components/CallToAction";

export default function Home() {
  return (
    <>
    <Hero/>
    <PopularServices />
      <TrustedSection />
      <CallToAction />
    </>
  );
}
