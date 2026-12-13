import { clsx } from "clsx";
import { Flex } from "@shared/ui/Flex";
import type { ReactNode } from "react";
import { usePath } from "@ui/ConferenceContext";

type Props = {
  imageName: string;
  imageAlt: string;
  children: ReactNode;
  scale?: "2/5" | "1/2";
};

export const EmptyPagePlaceholder = ({ imageName, imageAlt, children, scale = "1/2" }: Props) => {
  const path = usePath();
  return (
    <Flex
      direction="column"
      align="center"
      justify="center"
      className="my-12 h-screen lg:flex-row lg:my-0"
    >
      <div className={clsx("mx-auto lg:mx-10 w-1/2", scale === "1/2" ? "lg:w-1/2" : "lg:w-2/5")}>
        <img src={path(`/images/${imageName}`)} alt={imageAlt} />
      </div>
      <div className="mt-10 lg:mt-0 text-center lg:text-left">{children}</div>
    </Flex>
  );
};
