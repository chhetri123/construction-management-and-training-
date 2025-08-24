"use client";

import { Job } from "@/types/job.types";
import { JobIcon, SalaryIcon } from "@/assets/icons";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/Button";
import { DotFilledIcon } from "@radix-ui/react-icons";

export default function JobCard({ job }: { job: Job }) {
  const router = useRouter();
  return (
    <div className="flex flex-col md:flex-row justify-between items-center  w-full bg-white border border-[#D3D3D3] rounded-2xl px-6 py-6 gap-4">
      <div className="flex flex-col gap-2 w-full md:w-auto">
        <div className="flex items-center gap-2">
          <span className="text-xl font-semibold text-black">{job.title}</span>
          {job.urgent && (
            <span className="text-green text-sm font-medium ml-2">
              Featured
            </span>
          )}
        </div>
        <div className="flex gap-4 lg:gap-8 items-center text-gray-500 text-base mt-1">
          <span className="flex items-center gap-3">
            <JobIcon />
            {job.work_field}
          </span>
          <span className="flex items-center gap-3">
            <SalaryIcon />
            {job.salary_range}
          </span>
        </div>
        <div className="flex flex-col gap-2 mt-2 justify-between">
          <div className="flex gap-2 h-fit">
            <span className="bg-blue-light text-primary px-3 py-1 rounded-xl text-sm font-medium">
              {job.type}
            </span>
            {job.urgent && (
              <span className="bg-secondary-light text-orange-600 px-3 py-1 rounded-xl text-sm font-medium">
                Urgent
              </span>
            )}
          </div>

          <div className="w-full flex justify-end">
            <Button
              className="font-normal text-sm  items-center w-fit py-2 px-3 gap-2  flex md:hidden"
              onClick={() => {
                router.push(`/training/career/${job._id}/apply`);
              }}
            >
              Apply Now{" "}
              <DotFilledIcon className="w-5 h-5" fill="white" string="#fff" />
            </Button>
          </div>
        </div>
      </div>
      <Button
        className="font-medium text-base  items-center w-fit py-3 gap-2 px-4 hidden md:flex"
        onClick={() => {
          router.push(`/training/career/${job._id}/apply`);
        }}
      >
        Apply Now{" "}
        <DotFilledIcon className="w-5 h-5" fill="white" string="#fff" />
      </Button>
    </div>
  );
}
