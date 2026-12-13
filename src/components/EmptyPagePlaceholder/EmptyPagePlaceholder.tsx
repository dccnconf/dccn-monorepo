import { usePath } from "@components/ConferenceContext";
import type { ReactNode } from "react";
export const EmptyPagePlaceholder = ({
  imageName,
  imageAlt,
  children,
  scale = "1/2",
}: {
  imageName: string;
  imageAlt: string;
  children: ReactNode;
  scale?: "2/5" | "1/2";
}) => {
  const path = usePath();
  return (
    <div className="flex flex-col items-center justify-center my-12 h-screen lg:flex-row lg:my-0">
      <div className={`mx-auto lg:mx-10 w-1/2 ${scale === "1/2" ? "lg:w-1/2" : "lg:w-2/5"}`}>
        <img src={path(`/images/${imageName}`)} alt={imageAlt} />
      </div>
      <div className="mt-10 lg:mt-0 text-center lg:text-left">{children}</div>
    </div>
  );
};
