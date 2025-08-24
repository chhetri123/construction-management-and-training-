"use client";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { ChevronDown, ChevronUp } from "lucide-react";
import * as Accordion from "@radix-ui/react-accordion";
import { ChevronDownIcon } from "@radix-ui/react-icons";
import { CalendarIcon, CertificateIcon, ModeIcon } from "@/assets/icons";

interface SyllabusUnit {
  title: string;
  topics: string[];
}

interface CourseOverviewProps {
  overview: string;
  benefits: string;
  syllabus: SyllabusUnit[];
  features: {
    duration: string;
    language: string[];
    isCertificateProvided: boolean;
  };
}

export const CourseOverview = ({
  overview,
  benefits,
  syllabus,
  features,
}: CourseOverviewProps) => {
  const [activeTab, setActiveTab] = useState(1);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showReadMore, setShowReadMore] = useState(false);
  const textRef = useRef<HTMLParagraphElement>(null);

  const tabs = [
    { id: 1, name: "Course Overview", ref: "overview" },
    { id: 2, name: "Benefits", ref: "benefits" },
    { id: 3, name: "Syllabus", ref: "syllabus" },
  ];

  const scrollToSection = (ref: string) => {
    const element = document.getElementById(ref);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  useEffect(() => {
    if (textRef.current) {
      const lineHeight = parseInt(
        window.getComputedStyle(textRef.current).lineHeight
      );
      const height = textRef.current.scrollHeight;
      const lines = height / lineHeight;
      setShowReadMore(lines > 8);
    }
  }, [overview]);

  const processContent = (htmlContent: string) => {
    return htmlContent.replace(
      /<pre>(.*?)<\/pre>/g,
      (match, code) => `<pre class="code-block"><code>${code}</code></pre>`
    );
  };

  return (
    <div className="flex flex-col md:gap-8 lg:max-w-2xl xl:max-w-7xl flex-1">
      <div className="mb-4 md:mb-12">
        <div className="flex flex-wrap gap-4">
          {tabs.map((tab) => (
            <Button
              variant="secondary"
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id);
                scrollToSection(tab.ref);
              }}
              className={`px-6 py-3 rounded-full transition-colors ${
                activeTab === tab.id
                  ? "bg-yellow"
                  : "bg-transparent border border-black-60"
              }`}
            >
              {tab.name}
            </Button>
          ))}
        </div>
      </div>

      <div id="overview" className="mb-12" ref={textRef}>
        <h2 className="text-2xl font-bold md:mb-6 text-black-brand">
          Course Overview
        </h2>
        <div
          className={`relative ${
            !isExpanded && "max-h-[200px] overflow-hidden"
          }`}
        >
          <div className="prose_course max-w-none">
            <div
              dangerouslySetInnerHTML={{
                __html: processContent(overview),
              }}
            />
          </div>
          {!isExpanded && showReadMore && (
            <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent" />
          )}
        </div>
        {showReadMore && (
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 text-primary mt-4 hover:underline"
          >
            {isExpanded ? (
              <>
                Read Less <ChevronUp className="w-4 h-4" />
              </>
            ) : (
              <>
                Read More <ChevronDown className="w-4 h-4" />
              </>
            )}
          </button>
        )}
      </div>

      <div className="mb-12">
        <h2 className="text-2xl font-bold mb-4 md:mb-6 text-black-brand">
          Course Features
        </h2>
        <div className="grid grid-cols-1 gap-2 md:gap-6">
          <div className="flex items-center gap-4 bg-white">
            <CalendarIcon className="w-5 h-5 text-black-60" stroke="black" />
            <h5 className="text-sm text-black-80 font-medium">Duration</h5>
            <p className="font-normal text-black-60">{features.duration}</p>
          </div>
          <div className="flex items-center gap-4 bg-white">
            <ModeIcon className="w-5 h-5 text-black-60" stroke="black" />
            <h5 className="text-sm text-black-80 font-medium">Language</h5>
            <p className="font-normal text-black-60">
              {features.language.join(", ")}
            </p>
          </div>
          <div className="flex items-center gap-4 bg-white">
            <CertificateIcon className="w-5 h-5 text-black-60" stroke="black" />
            <h5 className="text-sm text-black-80 font-medium">Certificate</h5>
            <p className="font-normal text-black-60">
              {features.isCertificateProvided ? "Yes" : "No"}
            </p>
          </div>
        </div>
      </div>

      <div id="benefits" className="mb-8 md:mb-12">
        <h2 className="text-2xl font-bold mb-4 md:mb-6 text-black-brand">
          Benefits
        </h2>
        <div className="prose_course max-w-none">
          <div
            dangerouslySetInnerHTML={{
              __html: processContent(benefits),
            }}
          />
        </div>
      </div>

      <div id="syllabus">
        <h2 className="text-2xl font-bold mb-6 text-black-brand">Syllabus</h2>
        <Accordion.Root
          type="single"
          defaultValue="0"
          className="space-y-4"
          collapsible
        >
          {syllabus.map((unit, index) => (
            <Accordion.Item
              key={index}
              value={index.toString()}
              className="border border-black-20 rounded-xl overflow-hidden bg-[#EEF4F8] transition-all duration-300"
            >
              <Accordion.Trigger className="group flex items-center justify-between w-full p-6 text-left hover:bg-[#EEF4F4]">
                <div>
                  <p className="text-primary text-base font-medium mb-1">
                    Unit {index + 1}
                  </p>
                  <p className="font-bold">{unit.title}</p>
                </div>
                <ChevronDownIcon className="w-7 h-7 text-black-60 transform transition-transform duration-300 group-data-[state=open]:rotate-180" />
              </Accordion.Trigger>
              <Accordion.Content className="accordion-content">
                <div className="px-6 pb-3 bg-black-5">
                  <ul className="space-y-2 text-black-80">
                    {unit.topics.map((topic, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-black-80" />
                        {topic}
                      </li>
                    ))}
                  </ul>
                </div>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </div>
  );
};
