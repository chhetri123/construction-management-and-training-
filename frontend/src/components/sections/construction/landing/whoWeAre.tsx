import StyledTitle from "@/components/ui/styledTitle";
import { MissionIcon, VisionIcon } from "@/assets/icons";
import StatsSection from "./statsSection";

const WhoWeAre = () => {
  return (
    <section className="section-width max-w-[64rem] py-20" id="who-we-are">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-10">
        <div className="w-full md:w-[30%] mb-0 md:mb-10">
          <StyledTitle title="who we are." />
        </div>
        <div className="flex flex-col gap-6 w-full md:w-[80%]">
          {/* Main Heading */}
          <h1 className="text-3xl md:text-5xl font-bold text-black-80 max-w-4xl leading-tight">
            Leading global builder and developer
          </h1>

          {/* Vision and Mission Grid */}
          <div className="grid md:grid-cols-2 gap-12 lg:gap-16">
            {/* Our Vision */}
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full flex items-center justify-center">
                  <VisionIcon className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-black-80">
                  Our vision
                </h3>
              </div>
              <p className="text-black-80 font-medium leading-relaxed text-sm">
                To empower businesses with cutting-edge web solutions that
                enhance their digital presence and drive growth.
              </p>
            </div>

            {/* Our Mission */}
            <div className="space-y-5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-fullflex items-center justify-center">
                  <MissionIcon className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-black-80">
                  Our mission
                </h3>
              </div>
              <p className="text-black-80 font-medium leading-relaxed text-sm">
                Our solutions are designed to meet the needs of modern
                enterprises, ensuring they thrive in today's competitive online
                landscape.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="md:mt-10">
        <StatsSection />
      </div>
    </section>
  );
};

export default WhoWeAre;
