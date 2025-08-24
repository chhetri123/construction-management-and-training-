import HomeSection from "@/components/sections/construction/landing/Home";
import Projects from "@/components/sections/construction/landing/Projects";
import WhoWeAre from "@/components/sections/construction/landing/whoWeAre";
import WhatWeOffer from "@/components/sections/construction/landing/whatWeOffer";
import Testimonials from "@/components/sections/construction/landing/Testimonials";

const ConstructionPage = () => {
  return (
    <>
      <HomeSection />
      <WhoWeAre />
      <WhatWeOffer />
      <Projects />
      <Testimonials />
    </>
  );
};

export default ConstructionPage;
