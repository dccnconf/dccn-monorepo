import { ChairSmallCard } from "../ChairSmallCard/ChairSmallCard";
import { faClock } from "@fortawesome/free-regular-svg-icons";
import { Flex } from "@shared/ui/Flex";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Fragment } from "react";
import { Item } from "../Item/Item";
import { Link } from "@shared/ui/Link";
import type { Plenary } from "@shared/lib/data";
import { SpeakerSmallCard } from "@ui/KeynoteSpeakers";
import { Typography } from "@shared/ui/Typography";
import { useConference } from "@ui/ConferenceContext";
import { useTranslation } from "next-i18next/pages";
import { VideoConfCard } from "@ui/VideoConfCard";
import { date, time } from "@shared/utils";

type Props = { schedule: Plenary };

export const ProgramPlenary = (props: Props) => {
  const { schedule } = props;
  const { year } = useConference();
  const { t } = useTranslation("program");

  return (
    <>
      <VideoConfCard links={schedule.links} className="mt-8" />
      <div className="relative mt-8">
        <div className="border-r-4 border-gray-400 absolute h-full top-0 left-[22px]" />
        <ul className="list-none m-0 pt-3 pb-1">
          {schedule.parts.map((part) => (
            <Fragment key={part.startTime}>
              <Item type={part.type}>
                <Typography className="text-indigo-600 font-extrabold">
                  {part.type === "registration" && `${date(part.startTime, "day")}, `}
                  {time(part.startTime)}
                  {part.endTime &&
                    ["session", "break", "closing"].includes(part.type) &&
                    `-${time(part.endTime)}`}
                </Typography>
                <Typography as="h6" className="text-xl font-bold text-gray-800">
                  {part.name}
                </Typography>
                {part.chairs.map((chair) => (
                  <ChairSmallCard key={chair.slug} chair={chair} className="mt-2" />
                ))}
              </Item>
              {part.lectures.map(({ startTime, duration, speaker, title }) => (
                <Item key={startTime} type="lecture">
                  <Typography className="font-bold text-gray-700">
                    {time(startTime)}
                    <FontAwesomeIcon icon={faClock} className="ml-3 mr-1" />
                    {duration}
                  </Typography>
                  <Link
                    variant="text"
                    href={`/${year}/keynotes/${speaker.slug}`}
                    className="text-xl font-medium leading-7"
                  >
                    {title}
                  </Link>
                  <Flex direction="column" className="lg:flex-row lg:items-center">
                    <SpeakerSmallCard speaker={speaker} className="mt-2" />
                    {speaker.coauthor && (
                      <>
                        <span className="hidden lg:block mt-2 mx-2">{t("session.and")}</span>
                        <SpeakerSmallCard speaker={speaker.coauthor} className="mt-2" />
                      </>
                    )}
                  </Flex>
                </Item>
              ))}
            </Fragment>
          ))}
        </ul>
      </div>
    </>
  );
};
