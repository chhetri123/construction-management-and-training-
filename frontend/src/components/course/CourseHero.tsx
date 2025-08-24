"use client";

import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { DotFilledIcon } from "@radix-ui/react-icons";
import { CalendarIcon, ClockIcon, LessonIcon } from "@/assets/icons";
import { useRouter } from "next/navigation";
import { config } from "@/config/env";

interface CourseHeroProps {
  title: string;
  description: string;
  lessons: number;
  updatedAt: string;
  duration: string;
  imageUrl: string;
}

export const CourseHero = ({
  title,
  description,
  lessons,
  updatedAt,
  duration,
  imageUrl,
}: CourseHeroProps) => {
  return (
    <div className="section-width xl:py-16">
      <div className="w-full flex flex-col lg:flex-row gap-4 py-10 xl:py-8">
        <div className="flex flex-col gap-4 sm:gap-8 md:gap-8 md:pt-10 lg:w-full xl:max-w-lg order-2 lg:order-1">
          <h1 className="text-3xl lg:text-4xl font-bold text-black">{title}</h1>
          <p className="text-black-60">{description}</p>

          <div className="flex flex-wrap gap-6">
            <div className="flex items-center gap-2 text-black-60">
              <LessonIcon className="w-5 h-5" stroke="#1A446C" />
              <span>{lessons} lessons</span>
            </div>
            <div className="flex items-center gap-2 text-black-60">
              <CalendarIcon className="w-5 h-5" stroke="#1A446C" />
              <span>
                {new Date(updatedAt).toLocaleString("default", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>
            <div className="flex items-center gap-2 text-black-60">
              <ClockIcon className="w-5 h-5" stroke="#1A446C" />
              <span>{duration}</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button className="py-4 px-6 font-extrabold flex flex-row justify-between gap-4 uppercase text-base">
              Enroll Now
              <DotFilledIcon className="w-5 h-5" stroke="#1A446C" />
            </Button>
          </div>
        </div>
        <div className="rounded-2xl overflow-hidden w-full h-fit   xl:w-[700px] sm:h-[300px] md:h-[400px] z-40 order-1 lg:order-2">
          <Image
            src={new URL(imageUrl, config.api.baseUrlImage).toString()}
            alt={title}
            width={800}
            height={400}
            className="w-full h-full object-cover rounded-xl"
          />
        </div>
      </div>
    </div>
  );
};
