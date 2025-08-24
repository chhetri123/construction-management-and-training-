import { MailIcon, CallIcon, LocationIcon } from "@/assets/icons";
import ContactUsImage from "@/assets/training/contact/contact_img.png";
import Image from "next/image";
import { getContactUsData } from "@/service/cms.service";
import ContactForm from "@/components/contact/ContactForm";

export default async function ContactUsPage() {
  let contactData: any[] = [];

  try {
    const cmsData = await getContactUsData();

    contactData = [
      {
        icon: CallIcon,
        title: "Call Support Center ",
        text: cmsData?.phone1 || "",
        text2: cmsData?.phone2 || "",
      },
      {
        icon: MailIcon,
        title: "Write to Us",
        text: cmsData?.email1 || "",
        text2: cmsData?.email2 || "",
      },
      {
        icon: LocationIcon,
        title: "Visit Us",
        text: cmsData?.location || "",
      },
    ];
  } catch (error) {
    console.error("Failed to fetch contact us data:", error);
  }

  return (
    <>
      <section className="contact_hero_section">
        <div className="section-width flex flex-col justify-center h-full">
          <h2 className="text-4xl font-bold">Contact Us</h2>
        </div>
      </section>

      <section className="section-width grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 py-20">
        {contactData.map((item, index) => (
          <div
            key={index}
            className="rounded-2xl border-[.1px] border-[#FFAC56] p-8 flex flex-col gap-6 w-full lg:max-w-2xl mx-auto shadow-md flex-1"
          >
            <div className="flex gap-6 flex-col">
              <item.icon className="w-16 h-16 flex-shrink-0" />
              <div>
                <span className="heading-text text-2xl text-black leading-snug font-medium uppercase">
                  {item.title.split(" ")[0]}{" "}
                  <span className="text-secondary">
                    {item.title.split(" ").slice(1).join(" ")}
                  </span>
                </span>
              </div>
            </div>
            <p className="paragraph-text sm:text-sm font-medium flex flex-col gap-1 text-black-60">
              {item.text}
              {item.text2 && <span>{item.text2}</span>}
            </p>
          </div>
        ))}
      </section>

      <section className="section-width py-20 flex flex-col lg:flex-row gap-10 justify-between items-center">
        <div className="flex flex-col gap-6 w-full lg:min-w-2xl">
          <div className="flex flex-col gap-6">
            <h2 className="heading-text text-4xl text-black leading-snug font-extrabold">
              Ready to get started?{" "}
              <span className="text-secondary block">Let's chat</span>
            </h2>
            <p className="paragraph-text sm:text-sm font-medium flex flex-col gap-1 text-black-60">
              Fill out the form below, and a member of our team will get back to
              you as soon as possible.
            </p>
          </div>

          <ContactForm />
        </div>
        <div className="flex flex-col gap-6 h-auto">
          <Image src={ContactUsImage} alt="contact-us" className="w-full" />
        </div>
      </section>
    </>
  );
}
