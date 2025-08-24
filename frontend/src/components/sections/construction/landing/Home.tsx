"use client";
import { Button } from "@/components/ui/Button";
import { DotFilledIcon } from "@radix-ui/react-icons";
import { useRouter } from "next/navigation";
const Home = () => {
  const router = useRouter();
  return (
    <section className="relative md:min-h-[calc(100vh-80px)] min-h-[72vh]">
      <div className="absolute inset-0">
        <video
          className="object-cover w-full h-full"
          autoPlay
          loop
          muted
          playsInline
          poster={"/bg_video_poster.png"}
        >
          <source src={"/bg_video.mp4"} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(188deg, rgba(0, 0, 0, 0.00) 6.23%, rgba(0, 0, 0, 0.60) 101.01%)",
          }}
        ></div>
      </div>

      <div className="absolute inset-0 flex section-width justify-start items-center">
        <div className="pt-20 sm:pt-28">
          <div className="flex flex-col gap-3">
            <h1 className="text-white text-2xl sm:text-[28px] md:text-[36px] uppercase leading-snug">
              Reliable Skilled Workers for Your
              <span className="text-[36px] md:text-6xl font-extrabold block mt-2">
                Construction
                <br />
                Projects
              </span>{" "}
            </h1>
            <p className="text-sm sm:text-lg md:text-xl text-white font-medium mb-6 max-w-[480px]">
              We Provide Trained, Committed & Safety-Focused Workforce Across
              Nepal.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                variant="default"
                className="px-6 py-4 flex justify-between items-center gap-6 font-semibold"
                onClick={() => router.push("/construction/enquiry")}
              >
                ENQUIRE
                <DotFilledIcon className="w-5 h-5" fill="white" string="#fff" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
