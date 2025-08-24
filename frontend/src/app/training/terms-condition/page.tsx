import { getTermsAndConditionsData } from "@/service/cms.service";
import TermsCondition from "@/components/terms/TermsCondition";

export default async function TermsConditionPage() {
  let lastUpdated = "2025-05-29";
  let title = "Terms & Conditions";
  let cmsContent = "";

  try {
    const termsData = await getTermsAndConditionsData();
    if (termsData && termsData.isActive) {
      title = termsData.title || title;
      lastUpdated = new Date(termsData.lastUpdated).toLocaleDateString("en-CA"); // YYYY-MM-DD format
      cmsContent = termsData.content;
    }
  } catch (error) {
    console.error("Failed to fetch Terms and Conditions data:", error);
  }

  return (
    <>
      <section className="section-width py-10 flex flex-col gap-10 md:gap-16">
        <div>
          <h1 className="heading-text text-3xl md:text-4xl text-black leading-snug font-extrabold text-center">
            <span className="text-secondary">Terms </span> &{" "}
            <span className="text-secondary">Conditions</span>
          </h1>
        </div>

        <TermsCondition lastUpdated={lastUpdated} cmsContent={cmsContent} />
      </section>
    </>
  );
}
