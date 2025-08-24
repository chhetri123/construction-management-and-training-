import { getPoliciesData } from "@/service/cms.service";
import PrivacyPolicyClient from "@/components/privacy/PrivacyPolicy";

const sections = [
  {
    id: "our-privacy-practices",
    title: "Our Privacy Practices",
    content: `Asia Venture Company ("we", "our", or "us") is committed to protecting your personal data and respecting your privacy. This Privacy Policy outlines how we collect, use, store, and disclose personal information provided to us through our website, applications, or direct business interactions.`,
  },
  {
    id: "what-information-we-collect",
    title: "What Information We Collect About You",
    content: `We may collect the following types of information from clients, site visitors, or business partners:`,
    bulletPoints: [
      "Personal Identification Information: name, email address, phone number, job title, company name.",
      "Project-Related Information: location, site specifications, service requirements, and documents.",
      "Website Usage Data: IP address, browser type, device information, and page visit statistics.",
    ],
    additionalContent:
      "We only collect data necessary to provide our construction-related services and improve our customer experience.",
  },
  {
    id: "how-we-use-information",
    title: "How We Use Your Information",
    content: "We use the information we collect for the following purposes:",
    bulletPoints: [
      "To communicate with you about inquiries, quotes, and contracts.",
      "To plan and deliver construction services efficiently.",
      "To maintain internal records, invoices, and documentation.",
      "To improve our services and website performance.",
      "To comply with legal obligations in Hong Kong and other jurisdictions.",
    ],
    additionalContent:
      "We do not sell or share your personal information for marketing purposes.",
  },
  {
    id: "data-storage-security",
    title: "Data Storage And Security",
    content: `Your data is stored on secure servers and is accessible only to authorized personnel. We implement industry-standard security measures to protect your data from unauthorized access, loss, or misuse. However, no system can guarantee 100% security, and you acknowledge the associated risks when submitting data online.`,
  },
  {
    id: "sharing-information",
    title: "Sharing Of Information",
    content: `We may share your information with trusted third parties who assist us in delivering services (such as subcontractors or IT providers), but only under strict confidentiality agreements. We may also disclose information if required by law, court order, or governmental regulation.`,
  },
  {
    id: "your-rights",
    title: "Your Rights",
    content:
      "Under Hong Kong's Personal Data (Privacy) Ordinance (PDPO), you have the right to:",
    bulletPoints: [
      "Request access to your personal data.",
      "Request correction of inaccurate or outdated data.",
      "Withdraw consent to the use of your data at any time.",
    ],
    additionalContent: `To exercise these rights, please contact us at: <span className="text-secondary"> privacy@asiaventure.com.hk</span>`,
  },
];

export default async function PrivacyPolicyPage() {
  let title = "Privacy Policy";
  let content = "";
  let lastUpdated = "";

  try {
    const policiesData = await getPoliciesData();

    if (policiesData && policiesData.isActive) {
      title = policiesData.title || title;
      content = policiesData.content;
      lastUpdated = new Date(policiesData.lastUpdated).toLocaleDateString(
        "en-CA"
      );
    }
  } catch (error) {
    console.error("Failed to fetch Privacy Policy data:", error);
    // Use fallback data
  }

  return (
    <>
      <section className="section-width py-10 flex flex-col gap-10 md:gap-16">
        <div>
          <h1 className="heading-text text-4xl text-black leading-snug font-extrabold text-center">
            <span className="text-secondary">Privacy</span> Policy
          </h1>
        </div>

        <PrivacyPolicyClient
          sections={sections}
          cmsContent={content}
          lastUpdated={lastUpdated}
        />
      </section>
    </>
  );
}
