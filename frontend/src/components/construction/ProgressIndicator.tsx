import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { ChevronLeft } from "lucide-react";
interface ProgressIndicatorProps {
  steps: number;
  currentStep: number;
  formValues: Record<string, string>;
  setCurrentStep: (step: number) => void;
}

export const ProgressIndicator = ({
  steps,
  currentStep,
  formValues,
  setCurrentStep,
}: ProgressIndicatorProps) => {
  const filledSteps =
    Object.values(formValues).filter((value) => {
      if (Array.isArray(value) && value.length > 0) {
        return true;
      }
      if (typeof value === "string" && value !== "") {
        return true;
      }
      if (typeof value === "number" && value !== 0) {
        return true;
      }
      return false;
    }).length - 1;

  const remainingSteps = steps - filledSteps;
  return (
    <div className="flex flex-col gap-8 xl:gap-14 items-center py-4 xl:py-16  ">
      <button
        className="p-3 hover:bg-gray-100 rounded-full transition-colors bg-gray-200 flex justify-center items-center"
        onClick={() => setCurrentStep(currentStep - 1)}
        disabled={currentStep === 0}
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <div className="w-24 relative hidden md:block">
        <div className="relative">
          <AnimatePresence>
            {Array.from({ length: filledSteps }, (_, index) => (
              <motion.div
                key={`filled-${index}`}
                initial={{ y: 24 * (index + remainingSteps), opacity: 0 }}
                animate={{ y: 24 * index, opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute left-1/2 transform -translate-x-1/2"
              >
                <div className="w-3 h-3 rounded-full bg-[#1a365d]" />
              </motion.div>
            ))}
          </AnimatePresence>

          {filledSteps < steps && (
            <div className="relative">
              <motion.div
                className="absolute left-1/2 transform -translate-x-1/2"
                initial={{ y: 32 * filledSteps }}
                animate={{ y: 24 * filledSteps }}
                transition={{ duration: 0.5 }}
              >
                <div className="w-5 h-5 rounded-full border-2 border-[#1a365d] flex items-center justify-center">
                  <div className="w-3 h-3 rounded-full bg-[#1a365d]" />
                </div>

                <motion.div
                  className="absolute top-4 left-1/2 w-[2px] bg-gradient-to-b from-[#1a365d] to-[#EBEBEB] transform -translate-x-1/2"
                  initial={{ height: 0 }}
                  animate={{ height: "90px" }}
                  transition={{
                    duration: 0.8,
                    ease: "easeInOut",
                  }}
                />
              </motion.div>
            </div>
          )}
        </div>

        <div className="relative mt-20">
          <AnimatePresence>
            {Array.from({ length: remainingSteps }, (_, index) => (
              <motion.div
                key={`remaining-${index}`}
                initial={{
                  y: 24 * (filledSteps + index + 1),
                  opacity: 0,
                  scale: 0.8,
                }}
                animate={{
                  y: 24 * (filledSteps + index + 1),
                  opacity: 1,
                  scale: 1,
                }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.1, // Sequential delay for each dot
                  ease: "easeOut",
                }}
                className="absolute left-1/2 transform -translate-x-1/2"
              >
                <div className="w-3 h-3 rounded-full bg-gray-300" />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
