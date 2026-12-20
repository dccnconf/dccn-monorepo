import { clsx } from "clsx";
import { date } from "@shared/utils";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { Flex } from "@shared/ui/Flex";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { Home } from "@shared/lib/data";
import { Typography } from "@shared/ui/Typography";

type Props = Pick<Home, "deadlines" | "today">;

export const Timeline = (props: Props) => {
  const { deadlines, today } = props;

  return (
    <div className="relative">
      <div className="border-r-4 border-gray-400 absolute h-full top-0 left-[22px]" />
      <ul className="list-none m-0 pt-3 pb-1">
        {deadlines.map((item) => {
          const passed = item.date <= today;
          const near = Date.parse(item.date) - Date.parse(today) < 10 * 86400000;
          const color = passed ? "text-indigo-300" : near ? "text-indigo-700" : "text-indigo-600";

          return (
            <Flex as="li" key={item.date} align="center" className="mb-6">
              <Flex
                align="center"
                justify="center"
                className={clsx(
                  "h-12 w-12 rounded-full z-10",
                  passed ? "bg-indigo-200" : "bg-gray-300",
                )}
              >
                {passed && <FontAwesomeIcon icon={faCheck} size="lg" className="text-white" />}
              </Flex>
              <div className="flex-grow pl-8 lg:flex lg:items-center w-2/5">
                <div className="lg:w-64 shrink-0">
                  {item.oldDate && (
                    <Typography
                      as="h3"
                      className={clsx("font-extrabold md:text-xl line-through opacity-60", color)}
                    >
                      {date(item.oldDate)}
                    </Typography>
                  )}
                  <Typography as="h3" className={clsx("font-extrabold text-xl md:text-2xl", color)}>
                    {date(item.date)}
                  </Typography>
                </div>
                <div className="mt-2 lg:mt-0 text-gray-500 text-lg font-bold">
                  {item.events.map((event) => (
                    <div
                      key={event.event}
                      className={
                        event.important ? "text-gray-900 font-extrabold md:text-xl" : "text-base"
                      }
                    >
                      {event.event}
                    </div>
                  ))}
                </div>
              </div>
            </Flex>
          );
        })}
      </ul>
    </div>
  );
};
