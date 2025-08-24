import Title from "@/components/ui/Title";
import TestimonialCard from "@/components/ui/TestimonialCard";
import { Testimonial } from "@/types/cms.types";

interface TestimonialsProps {
  testimonialsData?: Testimonial[];
}

const Testimonials = ({ testimonialsData }: TestimonialsProps) => {
  // Use CMS data if available, otherwise fallback to default data
  const displayTestimonials =
    testimonialsData && testimonialsData.length > 0
      ? testimonialsData.map((testimonial) => ({
          name: testimonial.name,
          designation: testimonial.position,
          message: testimonial.description,
          image: testimonial.image || "/images/testimonial/default.png",
        }))
      : [];

  return (
    <section className="w-full course_schedules_gradient min-h-fit py-8 md:py-20">
      <div className="section-width flex flex-col gap-16">
        <div className="flex flex-col gap-4 justify-center items-start md:items-center">
          <Title title="Testimonials" />
          <div className="flex flex-col gap-4 justify-center items-center">
            <h2 className="heading-text text-black font-extrabold uppercase">
              <span className="text-secondary">What Our </span>Students Say
            </h2>
            <p className="paragraph-text max-w-[38rem] text-start md:text-center leading-normal md:leading-8">
              We take pride in delivering quality craftsmanship and exceptional
              service. Here's what our happy students have to say about their
              experience with us!
            </p>
          </div>
        </div>
      </div>
      <div className="relative w-full overflow-hidden md:mt-10 max-w-[1400px] mx-auto">
        <div className="overflow-x-auto scrollbar-hide py-10">
          <div className="flex flex-row gap-4 sm:gap-8 px-4 sm:px-10 min-w-max testimonial-container">
            {displayTestimonials.length > 0 &&
              displayTestimonials.map((testimonial, index) => (
                <div key={index}>
                  <TestimonialCard {...testimonial} />
                </div>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
