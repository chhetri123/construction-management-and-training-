import Image from "next/image";
import QuoteIcon from "@/assets/quote.svg";
import { getImageUrl } from "@/lib/utils";

interface TestimonialCardProps {
  name: string;
  designation: string;
  message: string;
  image: string;
}

const TestimonialCard = ({
  name,
  designation,
  message,
  image,
}: TestimonialCardProps) => {
  return (
    <div className="w-[340px] sm:w-[380px] md:w-[450px] bg-white rounded-4xl p-4 sm:p-6 md:p-8 testimonials_card border border-black-20">
      <div className="w-9 sm:w-12 h-9 sm:h-12">
        <Image
          src={QuoteIcon}
          alt="quote"
          width={48}
          height={48}
          className="w-full h-full  object-contain"
        />
      </div>

      <p className="paragraph-text !font-light mt-4 sm:mt-6 line-clamp-4 sm:line-clamp-5">
        {message}
      </p>
      <div className="flex items-center gap-4 mt-8">
        <div className="w-12 h-12 rounded-full overflow-hidden">
          <Image
            src={getImageUrl(image) as string}
            alt={name}
            width={48}
            height={48}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h4 className="font-bold text-black">{name}</h4>
          <p className="text-sm text-black-60">{designation}</p>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
