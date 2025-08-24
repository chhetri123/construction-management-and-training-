import Image from "next/image";

import firstImage from "@/assets/construction/first_image.jpg";
import secondImage from "@/assets/construction/second_image.jpg";
import thirdImage from "@/assets/construction/third_image.png";

const StatsSection = () => {
  return (
    <section className="py-16">
      <div className="grid md:grid-cols-4 gap-6 h-[800px] md:h-[400px] xl:h-[600px]">
        <div className="md:col-span-2 relative">
          <div className="relative w-full h-[400px] lg:h-full">
            <Image
              style={{
                WebkitClipPath:
                  "path('M568 657.024C568 673.593 554.569 687.024 538 687.024H30C13.4315 687.024 0 673.593 0 657.024V104.156C0 87.5878 13.4315 74.1562 30 74.1562H242.305C258.873 74.1562 272.305 60.7248 272.305 44.1562V30.1084C272.305 13.5399 285.736 0.108398 302.305 0.108398H538C554.569 0.108398 568 13.5399 568 30.1084V657.024Z')",
                clipPath:
                  "path('M568 657.024C568 673.593 554.569 687.024 538 687.024H30C13.4315 687.024 0 673.593 0 657.024V104.156C0 87.5878 13.4315 74.1562 30 74.1562H242.305C258.873 74.1562 272.305 60.7248 272.305 44.1562V30.1084C272.305 13.5399 285.736 0.108398 302.305 0.108398H538C554.569 0.108398 568 13.5399 568 30.1084V657.024Z')",
              }}
              src={firstImage}
              alt="Construction team reviewing plans"
              fill
              className="aspect-[16/9] object-cover rounded-4xl hover:scale-101 transition-all duration-300"
            />
          </div>
        </div>
        <div className="md:col-span-2 grid grid-rows-2 gap-6">
          <div className="grid grid-cols-2 gap-6">
            <div className="relative rounded-3xl overflow-hidden bg-gray-100">
              <Image
                src={secondImage}
                alt="Construction worker with tablet"
                fill
                className="object-cover rounded-3xl hover:scale-105 transition-all duration-300"
              />
            </div>
            <div className="bg-black-20 rounded-2xl p-6 flex flex-col justify-between">
              <div className="text-base uppercase tracking-wider text-black-100 mb-4 border-b border-black-40 pb-2">
                LOCAL EXPERTISE
              </div>

              <div className="text-base text-black-60">
                <div className="text-4xl font-normal text-black-80 mb-1">
                  1,500
                </div>
                Employee
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-black-20 rounded-2xl p-6 flex flex-col justify-between">
              <div className="text-base uppercase tracking-wider text-black-100 mb-4 border-b border-black-40 pb-2">
                OUR IMPACT
              </div>
              <div className="text-base text-black-60">
                <div className="text-4xl font-normal text-black-80 mb-1">
                  248
                </div>
                Project done
              </div>
            </div>
            <div className="relative rounded-3xl overflow-hidden bg-gray-100">
              <Image
                src={thirdImage}
                alt="Architectural model work"
                fill
                className="object-cover rounded-3xl hover:scale-105 transition-all duration-300"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
