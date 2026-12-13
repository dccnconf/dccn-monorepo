import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import { date } from "@shared/lib/format";
import type { Home } from "@shared/lib/home";
export const Timeline = ({ deadlines, today }: Pick<Home, "deadlines" | "today">) => {
  return (
    <div className="relative">
      <div className="border-r-4 border-gray-400 absolute h-full top-0 left-[22px]" />
      <ul className="list-none m-0 pt-3 pb-1">
        {deadlines.map((item) => {
          const passed = item.date <= today;
          const near = Date.parse(item.date) - Date.parse(today) < 10 * 86400000;
          const color = passed ? "text-indigo-300" : near ? "text-indigo-700" : "text-indigo-600";
          return (
            <li key={item.date} className="mb-6 flex items-center">
              <div
                className={`${passed ? "bg-indigo-200" : "bg-gray-300"} h-12 w-12 rounded-full flex items-center justify-center z-10`}
              >
                {passed && <FontAwesomeIcon icon={faCheck} size="lg" className="text-white" />}
              </div>
              <div className="flex-grow pl-8 lg:flex lg:items-center w-2/5">
                <div className="lg:w-64 shrink-0">
                  {item.oldDate && (
                    <h3 className={`font-extrabold md:text-xl line-through opacity-60 ${color}`}>
                      {date(item.oldDate)}
                    </h3>
                  )}
                  <h3 className={`font-extrabold text-xl md:text-2xl ${color}`}>
                    {date(item.date)}
                  </h3>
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
            </li>
          );
        })}
      </ul>
    </div>
  );
};
