"use client";

import Image from "next/image";
import { ClockIcon } from "@radix-ui/react-icons";
import { BookOpen, StarIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { config } from "@/config/env";

interface CourseCardProps {
  thumbnail_img: string;
  title: string;
  lession: number;
  duration: string;
  price: number;
  slug: string;
}

const CourseCard = ({
  thumbnail_img,
  title,
  slug,
  lession,
  duration,
  price,
}: CourseCardProps) => {
  const router = useRouter();
  return (
    <div
      className="bg-white rounded-xl overflow-hidden p-5 border border-black-20 cursor-pointer z-20"
      onClick={() => router.push(`/training/courses/${slug}`)}
    >
      <div className="w-full h-[200px] relative">
        <Image
          src={new URL(thumbnail_img, config.api.baseUrlImage).toString()}
          alt={title}
          className="object-cover w-full h-full rounded-xl"
          width={550}
          height={200}
        />
      </div>
      <div className="pt-4 flex flex-col gap-4">
        <div className="flex items-center gap-6 text-black-80">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4" />
            <span className="text-sm text-black-60 font-medium">
              {lession} Lessons
            </span>
          </div>
          <div className="flex items-center gap-2">
            <ClockIcon className="w-4 h-4" />
            <span className="text-sm text-black-60 font-medium">
              {duration}
            </span>
          </div>
        </div>
        <h3 className="text-xl font-bold text-black leading-tight min-h-[3.2rem] line-clamp-2">
          {title}
        </h3>
        <div className="flex items-end justify-end gap-2 border-t border-black-20 pt-2">
          {/* <div className="flex items-center gap-2">
            {[...Array(5)].map((_, index) => (
              <StarIcon
                fill={index < 4 ? "#FFCC00" : "white"}
                stroke="#FFCC00"
                key={index}
                className="w-4 h-4"
              />
            ))}
          </div> */}
          <div className="text-primary text-xl font-bold">$ {price}</div>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
