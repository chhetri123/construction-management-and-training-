"use client";

interface Section {
  id: string;
  title: string;
  content: string;
  bulletPoints?: string[];
  additionalContent?: string;
}

interface PrivacyPolicyClientProps {
  sections: Section[];
  cmsContent?: string;
  lastUpdated?: string;
}

const PrivacyPolicyClient = ({
  sections,
  cmsContent,
  lastUpdated,
}: PrivacyPolicyClientProps) => {
  if (cmsContent && cmsContent.trim()) {
    return (
      <div className="w-full md:px-10">
        {lastUpdated && (
          <p className="text-sm text-black-60 mb-8">
            Last updated: {lastUpdated}
          </p>
        )}
        <div
          className="space-y-6 text-[#64748B] leading-relaxed text-base"
          dangerouslySetInnerHTML={{ __html: cmsContent }}
        />
      </div>
    );
  }

  // Fallback to static sections
  return (
    <div className="w-full md:px-10">
      <div className="space-y-12">
        {sections.map((section) => (
          <div key={section.id} id={section.id} className="scroll-mt-2">
            <h3 className="text-xl font-semibold mb-2 text-[#1E293B]">
              {section.title}
            </h3>
            <div className="text-[#64748B] leading-relaxed text-base space-y-2">
              <p>{section.content}</p>
              {section.bulletPoints && (
                <ul className="list-disc pl-6 space-y-2">
                  {section.bulletPoints.map((point, index) => (
                    <li key={index}>{point}</li>
                  ))}
                </ul>
              )}
              {section.additionalContent && (
                <p
                  dangerouslySetInnerHTML={{
                    __html: section.additionalContent,
                  }}
                />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PrivacyPolicyClient;
