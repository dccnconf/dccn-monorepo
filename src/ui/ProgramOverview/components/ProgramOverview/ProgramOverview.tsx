import { clsx } from "clsx";
import type { Day } from "@shared/lib/data";
import { DayTable } from "../DayTable/DayTable";
import { faFilePdf } from "@fortawesome/free-regular-svg-icons";
import { faStar } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Link } from "@shared/ui/Link";
import { Typography } from "@shared/ui/Typography";
import { useConference } from "@ui/ConferenceContext";
import { useTranslation } from "next-i18next/pages";
import { VideoConfCard } from "@ui/VideoConfCard";
import { colors, date, trackIcons } from "@shared/utils";

type Props = { days: Day[] };

export const ProgramOverview = (props: Props) => {
  const { days } = props;
  const { year, tracks, programUpdated } = useConference();
  const { t } = useTranslation("program");

  return (
    <div className="mt-8">
      <div className="border-b-2 pb-8">
        <Typography variant="body" className="mb-4 text-gray-700 leading-7">
          {t("links.intro")}
        </Typography>
        <ul className="list-disc pl-4">
          {["program_overview", "program"].map((file) => (
            <li key={file}>
              <Link
                variant="text"
                isExternal
                href={`/${year}/downloads/DCCN${year}_${file}.pdf`}
                target="_blank"
                className="break-words"
              >
                <FontAwesomeIcon icon={faFilePdf} size="lg" className="mr-2 text-purple-500" />
                DCCN{year}_{file}.PDF
              </Link>
              <span className="ml-2 leading-7 text-gray-700 text-lg">
                -{" "}
                {file === "program" ? (
                  <>
                    {t("downloads.fullProgram")}{" "}
                    <b>({t("downloads.updatedOn", { date: programUpdated })})</b>
                  </>
                ) : (
                  t("downloads.overview")
                )}
              </span>
            </li>
          ))}
          <li>
            <Link variant="text" isExternal href="#plenary" className="text-lg leading-7">
              <FontAwesomeIcon icon={faStar} className="mr-2 text-yellow-500" />
              {t("plenary.link")}
            </Link>
          </li>
          {tracks.map((track) => (
            <li key={track.slug}>
              <Link variant="text" isExternal href={`#${track.slug}`} className="text-lg leading-7">
                <FontAwesomeIcon
                  icon={trackIcons[track.icon]}
                  className={clsx("mr-2", colors(track).strong)}
                />
                {t("track.name", { letter: track.letter, name: track.name })}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      {days.map((day) => (
        <div key={day.date}>
          <Typography
            as="h3"
            className="text-xl font-extrabold text-left text-indigo-600 mb-0 mt-12"
          >
            {date(day.date, "weekday")}
          </Typography>
          {day.description && (
            <Typography as="h4" className="text-lg font-extrabold text-gray-600 mt-0 mb-12">
              {day.description}
            </Typography>
          )}
          <VideoConfCard className="my-8" links={day.online?.links ?? []} />
          <DayTable day={day} tracks={tracks} />
        </div>
      ))}
    </div>
  );
};
