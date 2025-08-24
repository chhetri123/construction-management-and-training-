const Title = ({ title }: { title: string }) => {
  return (
    <p className="flex items-center justify-between gap-2 text-lg text-black w-fit">
      <span className="text-gray-400 h-2 w-2 bg-black-20"></span>
      {title}
      <span className="text-gray-400 h-2 w-2 bg-black-40"></span>
    </p>
  );
};

export default Title;
