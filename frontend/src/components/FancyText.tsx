import type { ReactNode } from "react";

const FancyText = ({
  children,
  from,
  to,
  style,
}: {
  children: ReactNode;
  from: string;
  to: string;
  style?: string;
}) => {
  return (
    <p className={`text-transparent bg-clip-text bg-linear-to-r ${from} ${to} ${style}`}>
      {children}
    </p>
  );
};

export default FancyText;
