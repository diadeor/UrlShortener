import type { ReactNode } from "react";

const Button = ({
  children,
  link,
  style,
}: {
  children: ReactNode;
  link?: string;
  style?: string;
}) => {
  return (
    <a href={link} className="flex flex-col">
      <button
        className={`bg-(--foreground-color2) text-white px-5 py-2 rounded-md font-bold text-md transition-all duration-200 hover:scale-105 cursor-pointer ${style}`}
      >
        {children}
      </button>
    </a>
  );
};

export default Button;
