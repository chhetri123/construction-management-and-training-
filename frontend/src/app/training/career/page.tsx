"use client";

import Image from "next/image";
import heroImage from "@/assets/training/career/hero.png";
import JobCard from "@/components/career/JobCard";
import { useJob } from "@/hooks/useJob";

const CareerPage = () => {
  const { useGetJobs } = useJob();
  const { data: jobData } = useGetJobs();
  const jobs = jobData?.data.jobs;

  return (
    <>
      <section className="max-w-[1400px] mx-auto flex justify-between items-center  py-5 xl:py-10 flex-col  gap-10 xl:gap-20">
        <div className="flex flex-col gap-4 justify-center items-center w-full">
          <h1 className="text-black text-center text-2xl md:text-3xl">
            Grow with{" "}
            <span className="text-secondary block heading-text  leading-snug text-4xl md:text-6xl font-extrabold uppercase">
              {" "}
              ASIA venture
            </span>
          </h1>
          <p className="paragraph-text text-center text-lg max-w-3xl leading-relaxed">
            Your talent deserves the right place to grow. Discover opportunities
            that challenge you, support your goals, and connect you with a team
            that values your potential.
          </p>
        </div>
        <div className="w-full">
          <Image src={heroImage} alt="hero" />
        </div>
      </section>
      <section className="section-width flex flex-col gap-16 py-10 md:py-20 justify-center items-center">
        <div className="flex items-center justify-center w-full flex-col gap-4">
          <h1 className="heading-text text-black leading-snug text-3xl md:text-5xl font-extrabold uppercase">
            we are <span className="text-secondary">hiring</span>
          </h1>
          <p className="paragraph-text text-center text-lg font-medium max-w-3xl leading-relaxed">
            We're always looking for passionate, driven individuals to shape the
            future of innovation in Asia. Explore exciting opportunities and
            grow with us.
          </p>
        </div>
        <div className="flex flex-col gap-4 w-full lg:min-w-4xl">
          {jobs && jobs.length > 0 ? (
            jobs?.map((job, idx) => <JobCard key={idx} job={job} />)
          ) : (
            <p className="paragraph-text text-center text-lg font-medium max-w-3xl leading-relaxed">
              No jobs available at the moment. Please check back later.
            </p>
          )}
        </div>
      </section>
    </>
  );
};

export default CareerPage;
