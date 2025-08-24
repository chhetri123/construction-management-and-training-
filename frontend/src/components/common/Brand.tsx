import Image from "next/image";
import { cn } from "@/lib/utils";
import { getImageUrl } from "@/lib/utils";

const BrandMarquee = ({
  className,
  cmsClients,
}: {
  className?: string;
  cmsClients: string[];
}) => {
  return (
    <>
      {cmsClients && cmsClients.length > 0 && (
        <div className={cn("marquee", className)}>
          <div className="marquee-content">
            {[...cmsClients, ...cmsClients].map((logo, index) => {
              return (
                <div key={index} className="flex items-center justify-center">
                  <Image
                    src={(getImageUrl(logo) as string) || ""}
                    alt={`Brand ${index + 1}`}
                    width={150}
                    height={150}
                    className="object-contain"
                  />
                </div>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
};

export default BrandMarquee;
