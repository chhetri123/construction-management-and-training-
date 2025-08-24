import Image from "next/image";
import Carousel from "@/components/ui/Carousel";
import { getGalleryData } from "@/service/cms.service";
import { getImageUrl } from "@/lib/utils";

export default async function GallaryPage() {
  const cmsGallery = await getGalleryData();
  return (
    <>
      <section className="relative max-w-[1300px] xl:mx-auto">
        <div className="absolute top-0 left-0 w-full h-full ">
          {cmsGallery?.titleImage && (
            <Image
              src={getImageUrl(cmsGallery?.titleImage) as string}
              alt="gallary-hero"
              width={3000}
              height={3000}
              className="w-full h-full object-cover"
            />
          )}
        </div>
        <div className="relative z-10 flex justify-center items-center h-[340px] lg:h-[610px] max-w-xl mx-auto pt-16 md:pt-24  lg:pt-40">
          <h2 className="heading-text text-black leading-snug w-[280px] md:w-[300px] lg:w-full text-center font-extrabold mt-10">
            Capturing the moments that shape education, training, and impact .
          </h2>
        </div>
      </section>
      <section className="w-full flex flex-col gap-10 overflow-hidden py-10">
        <div className="flex items-start w-full section-width">
          <h1 className="heading-text text-black leading-snug text-2xl lg:text-3xl font-extrabold uppercase">
            Training <span className="text-secondary">Programs</span>
          </h1>
        </div>
        <Carousel className="max-w-full hidden md:block">
          {cmsGallery?.training &&
            cmsGallery?.training.length > 0 &&
            cmsGallery?.training.map((img, idx) => (
              <div
                key={idx}
                className="flex-shrink-0 w-72 h-72 rounded-2xl overflow-hidden"
              >
                {(img as string) && (
                  <Image
                    src={getImageUrl(img) as string}
                    alt={`gallery-img-${idx}`}
                    width={500}
                    height={500}
                    className="object-cover w-full h-full aspect-[687.91/386.00] shadow-lg"
                  />
                )}
              </div>
            ))}
        </Carousel>
        <div className="grid grid-cols-3 gap-6 section-width md:hidden">
          {cmsGallery?.training &&
            cmsGallery?.training.length > 0 &&
            cmsGallery?.training.map((img, idx) => (
              <div
                key={idx}
                className={`flex-shrink-0 rounded-lg overflow-hidden`}
              >
                {(img as string) && (
                  <Image
                    src={getImageUrl(img) as string}
                    alt={`gallery-img-${idx}`}
                    width={500}
                    height={500}
                    className="object-cover w-full h-full aspect-[105.98/102.46] shadow-lg"
                  />
                )}
              </div>
            ))}
        </div>
      </section>

      <section className="w-full flex flex-col gap-10 overflow-hidden py-10">
        <div className="flex items-start w-full section-width">
          <h1 className="heading-text text-black leading-snug text-2xl lg:text-3xl font-extrabold uppercase">
            Construction <span className="text-secondary"> Services</span>
          </h1>
        </div>

        <Carousel className="max-w-full hidden md:block">
          {cmsGallery?.construction &&
            cmsGallery?.construction.length > 0 &&
            cmsGallery?.construction.map((img, idx) => (
              <div
                key={idx}
                className="flex-shrink-0 w-72 h-72 rounded-2xl overflow-hidden"
              >
                {(img as string) && (
                  <Image
                    src={getImageUrl(img) as string}
                    alt={`gallery-img-${idx}`}
                    width={500}
                    height={500}
                    className="object-cover w-full h-full shadow-lg"
                  />
                )}
              </div>
            ))}
        </Carousel>
        <div className="grid grid-cols-3 gap-6 section-width md:hidden">
          {cmsGallery?.construction &&
            cmsGallery?.construction.length > 0 &&
            cmsGallery?.construction.map((img, idx) => (
              <div
                key={idx}
                className={`flex-shrink-0 rounded-lg overflow-hidden`}
              >
                {(img as string) && (
                  <Image
                    src={getImageUrl(img) as string}
                    alt={`gallery-img-${idx}`}
                    width={500}
                    height={500}
                    className="object-cover w-full h-full aspect-[105.98/102.46] shadow-lg"
                  />
                )}
              </div>
            ))}
        </div>
      </section>
    </>
  );
}
