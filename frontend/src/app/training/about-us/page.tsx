import { StyledArrow } from "@/assets/icons";
import Image from "next/image";
import HeroImage from "@/assets/about-us/hero.png";
import HeroImageMobile from "@/assets/about-us/hero-mobile.png";
import SectionBg from "@/assets/about-us/section.png";
import Title from "@/components/ui/Title";
import { VisionEyeIcon, MissionTargetIcon } from "@/assets/icons";
import ConstructionBg from "@/assets/about-us/construction.png";
import ConstructionBgMobile from "@/assets/about-us/construction-mobile.png";
import Testimonials from "@/components/sections/training/home/Testimonials";
import { getAboutPageData, getTestimonialsData } from "@/service/cms.service";
import { getImageUrl } from "@/lib/utils";

export default async function AboutUsPage() {
  const [cmsAbout, testimonialsData] = await Promise.all([
    getAboutPageData(),
    getTestimonialsData(),
  ]);
  const aboutUsData = [
    {
      icon: (
        <MissionTargetIcon className="w-10 h-10 md:w-20 md:h-20  flex-shrink-0" />
      ),
      title: "OUR MISSIONS",
      description: cmsAbout?.mission?.missionDescription,
    },
    {
      icon: (
        <VisionEyeIcon className="w-10 h-10 md:w-20 md:h-20  flex-shrink-0" />
      ),
      title: "OUR VISION",
      description: cmsAbout?.vision?.visionDescription,
    },
  ];
  return (
    <div className="flex flex-col pb-5">
      <section className="section-width py-10 xl:px-16 flex flex-col gap-10">
        <div className="flex flex-col gap-10 relative">
          <h1 className="heading-text text-black leading-snug font-semibold xl:text-[2.8rem] capitalize">
            {cmsAbout?.banners[0]?.title}
          </h1>
          <StyledArrow className="absolute top-[5.3rem]  md:top-10 xl:top-20 -right-0 md:right-14 w-20  md:w-28 xl:w-44" />
        </div>
        <div className="flex justify-center items-center w-full h-full">
          {(getImageUrl(cmsAbout?.banners[0]?.bannerImage) as string) && (
            <Image
              src={getImageUrl(cmsAbout?.banners[0]?.bannerImage) as string}
              alt="about-us"
              width={500}
              height={500}
              className="w-full h-full object-cover "
            />
          )}
        </div>
      </section>

      <section className="section-width xl:py-24 xl:px-16 pr-5">
        <div className="flex flex-col gap-2 lg:gap-5 md:flex-row justify-between items-center">
          <div className="flex flex-col gap-6 max-w-[380px] md:max-w-[450px] lg:max-w-[450px] xl:max-w-[510px] py-6">
            <div className="flex flex-col gap-2">
              <Title title="About us" />
              <h2 className="text-secondary heading-text font-extrabold uppercase">
                {cmsAbout?.about?.aboutTitle?.split(" ")[0]}
                <br></br> {cmsAbout?.about?.aboutTitle?.split(" ")[1]}
              </h2>
              <h3 className="text-black heading-text font-extrabold uppercase">
                {cmsAbout?.about?.aboutTitle?.split(" ").slice(3).join(" ")}
              </h3>
            </div>

            {cmsAbout?.about?.aboutDescription && (
              <p
                className="paragraph-text !leading-7 md:!leading-8 xl:text-sm font-medium"
                dangerouslySetInnerHTML={{
                  __html: cmsAbout?.about?.aboutDescription,
                }}
              ></p>
            )}
          </div>

          <div className="z-40 xl:w-fit  sm:w-[400px] w-full md:w-full md:h-full">
            {(cmsAbout?.about?.aboutImage as string) && (
              <Image
                src={getImageUrl(cmsAbout?.about?.aboutImage) as string}
                alt="know-more-bg"
                className="object-cover md:hidden xl:block w-full h-full"
              />
            )}
            {(cmsAbout?.about?.aboutImage as string) && (
              <Image
                src={getImageUrl(cmsAbout?.about?.aboutImage) as string}
                alt="know-more-bg"
                className="object-cover object-[30%_90%] hidden md:block xl:hidden w-full h-full rounded-[2.4rem]"
              />
            )}
          </div>
        </div>
      </section>
      <section className="section-width py-10 xl:px-16 flex flex-col md:flex-row justify-center items-center gap-6">
        {aboutUsData.map((item, index) => (
          <div
            key={index}
            className="rounded-2xl about_card_background p-8 flex flex-col gap-6 w-full md:max-w-2xl mx-auto shadow-md"
          >
            <div className="flex gap-2 md:gap-6 flex-col">
              {item.icon}
              <div>
                <span className="heading-text text-lg md:text-2xl xl:text-4xl text-black leading-snug font-extrabold">
                  {item.title.split(" ")[0]}{" "}
                  <span className="text-secondary">
                    {item.title.split(" ")[1]}
                  </span>
                </span>
              </div>
            </div>
            <p className="paragraph-text  sm:text-sm font-medium">
              {item.description}
            </p>
          </div>
        ))}
      </section>
      <section className="relative h-[320px] md:h-[600px] lg:h-[300px] xl:h-[430px] py-4 flex 2xl:w-full">
        <div className="absolute top-0 left-0 w-full h-full flex justify-center items-center">
          {(cmsAbout?.banners[1]?.bannerImage as string) && (
            <Image
              src={getImageUrl(cmsAbout?.banners[1]?.bannerImage) as string}
              alt="about-us"
              width={500}
              height={500}
              className="w-full h-full object-cover"
            />
          )}
        </div>
        <div className="relative z-10 flex justify-center items-end h-full section-width mx-auto">
          <h2 className="heading-text text-white   xl:text-[3rem] text-center font-extrabold !leading-7 md:!leading-snug">
            {cmsAbout?.banners[1]?.title}
          </h2>
        </div>
      </section>
      <Testimonials testimonialsData={testimonialsData} />
    </div>
  );
}
