"use client";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Training_logo from "@/assets/training_logo.png";
import Construction_logo from "@/assets/contruction_logo.svg";
import home from "@/assets/home_bg.png";
import BrandMarquee from "@/components/common/Brand";
import { getHomepageData } from "@/service/cms.service";

export default function Home() {
  const [cmsClients, setCmsClients] = useState<string[]>([]);
  const [activeSection, setActiveSection] = useState<
    "training" | "construction" | null
  >(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showLoading, setShowLoading] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const fetchCmsHomepage = async () => {
      const cmsHomepage = await getHomepageData();
      setCmsClients(cmsHomepage?.clients || []);
    };
    fetchCmsHomepage();
  }, []);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 768); // 768px is the md breakpoint in Tailwind
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const handleSectionClick = (
    section: "training" | "construction",
    url: string
  ) => {
    if (isAnimating) return;

    setActiveSection(section);
    setIsAnimating(true);

    // Start loading effect after animation begins
    setTimeout(() => {
      setShowLoading(true);
    }, 1000);

    // Navigate after 1.5 seconds
    setTimeout(() => {
      router.push(url);
    }, 2000);
  };

  const trainingVariants = {
    // Desktop/Tablet variants
    desktop: {
      default: {
        width: "50%",
        transition: {
          duration: 0.8,
          ease: [0.4, 0, 0.2, 1],
        },
      },
      expanded: {
        width: "100%",
        transition: {
          duration: 0.8,
          ease: [0.4, 0, 0.2, 1],
        },
      },
    },
    // Mobile variants
    mobile: {
      default: {
        width: "100%",
        height: "100vh",
        x: 0,
        transition: {
          duration: 0.8,
          ease: [0.4, 0, 0.2, 1],
        },
      },
      expanded: {
        width: "100%",
        height: "100vh",
        x: 0,
        y: 0,
        transition: {
          duration: 0.8,
          ease: [0.4, 0, 0.2, 1],
        },
      },
    },
  };

  const constructionVariants = {
    // Desktop/Tablet variants
    desktop: {
      default: {
        width: "50%",
        x: 0,
        transition: {
          duration: 0.8,
          ease: [0.4, 0, 0.2, 1],
        },
      },
      expanded: {
        width: "100%",
        x: "0%",
        transition: {
          duration: 0.8,
          ease: [0.4, 0, 0.2, 1],
        },
      },
    },
    // Mobile variants
    mobile: {
      default: {
        width: "100%",
        height: "100vh",
        x: 0,
        transition: {
          duration: 0.8,
          ease: [0.4, 0, 0.2, 1],
        },
      },
      expanded: {
        width: "100%",
        height: "100vh",
        x: 0,
        transition: {
          duration: 0.8,
          ease: [0.4, 0, 0.2, 1],
        },
      },
    },
  };

  const constructionTextVariants = {
    hidden: {
      x: -50,
      opacity: 0,
      transition: {
        duration: 0.4,
        ease: [0.4, 0, 0.2, 1],
      },
    },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.4, 0, 0.2, 1],
        delay: 0.3,
      },
    },
  };

  // Determine the animation state for training
  const getTrainingAnimationState = () => {
    if (isAnimating && activeSection === "training") return "expanded";
    return "default";
  };

  // Determine the animation state for construction
  const getConstructionAnimationState = () => {
    if (isAnimating && activeSection === "construction") return "expanded";
    return "default";
  };

  const textVariants = {
    hidden: {
      x: 50,
      opacity: 0,
      transition: {
        duration: 0.4,
        ease: [0.4, 0, 0.2, 1],
      },
    },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.4, 0, 0.2, 1],
        delay: 0.3,
      },
    },
  };

  return (
    <motion.div
      className="flex flex-col md:flex-row h-screen w-full relative overflow-hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-full z-10">
        <Image
          src={home}
          alt="Background"
          fill
          className="object-cover opacity-50"
          priority
        />
        <div className="absolute inset-0 bg-transparent mix-blend-multiply"></div>
      </div>

      {/* Training Section */}
      <motion.div
        className={`w-full md:w-1/2 h-full md:h-full flex flex-col items-center justify-center relative p-6 sm:p-8 md:p-8 group cursor-pointer overflow-hidden bg-[rgba(10,140,202,0.7)] z-40 ${
          activeSection === "construction" ? "hidden" : ""
        }`}
        variants={isMobile ? trainingVariants.mobile : trainingVariants.desktop}
        animate={getTrainingAnimationState()}
        initial="default"
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        onClick={() => handleSectionClick("training", "/training")}
      >
        <div className="w-full max-w-3xl mx-auto flex items-center justify-center">
          <motion.div
            className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-8"
            layout="preserve-aspect"
            transition={{ duration: 1.2, ease: [0.43, 0.13, 0.23, 0.96] }}
          >
            <motion.div
              className="flex-shrink-0"
              layout="preserve-aspect"
              transition={{ duration: 1.2, ease: [0.43, 0.13, 0.23, 0.96] }}
            >
              <Image
                src={Training_logo}
                alt="Training Icon"
                width={180}
                height={180}
                className="w-[140px] h-[140px] sm:w-[160px] sm:h-[160px] lg:w-[180px] lg:h-[180px] object-contain"
                priority
              />
            </motion.div>
            <motion.div
              className={`${
                isAnimating && activeSection === "training" ? "block" : "hidden"
              }`}
              variants={textVariants}
              initial="hidden"
              animate={
                isAnimating && activeSection === "training"
                  ? "visible"
                  : "hidden"
              }
            >
              <motion.h1 className="text-white text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold tracking-wider text-center lg:text-left">
                Asia Venture <span className="block">Safety Training </span>
              </motion.h1>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {/* Construction Section */}
      <motion.div
        className={`w-full md:w-1/2 h-full md:h-full flex flex-col items-center justify-center p-6 sm:p-8 md:p-8 group z-40 cursor-pointer overflow-hidden relative md:absolute md:right-0 md:top-0 md:bottom-0 ${
          activeSection === "training" ? "hidden" : ""
        }`}
        style={{
          backgroundColor: "rgba(244, 141, 32, 0.7)",
        }}
        variants={
          isMobile ? constructionVariants.mobile : constructionVariants.desktop
        }
        animate={getConstructionAnimationState()}
        initial="default"
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        onClick={() => handleSectionClick("construction", "/construction")}
      >
        <div className="w-full max-w-3xl mx-auto flex items-center justify-center">
          <motion.div
            className="flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-8"
            layout="preserve-aspect"
            transition={{ duration: 1.2, ease: [0.43, 0.13, 0.23, 0.96] }}
          >
            <motion.div
              className="flex-shrink-0"
              layout="preserve-aspect"
              transition={{ duration: 1.2, ease: [0.43, 0.13, 0.23, 0.96] }}
            >
              <Image
                src={Construction_logo}
                alt="Construction Icon"
                width={200}
                height={200}
                className="w-[150px] h-[150px] sm:w-[170px] sm:h-[170px] lg:w-[200px] lg:h-[200px] object-contain"
                priority
              />
            </motion.div>
            <motion.div
              className={`${
                isAnimating && activeSection === "construction"
                  ? "block"
                  : "hidden"
              }`}
              variants={constructionTextVariants}
              initial="hidden"
              animate={
                isAnimating && activeSection === "construction"
                  ? "visible"
                  : "hidden"
              }
            >
              <motion.h1 className="text-white text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold tracking-wider text-center lg:text-left">
                Asia Venture <span className="block">Construction </span>
              </motion.h1>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      {showLoading && (
        <div className="absolute inset-0 flex items-end justify-center z-20 bottom-20 sm:bottom-32 md:bottom-40">
          <div className="animate-spin rounded-full h-8 w-8 sm:h-10 sm:w-10 border-b-4 border-black mb-4"></div>
        </div>
      )}

      {/* Brand Marquee */}
      <motion.div
        className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-0 w-full z-50 hidden sm:block"
        transition={{ duration: 1.2, ease: [0.43, 0.13, 0.23, 0.96] }}
        layout="preserve-aspect"
      >
        <BrandMarquee cmsClients={cmsClients} />
      </motion.div>
    </motion.div>
  );
}
