import Image from "next/image";
import Loading from "@/assets/loading_animation.gif";

export default function LoadingUI() {
  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <Image src={Loading} alt="Loading" width={100} height={100} />
    </div>
  );
}
