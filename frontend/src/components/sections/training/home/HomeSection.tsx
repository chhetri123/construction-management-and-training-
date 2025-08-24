"use client";
import { Button } from "@/components/ui/Button";
import { DotFilledIcon } from "@radix-ui/react-icons";
import { useRouter } from "next/navigation";
import { Banner } from "@/types/cms.types";
import Image from "next/image";
import { getImageUrl } from "@/lib/utils";

export function HomeSection({ bannerData }: { bannerData: Banner[] }) {
  const router = useRouter();
  return (
    <section className="relative md:min-h-[calc(100vh-115px)] min-h-[72vh]">
      {bannerData.length > 0 && bannerData[0]?.bannerImage && (
        <div className="absolute inset-0">
          <Image
            src={getImageUrl(bannerData[0]?.bannerImage || "") as string}
            alt="banner"
            fill
            priority
            className="object-cover w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[rgba(8,67,124,0.5)] via-[rgba(8,67,124,0.5)] to-[rgba(0,0,0,0.6)]"></div>
        </div>
      )}
      <div className="absolute inset-0 flex section-width justify-start items-center">
        <div className="pt-20 sm:pt-28">
          <div className="max-w-lg flex flex-col gap-1">
            {bannerData.length > 0 &&
              bannerData[0]?.bannerSubtitle &&
              bannerData[0]?.bannerTitle &&
              bannerData[0]?.bannerDescription && (
                <>
                  <h1 className="text-white text-2xl sm:text-[28px] md:text-[32px] uppercase leading-snug">
                    {bannerData[0]?.bannerSubtitle}{" "}
                    <span className="text-4xl sm:text-5xl md:text-6xl font-extrabold block md:inline ">
                      {bannerData[0]?.bannerTitle}
                    </span>{" "}
                  </h1>
                  <p className="text-sm sm:text-lg md:text-xl text-white font-medium mb-6 max-w-[480px]">
                    {bannerData[0]?.bannerDescription}
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Button
                      variant="default"
                      className="px-6 py-4 flex justify-between items-center gap-6 font-semibold"
                      onClick={() => router.push("/training/contact-us")}
                    >
                      ENQUIRE
                      <DotFilledIcon
                        className="w-5 h-5"
                        fill="white"
                        string="#fff"
                      />
                    </Button>
                  </div>
                </>
              )}
          </div>
        </div>
      </div>
    </section>
  );
}
