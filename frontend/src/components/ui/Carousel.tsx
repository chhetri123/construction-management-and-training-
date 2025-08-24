"use client";
import { cn } from "@/lib/utils";
import React, { ReactNode, useRef, useState, useEffect } from "react";

interface CarouselProps {
  children: ReactNode;
  scrollBy?: number;
  className?: string;
  initialLeftPadding?: number;
  initialRightPadding?: number;
}

const Carousel: React.FC<CarouselProps> = ({
  children,
  scrollBy = 400,
  className,
  initialLeftPadding = 64,
  initialRightPadding = 128,
}) => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [showLeft, setShowLeft] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (carouselRef.current) {
        setShowLeft(carouselRef.current.scrollLeft > 0);
      }
    };
    const el = carouselRef.current;
    if (el) {
      el.addEventListener("scroll", handleScroll);
      // Initial check
      setShowLeft(el.scrollLeft > 0);
    }
    return () => {
      if (el) el.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scroll = (dir: "left" | "right") => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({
        left: dir === "left" ? -scrollBy : scrollBy,
        behavior: "smooth",
      });
    }
  };

  return (
    <div
      className={cn(
        "relative w-full",
        `ml-[${initialLeftPadding}px]`,
        className || ""
      )}
    >
      {showLeft && (
        <button
          aria-label="Scroll Left"
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white shadow rounded-full p-2"
          onClick={() => scroll("left")}
        >
          <span className="sr-only">Scroll Left</span>
          <svg
            width="32"
            height="32"
            fill="none"
            stroke="#F88F21"
            strokeWidth="3"
            viewBox="0 0 24 24"
          >
            <path d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      )}
      <div
        ref={carouselRef}
        className="flex gap-6 overflow-x-auto scroll-smooth no-scrollbar py-2"
        style={{
          scrollBehavior: "smooth",
          paddingLeft: initialLeftPadding,
          paddingRight: initialRightPadding,
        }}
      >
        {children}
      </div>
      <button
        aria-label="Scroll Right"
        className="absolute right-20 top-1/2 -translate-y-1/2 z-10 bg-white/80 hover:bg-white shadow rounded-full p-2"
        onClick={() => scroll("right")}
      >
        <span className="sr-only">Scroll Right</span>
        <svg
          width="32"
          height="32"
          fill="none"
          stroke="#F88F21"
          strokeWidth="3"
          viewBox="0 0 24 24"
        >
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>
      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};

export default Carousel;
