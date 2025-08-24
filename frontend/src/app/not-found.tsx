"use client";
import Image from "next/image";
import NotFoundImg from "@/assets/404.png";
import { Button } from "@/components/ui/Button";
import { DotFilledIcon } from "@radix-ui/react-icons";
export default function NotFound() {
  return (
    <section className="w-full h-[90vh] py-16 relative">
      <div className="absolute inset-0 z-0 h-screen w-screen">
        <Image
          src={NotFoundImg}
          alt="Background"
          className="object-fit w-full h-full"
        />
      </div>
      <div className="absolute top-8 left-32 w-16 h-16 flex justify-center items-center">
        <Image
          src={"/logo.png"}
          alt="Logo"
          width={100}
          height={100}
          priority
          className="object-contain"
        />
      </div>
      <div className="max-w-4xl mx-auto z-10 relative py-10">
        <h1 className="text-5xl font-bold uppercase text-center leading-snug">
          <span className="text-secondary">Sorry!</span> WE couldn’t find the
          page you’re looking for
        </h1>
        <p className="text-base text-gray-500 mt-4 text-center max-w-2xl mx-auto">
          The page you’re looking for doesn’t exist or may have been moved.
          Please check the URL or head back to the homepage.
        </p>
      </div>
      <div className="absolute bottom-20 left-0 w-full translate-y-1/2 flex justify-center">
        <Button
          variant="default"
          className="text-lg font-semibold py-3 flex justify-between gap-2 px-5 items-center"
          onClick={() => {
            window.location.href = "/";
          }}
        >
          Return to Home
          <DotFilledIcon className="w-4 h-4" />
        </Button>
      </div>
    </section>
  );
}
