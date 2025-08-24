import { HomeSection } from "@/components/sections/training/home/HomeSection";
import Brands from "@/components/sections/training/home/Brands";
import KnowMore from "@/components/sections/training/home/KnowMore";
import CourseSchedules from "@/components/sections/training/home/CourseSchedules";
import Testimonials from "@/components/sections/training/home/Testimonials";
import { getHomepageData, getTestimonialsData } from "@/service/cms.service";

export default async function TrainingHome() {
  const [cmsData, testimonialsData] = await Promise.all([
    getHomepageData(),
    getTestimonialsData(),
  ]);
  return (
    <>
      <HomeSection bannerData={cmsData?.banner || []} />
      <Brands clientsData={cmsData?.clients || []} />
      <KnowMore aboutData={cmsData?.about || []} />
      <CourseSchedules />
      <Testimonials testimonialsData={testimonialsData || []} />
    </>
  );
}
