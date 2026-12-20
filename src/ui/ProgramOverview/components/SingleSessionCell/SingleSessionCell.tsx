import { clsx } from "clsx";
import { Flex } from "@shared/ui/Flex";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { Interval } from "@shared/lib/data";
import { Link } from "@shared/ui/Link";
import { faChalkboardTeacher, faCoffee, faStar, faUsers } from "@fortawesome/free-solid-svg-icons";

type Props = {
  interval: Interval;
  columns: number;
  plenary: boolean;
};

export const SingleSessionCell = (props: Props) => {
  const { interval, columns, plenary } = props;
  const { type } = interval;
  const session = interval.sessions[0];
  const icon = session
    ? faStar
    : type === "special"
      ? faUsers
      : type === "panel"
        ? faChalkboardTeacher
        : type === "break"
          ? faCoffee
          : null;
  const color =
    type === "special"
      ? "bg-indigo-100"
      : type === "panel"
        ? "bg-teal-100"
        : type === "break"
          ? "bg-gray-100"
          : "";
  const label = session?.label ?? interval.label;

  return (
    <td
      colSpan={columns}
      className={clsx("border border-gray-300 pr-2 text-gray-700 leading-tight font-medium", color)}
    >
      <Flex align="center" justify="center">
        {icon && (
          <FontAwesomeIcon icon={icon} className={session ? "text-yellow-400 mx-2" : "mx-2"} />
        )}
        {(plenary || type === "plenary") && type !== "break" ? (
          <Link variant="text" isExternal href="#plenary">
            {label}
          </Link>
        ) : (
          label
        )}
      </Flex>
    </td>
  );
};
