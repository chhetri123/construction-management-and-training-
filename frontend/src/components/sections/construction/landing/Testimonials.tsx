"use client";

import { useState } from "react";
import Image from "next/image";
import StyledTitle from "@/components/ui/styledTitle";
import profile1 from "@/assets/persom.jpg";

const testimonials = [
  {
    id: 1,
    content:
      "They know their business and their approach, professional efforts and manner of doing business works well as a team player with the owners and their other consultants.",
    author_name: "Sujam B.",
    position: "UX Designer, Product Designer",
  },
  {
    id: 2,
    content:
      "Exceptional service and attention to detail. Their team delivered exactly what we needed within the timeline and budget. Highly recommend their construction services.",
    author_name: "John D.",
    position: "Project Manager, Tech Corp",
  },
  {
    id: 3,
    content:
      "Outstanding quality and professionalism throughout the entire project. They exceeded our expectations and provided innovative solutions to complex challenges.",
    author_name: "Sarah M.",
    position: "CEO, Innovation Hub",
  },
];

// Profile images array - you'll replace with your actual images
const profileImages = [profile1, profile1, profile1, profile1];

const Testimonials = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  return (
    <section className="section-width py-16" id="testimonials">
      <div className="flex flex-col gap-6 justify-center items-center">
        <StyledTitle title="Testimonial" />
        <h2 className="text-4xl md:text-5xl font-bold text-black-80 mb-12">
          People Say
        </h2>
      </div>

      {/* Main Content */}
      <div className="flex flex-col max-w-[50rem] mx-auto">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-4 mb-6">
            {/* Overlapping Profile Images */}
            <div className="flex -space-x-8 md:-space-x-6">
              {profileImages.slice(0, 4).map((image, index) => (
                <div
                  key={index}
                  className="relative w-16 h-16 rounded-full border-4 border-white overflow-hidden bg-gray-200"
                  style={{ zIndex: profileImages.length - index }}
                >
                  <Image
                    src={image}
                    alt={`Profile ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>

            {/* Trust Text */}
            <div className="ml-4">
              <div className="text-lg font-semibold text-black-80">
                Trusted by
              </div>
              <div className="text-sm text-black-60">
                world leading companies
              </div>
            </div>
          </div>
        </div>
        <div className="flex xl:flex-row flex-col gap-10 xl:gap-0">
          <div className="w-full xl:w-[90%]">
            <div className="max-w-2xl">
              {/* Quote */}
              <blockquote className="text-xl md:text-2xl lg:text-3xl font-bold text-black-100 leading-relaxed mb-8">
                "{testimonials[activeTestimonial].content}"
              </blockquote>

              {/* Author Info */}
              <div>
                <div className="font-semibold text-lg text-black-80 mb-1">
                  {testimonials[activeTestimonial].author_name}
                </div>
                <div className="text-black-60">
                  {testimonials[activeTestimonial].position}
                </div>
              </div>
            </div>
          </div>
          {/* Right Side - Navigation Dots */}
          <div className="w-full xl:w-[10%] flex flex-row xl:flex-col items-end justify-center gap-4">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveTestimonial(index)}
                className={`w-4 h-4 rounded-full transition-all duration-300 ${
                  index === activeTestimonial
                    ? "bg-secondary scale-125"
                    : "bg-black-20 hover:bg-black-40"
                }`}
                aria-label={`View testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
