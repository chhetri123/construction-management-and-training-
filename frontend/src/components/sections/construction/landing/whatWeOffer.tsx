import Image from "next/image";
import StyledTitle from "@/components/ui/styledTitle";
import image1 from "@/assets/construction/whatweoffer/image_1.png";
import image2 from "@/assets/construction/whatweoffer/image_2.png";
import image3 from "@/assets/construction/whatweoffer/image_3.png";
import image4 from "@/assets/construction/whatweoffer/image_4.png";

const services = [
  {
    id: 1,
    title: "CONSTRUCTION",
    image: image1,
    alt: "Construction workers at building site",
  },
  {
    id: 2,
    title: "ARCHITECTURE",
    image: image2,
    alt: "Architectural construction crane and building",
  },
  {
    id: 3,
    title: "HOUSE RENOVATION",
    image: image3,
    alt: "House renovation and interior work",
  },
  {
    id: 4,
    title: "INTERIOR DESIGN",
    image: image4,
    alt: "Interior design and construction planning",
  },
];

const WhatWeOffer = () => {
  return (
    <section className="py-1 flex flex-col gap-20" id="what-we-offer">
      <div className="section-width flex flex-col items-center justify-center gap-6">
        {/* Subtitle */}
        <StyledTitle title="what we offer" />

        <h2 className="text-4xl md:text-5xl font-bold max-w-xl  mx-auto leading-tight text-center">
          Take a brief look at some of the services we offer
        </h2>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <div
            key={service.id}
            className="relative group cursor-pointer overflow-hidden h-[500px]"
          >
            {/* Background Image */}
            <Image
              src={service.image}
              alt={service.alt}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />

            {/* Dark Overlay */}
            <div
              className="absolute inset-0 transition-colors duration-300 pointer-events-none"
              style={{
                background: `linear-gradient(180deg, rgba(0,0,0,0.00) 0%, rgba(0,0,0,0.80) 100%)`,
              }}
            />

            {/* Service Title */}
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <h3 className="text-white text-xl font-normal tracking-wide">
                {service.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhatWeOffer;
