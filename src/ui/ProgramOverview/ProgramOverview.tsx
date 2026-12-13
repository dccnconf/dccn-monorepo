import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock, faFilePdf } from "@fortawesome/free-regular-svg-icons";
import {
  faCircle,
  faCoffee,
  faUsers,
  faStar,
  faChalkboardTeacher,
} from "@fortawesome/free-solid-svg-icons";
import type { Day, Interval } from "@shared/lib/program";
import type { Track } from "@shared/lib/conference";
import { date, time, colors, trackIcons } from "@shared/lib/format";
import { useConference, usePath } from "@ui/ConferenceContext";
import { VideoConfCard } from "@ui/VideoConfCard";
export const ProgramOverview = ({ days }: { days: Day[] }) => {
  const { year, tracks, programUpdated } = useConference(),
    path = usePath();
  return (
    <div className="mt-8">
      <div className="border-b-2 pb-8">
        <p className="mb-4 text-lg text-gray-700 leading-7">You may find these links useful:</p>
        <ul className="list-disc pl-4">
          {["program_overview", "program"].map((file) => (
            <li key={file}>
              <a
                href={path(`/downloads/DCCN${year}_${file}.pdf`)}
                target="_blank"
                className="text-blue-500 hover:underline break-words"
              >
                <FontAwesomeIcon icon={faFilePdf} size="lg" className="mr-2 text-purple-500" />
                DCCN{year}_{file}.PDF
              </a>
              <span className="ml-2 leading-7 text-gray-700 text-lg">
                -{" "}
                {file === "program" ? (
                  <>
                    full conference program in PDF format <b>(updated on {programUpdated})</b>
                  </>
                ) : (
                  "top view of the schedule grid in PDF format"
                )}
              </span>
            </li>
          ))}
          <li>
            <a href="#plenary" className="text-blue-500 text-lg leading-7 hover:underline">
              <FontAwesomeIcon icon={faStar} className="mr-2 text-yellow-500" />
              Plenary session program
            </a>
          </li>
          {tracks.map((track) => (
            <li key={track.slug}>
              <a
                href={`#${track.slug}`}
                className="text-blue-500 text-lg leading-7 hover:underline"
              >
                <FontAwesomeIcon
                  icon={trackIcons[track.icon]}
                  className={`mr-2 ${colors(track).strong}`}
                />
                Track {track.letter}: {track.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
      {days.map((day) => (
        <div key={day.date}>
          <h3 className="text-xl font-extrabold text-left text-indigo-600 mb-0 mt-12">
            {date(day.date, "weekday")}
          </h3>
          {day.description && (
            <h4 className="text-lg font-extrabold text-gray-600 mt-0 mb-12">{day.description}</h4>
          )}
          <VideoConfCard className="my-8" links={day.online?.links ?? []} />
          <DayTable day={day} tracks={tracks} />
        </div>
      ))}
    </div>
  );
};
const duration = (interval: Interval) => {
  const minutes = (Date.parse(interval.endTime) - Date.parse(interval.startTime)) / 60000;
  return [
    minutes >= 60 ? `${String(Math.floor(minutes / 60))}h` : "",
    minutes % 60 ? `${String(minutes % 60)}m` : "",
  ]
    .join(" ")
    .trim();
};
const DayTable = ({ day, tracks }: { day: Day; tracks: Track[] }) => {
  const parallel = !day.plenary && !day.closing;
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200">
        <thead>
          <tr>
            <th className="lg:w-1/12 th pl-2">Time (MSK)</th>
            {parallel ? (
              tracks.map((track) => (
                <th className="th text-center" key={track.slug}>
                  <span className="block lg:hidden">Track {track.letter}</span>
                  <span className="hidden lg:block">
                    Track {track.letter}: {track.name}
                  </span>
                  <span className="hidden lg:block">(Room {track.room})</span>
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
                        <div className="flex items-center">
                          <FontAwesomeIcon
                            icon={faCircle}
                            className={`mx-2 ${colors(track).text}`}
                          />
                          <a href={`#${session.slug}`} className="text-blue-500 hover:underline">
                            Session {session.label}
                          </a>
                        </div>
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
const SingleSessionCell = ({
  interval,
  columns,
  plenary,
}: {
  interval: Interval;
  columns: number;
  plenary: boolean;
}) => {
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
      className={`border border-gray-300 pr-2 text-gray-700 leading-tight font-medium ${color}`}
    >
      <div className="flex items-center justify-center">
        {icon && (
          <FontAwesomeIcon icon={icon} className={session ? "text-yellow-400 mx-2" : "mx-2"} />
        )}
        {(plenary || type === "plenary") && type !== "break" ? (
          <a href="#plenary" className="text-blue-500 hover:underline">
            {label}
          </a>
        ) : (
          label
        )}
      </div>
    </td>
  );
};
