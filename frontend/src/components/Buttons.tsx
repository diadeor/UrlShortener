import type { ReactNode } from "react";

const Button = ({
  children,
  link,
  style,
  parentStyle,
  onClickFunc,
}: {
  children: ReactNode;
  link?: string;
  style?: string;
  parentStyle?: string;
  onClickFunc?: Function;
}) => {
  return (
    <a href={link} className={`${parentStyle} flex flex-col`}>
      <button
        className={`bg-(--foreground-color2) w-auto text-white px-5 py-2 rounded-md font-bold text-md transition-all duration-200 hover:scale-105 cursor-pointer ${style}`}
        onClick={(e) => onClickFunc && onClickFunc(e)}
      >
        {children}
      </button>
    </a>
  );
};

export default Button;
