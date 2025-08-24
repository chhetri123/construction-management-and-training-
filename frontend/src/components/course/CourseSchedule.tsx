"use client";

import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { getImageUrl } from "@/lib/utils";

interface Tutor {
  id: string;
  name: string;
  section: string;
  time: string;
  profile_url: string;
}

interface CourseScheduleProps {
  languages: string[];
  selectedLanguage: string;
  onScheduleSelect: (scheduleId: string) => void;
  onLanguageSelect: (id: string) => void;
  dates: { date: string; scheduleId: string }[];
  selectedDate: string;
  onDateSelect: (date: string) => void;
  tutors: Tutor[];
  onEnrollClick: () => void;
}

export const CourseSchedule = ({
  languages,
  selectedLanguage,
  onScheduleSelect,
  onLanguageSelect,
  dates,
  selectedDate,
  onDateSelect,
  tutors,
  onEnrollClick,
}: CourseScheduleProps) => {
  return (
    <div className="sticky top-16 h-fit flex flex-col gap-8 w-full max-w-sm px-4">
      <div className="flex flex-col gap-5">
        <h2 className="text-base font-bold text-[#1A446C]">Select Language</h2>
        <div className="flex flex-row gap-4 flex-wrap">
          {languages.map((lang: string) => (
            <Button
              key={lang}
              onClick={() => onLanguageSelect(lang)}
              className={`py-2 md:py-4 px-4 lg:px-8   rounded-full font-bold transition-all capitalize ${
                selectedLanguage !== lang &&
                "bg-white border border-[#1A446C] text-[#1A446C]"
              }`}
            >
              {lang}
            </Button>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-5">
        <h2 className="text-base font-bold text-[#1A446C]">
          Training Schedule Date
        </h2>
        <div className="flex flex-row gap-4 flex-wrap">
          {dates.map((date, index) => {
            return (
              <Button
                key={index}
                onClick={() => {
                  onDateSelect(date.date);
                  onScheduleSelect(date.scheduleId);
                }}
                className={`py-2 px-4 lg:py-4 rounded-full font-bold transition-all ${
                  selectedDate !== date.date &&
                  "bg-white border border-[#1A446C] text-[#1A446C]"
                }`}
              >
                {date.date}
              </Button>
            );
          })}
        </div>
      </div>

      {selectedDate && tutors.length > 0 && (
        <div className="flex flex-col gap-5">
          <h2 className="text-base font-bold text-[#1A446C]">
            Available Tutor
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
            {tutors.map((tutor, index) => (
              <div
                key={index}
                className="bg-[#F9F9F9] rounded-lg flex flex-col items-center p-4 px-20 gap-4"
              >
                <div className="w-20 h-20 rounded-full overflow-hidden">
                  <Image
                    src={getImageUrl(tutor.profile_url) || "/image.png"}
                    alt={tutor.name}
                    width={96}
                    height={96}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="font-medium text-sm text-center">
                  {tutor.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      )}
      <div className="flex flex-col gap-5">
        <Button
          variant="secondary"
          disabled={!selectedLanguage || !selectedDate || tutors.length === 0}
          onClick={onEnrollClick}
          className="py-3 md:py-4 px-5 md:px-12 rounded-full w-fit text-white"
        >
          Proceed to Enroll
        </Button>
      </div>
    </div>
  );
};
