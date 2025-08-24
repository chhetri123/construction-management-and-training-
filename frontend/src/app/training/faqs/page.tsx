import { getFAQsData } from "@/service/cms.service";
import { FAQ } from "@/types/cms.types";
import FAQClient from "@/components/faqs/FAQ";

export default async function FaqPage() {
  let faqsData: FAQ[] = [];
  let title = "Frequently Asked Questions";

  try {
    const cmsData = await getFAQsData();

    faqsData = cmsData?.faqs?.length > 0 ? cmsData?.faqs : [];
    title = cmsData?.title || title;
  } catch (error) {
    console.error("Failed to fetch FAQs data:", error);
  }

  return (
    <section className="section-width py-10 flex flex-col gap-16">
      <div>
        <h1 className="heading-text text-4xl text-black leading-snug font-extrabold text-center">
          <span className="text-secondary">FAQ</span>
          <span className="text-primary block">{title}</span>
        </h1>
      </div>

      {faqsData.length > 0 ? (
        <FAQClient faqsData={faqsData} />
      ) : (
        <div className="text-center text-2xl font-bold">No FAQs found</div>
      )}
    </section>
  );
}
