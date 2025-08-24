"use client";

import { useState, useEffect } from "react";
import styles from "@/styles/styles.module.css";

interface Section {
  id: string;
  title: string;
  content: string;
}

interface TermsConditionClientProps {
  lastUpdated: string;
  cmsContent?: string;
}

const TermsConditionClient = ({
  lastUpdated,
  cmsContent,
}: TermsConditionClientProps) => {
  const [activeSection, setActiveSection] = useState("");
  const [extractedSections, setExtractedSections] = useState<Section[]>([]);
  const [processedContent, setProcessedContent] = useState("");

  useEffect(() => {
    if (cmsContent && cmsContent.trim()) {
      const parser = new DOMParser();
      const doc = parser.parseFromString(cmsContent, "text/html");
      const h3Elements = doc.querySelectorAll("h3");
      const newSections: Section[] = [];

      h3Elements.forEach((h3, index) => {
        const title = h3.textContent?.trim() || "";
        const id = title
          .toLowerCase()
          .replace(/\s+/g, "-")
          .replace(/[^a-z0-9-]/g, "");

        h3.id = id;

        let content = h3.outerHTML;
        let currentElement = h3.nextElementSibling;
        const nextH3 = h3Elements[index + 1];

        while (currentElement && currentElement !== nextH3) {
          content += currentElement.outerHTML || "";
          currentElement = currentElement.nextElementSibling;
        }

        if (title) {
          newSections.push({
            id,
            title,
            content,
          });
        }
      });

      setExtractedSections(newSections);
      setProcessedContent(doc.body.innerHTML);
      setActiveSection(newSections[0]?.id || "");
    } else {
      setActiveSection("introduction");
    }
  }, [cmsContent]);

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  if (cmsContent && cmsContent.trim() && extractedSections.length > 0) {
    return (
      <div className="flex gap-10">
        <div className="w-72 flex-shrink-0 flex-col gap-6 hidden md:flex">
          <p className="text-sm text-black-60">Last updated: {lastUpdated}</p>
          <div className="sticky top-20">
            <nav className={styles.sidebarNav}>
              {extractedSections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`${styles.sidebarButton} ${
                    activeSection === section.id ? styles.active : ""
                  } w-full text-left py-4 text-[#64748B] hover:text-[#FF8A00] transition-colors border-b border-black-20`}
                >
                  {section.title}
                </button>
              ))}
            </nav>
          </div>
        </div>

        <div className="flex-1">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-bold mb-10 text-[#1E293B] hidden md:block">
              Terms and Condition
            </h2>

            <div
              className={`${styles.termsContent} space-y-6 text-[#64748B] leading-relaxed text-base`}
              dangerouslySetInnerHTML={{ __html: processedContent }}
            />
          </div>
        </div>
      </div>
    );
  }

  if (cmsContent && cmsContent.trim()) {
    return (
      <div className="w-full">
        <div className="mb-6">
          <p className="text-sm text-black-60">Last updated: {lastUpdated}</p>
        </div>
        <div
          className="space-y-6 text-[#64748B] leading-relaxed text-base max-w-4xl"
          dangerouslySetInnerHTML={{ __html: cmsContent }}
        />
      </div>
    );
  }

  return (
    <div className="flex gap-10">
      <p>No content found</p>
    </div>
  );
};

export default TermsConditionClient;
