const StyledTitle = ({ title }: { title: string }) => {
  return (
    <h1 className="flex items-center gap-3 text-secondary font-medium text-base capitalize leading-snug">
      <span className="block w-4 h-[1.5px] bg-secondary"></span>
      {title}
    </h1>
  );
};

export default StyledTitle;
