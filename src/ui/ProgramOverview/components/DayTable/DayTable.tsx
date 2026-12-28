import { clsx } from "clsx";
import { faCircle } from "@fortawesome/free-solid-svg-icons";
import { faClock } from "@fortawesome/free-regular-svg-icons";
import { Flex } from "@shared/ui/Flex";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "@shared/ui/Link";
import { SingleSessionCell } from "../SingleSessionCell/SingleSessionCell";
import type { Track } from "@shared/lib/data";
import { useTranslation } from "next-i18next/pages";
import { colors, time } from "@shared/utils";
import type { Day, Interval } from "@shared/lib/data";

type Props = { day: Day; tracks: Track[] };

const duration = (interval: Interval) => {
  const minutes = (Date.parse(interval.endTime) - Date.parse(interval.startTime)) / 60000;

  return [
    minutes >= 60 ? `${String(Math.floor(minutes / 60))}h` : "",
    minutes % 60 ? `${String(minutes % 60)}m` : "",
  ]
    .join(" ")
    .trim();
};

export const DayTable = (props: Props) => {
  const { day, tracks } = props;
  const { t } = useTranslation("program");
  const parallel = !day.plenary && !day.closing;

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead>
          <tr>
            <th className="lg:w-1/12 th pl-2">{t("table.time")}</th>
            {parallel ? (
              tracks.map((track) => (
                <th className="th text-center" key={track.slug}>
                  <span className="block lg:hidden">
                    {t("track.label", { letter: track.letter })}
                  </span>
                  <span className="hidden lg:block">
                    {t("track.name", { letter: track.letter, name: track.name })}
                  </span>
                  <span className="hidden lg:block">({t("track.room", { room: track.room })})</span>
                </th>
              ))
            ) : (
              <th className="th text-center">{day.tableTitle}</th>
            )}
          </tr>
        </thead>
        <tbody>
          {day.intervals.map((interval) => (
            <tr key={interval.startTime}>
              <td className="border border-gray-300 px-2 text-gray-700 leading-tight tracking-tighter text-sm py-2">
                <div className="font-bold">{time(interval.startTime)}</div>
                <div className="text-gray-600 italic whitespace-nowrap">
                  <FontAwesomeIcon icon={faClock} className="mr-1" />
                  {duration(interval)}
                </div>
              </td>
              {interval.sessions.some((s) => s.track) ? (
                tracks.map((track) => {
                  const session = interval.sessions.find((s) => s.track === track.slug);

                  return (
                    <td
                      key={track.slug}
                      className="border border-gray-300 pr-2 text-gray-700 leading-tight font-medium"
                    >
                      {session && (
                        <Flex align="center">
                          <FontAwesomeIcon
                            icon={faCircle}
                            className={clsx("mx-2", colors(track).text)}
                          />
                          <Link variant="text" isExternal href={`#${session.slug}`}>
                            {t("table.session", { label: session.label })}
                          </Link>
                        </Flex>
                      )}
                    </td>
                  );
                })
              ) : (
                <SingleSessionCell
                  interval={interval}
                  columns={parallel ? tracks.length : 1}
                  plenary={Boolean(day.plenary)}
                />
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
