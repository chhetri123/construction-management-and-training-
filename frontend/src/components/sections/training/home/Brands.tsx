import BrandMarquee from "@/components/common/Brand";

const Brands = ({ clientsData }: { clientsData: string[] }) => {
  return (
    <section className="w-full bg-black-100 py-10 px-4">
      <div className="xl:pl-4 text-white flex flex-col gap-6 md:flex-row md:gap-4 max-w-7xl mx-auto justify-center items-center">
        <h2 className="heading-text max-w-sm">
          A few of our exceptional clients
        </h2>

        {clientsData.length > 0 && (
          <BrandMarquee
            className="brand_section_marquee"
            cmsClients={clientsData}
          />
        )}
      </div>
    </section>
  );
};

export default Brands;
