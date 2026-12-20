import { clsx } from "clsx";
import { Flex } from "@shared/ui/Flex";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { ReactNode } from "react";
import {
  faAddressCard,
  faCoffee,
  faComment,
  faDoorOpen,
  faFlag,
  faFlagCheckered,
  faGraduationCap,
} from "@fortawesome/free-solid-svg-icons";

type Props = { type: keyof typeof icons; children: ReactNode };

const icons = {
  opening: faDoorOpen,
  session: faFlag,
  break: faCoffee,
  lecture: faGraduationCap,
  closing: faFlagCheckered,
  welcomeSpeech: faComment,
  registration: faAddressCard,
};

export const Item = (props: Props) => {
  const { type, children } = props;
  const color =
    type === "lecture"
      ? "bg-indigo-300"
      : type === "break"
        ? "bg-pink-300"
        : type === "session"
          ? "bg-gray-400"
          : "bg-gray-500";

  return (
    <Flex as="li" align="center" className="mb-12">
      <Flex
        align="center"
        justify="center"
        className={clsx(
          "flex-none rounded-full z-10",
          type === "lecture" ? "h-12 w-12" : "h-16 w-16 -ml-2",
          color,
        )}
      >
        <FontAwesomeIcon icon={icons[type]} size="lg" className="text-white" />
      </Flex>
      <div className="pl-8 min-w-0">{children}</div>
    </Flex>
  );
};
