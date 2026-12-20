import { clsx } from "clsx";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  variant: "category" | "price";
};

export const FeeTableCell = (props: Props) => {
  const { children, variant } = props;

  return (
    <td
      width={variant === "category" ? "34%" : "33%"}
      className={clsx(
        "text-center px-6 py-4",
        variant === "category"
          ? "text-gray-700 leading-tight md:text-lg"
          : "whitespace-nowrap font-bold",
      )}
    >
      {children}
    </td>
  );
};
