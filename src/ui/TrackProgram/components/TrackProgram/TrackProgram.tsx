import { faAngleUp } from "@fortawesome/free-solid-svg-icons";
import { faClock } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "@shared/ui/Link";
import type { Program } from "@shared/lib/data";
import type { Track } from "@shared/lib/data";
import { Typography } from "@shared/ui/Typography";
import { useTranslation } from "next-i18next/pages";
import { VideoConfLink } from "@ui/VideoConfLink";
import { date, time } from "@shared/utils";

type Props = {
  track: Track;
  sessions: Program["sessions"];
};

export const TrackProgram = (props: Props) => {
  const { track, sessions } = props;
  const { t } = useTranslation("program");

  return sessions.map((session) => (
    <div key={session.slug} id={session.slug}>
      <Typography as="h5" className="text-2xl font-extrabold mt-8 mb-1 leading-tight">
        {t("session.title", { name: session.name, room: track.room })}
      </Typography>
      <Typography className="text-lg font-extrabold mt-0 text-indigo-600 leading-tight mb-2">
        {date(session.date, "track")},{" "}
        <span className="ml-3">
          {time(session.start)} - {time(session.end)}
        </span>
      </Typography>
      {session.links.map((link) => (
        <VideoConfLink key={link.url} link={link} className="my-6" />
      ))}
      <div className="sm:flex mt-4 mb-2">
        <Typography
          as="h6"
          className="text-lg font-extrabold text-gray-600 leading-tight mb-1 sm:mb-0"
        >
          {t("session.chairs")}
        </Typography>
        <ul className="pl-4 mb-4 list-disc sm:pl-0 sm:mb-0 sm:list-none sm:flex">
          {session.chairs.map((chair, index) => (
            <li key={chair.slug} className="mb-0 text-gray-700 font-medium leading-5 sm:ml-2">
              {chair.appeal} {chair.name}
              {index === session.chairs.length - 1 ? "" : ", "}
            </li>
          ))}
        </ul>
      </div>
      <table className="w-full table-fixed divide-y divide-gray-200">
        <tbody>
          {session.lectures.map((lecture) => (
            <tr key={lecture.href}>
              <td className="border border-gray-300 px-2 text-gray-700 leading-tight tracking-tighter text-sm py-2 w-20 lg:w-24">
                <div className="text-gray-700 font-bold">
                  {time(lecture.startTime)}
                  <span className="text-xs ml-1">{t("session.msk")}</span>
                </div>
                <div className="text-gray-600 italic">
                  <FontAwesomeIcon icon={faClock} className="mr-1" />
                  {lecture.minutes}m
                </div>
              </td>
              <td className="border border-gray-300 px-2 text-gray-700 leading-tight py-2 break-words">
                <Link variant="text" prefetch={false} href={lecture.href}>
                  {lecture.title}
                </Link>
                <div className="text-sm">{lecture.authors.join(", ")}</div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <Typography className="mt-2 mb-10">
        <Link variant="text" isExternal href="#top">
          <FontAwesomeIcon icon={faAngleUp} className="mr-1" />
          {t("session.backToTop")}
        </Link>
      </Typography>
    </div>
  ));
};
