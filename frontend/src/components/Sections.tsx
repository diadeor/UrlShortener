const Section = ({ title, desc }: { title: string; desc: string }) => {
  return (
    <div className="section w-full flex flex-col gap-2">
      <h1 className="font-bold text-xl text-left">{title}</h1>
      <p>{desc}</p>
    </div>
  );
};

export default Section;
