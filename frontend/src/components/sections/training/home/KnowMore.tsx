"use client";
import Title from "@/components/ui/Title";
import Image from "next/image";
import KnowMoreBg from "@/assets/training/landing/knowmore/knowmore_bg.png";
import { Button } from "@/components/ui/Button";
import { DotFilledIcon } from "@radix-ui/react-icons";
import { useRouter } from "next/navigation";
import { About } from "@/types/cms.types";
import { getImageUrl } from "@/lib/utils";

const KnowMore = ({ aboutData }: { aboutData: About }) => {
  const router = useRouter();
  return (
    <section className="w-full text-white relative overflow-hidden">
      <div className="absolute right-0 top-0 bottom-0 w-[450px] h-full z-0">
        <Image
          src={KnowMoreBg}
          alt="know-more-bg"
          className="object-cover w-full h-full"
        />
      </div>
      <div className="section-width flex flex-col md:flex-row gap-8 xl:gap-32 z-10 py-8 xl:py-24">
        <div className="flex flex-col gap-6 max-w-[380px] lg:max-w-[450px] xl:max-w-[450px] py-6">
          <div className="flex flex-col gap-2">
            <Title title="About us" />
            {aboutData?.aboutTitle && (
              <>
                <h2 className="text-secondary heading-text font-extrabold">
                  {aboutData?.aboutTitle?.split(" ").slice(0, 3).join(" ")}
                </h2>
                <h3 className="text-black heading-text font-extrabold">
                  {aboutData?.aboutTitle?.split(" ").slice(3).join(" ")}
                </h3>
              </>
            )}
          </div>

          <p className="paragraph-text !leading-7">
            {aboutData?.aboutDescription}
          </p>

          <Button
            className="w-fit font-bold py-3 flex justify-between items-center gap-2"
            onClick={() => router.push("/training/about-us")}
          >
            KNOW MORE
            <DotFilledIcon className="w-5 h-5" />
          </Button>
        </div>
        {aboutData?.aboutImage && (
          <div className="z-40 w-fit h-[200px] sm:w-[400px] sm:h-[300px] md:w-[600px] md:h-[400px]">
            <Image
              src={getImageUrl(aboutData?.aboutImage) as string}
              alt="know-more-bg"
              width={600}
              height={400}
              className="object-cover object-[30%_90%] w-full h-full rounded-[2.4rem]"
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default KnowMore;
