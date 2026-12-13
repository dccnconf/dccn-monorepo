import { Fragment } from "react";
import type { ReactNode } from "react";
import { default as Link } from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCoffee,
  faDoorOpen,
  faFlag,
  faFlagCheckered,
  faGraduationCap,
  faComment,
  faAddressCard,
} from "@fortawesome/free-solid-svg-icons";
import { faClock } from "@fortawesome/free-regular-svg-icons";
import { date, time } from "@lib/format";
import type { Plenary } from "@lib/program";
import { SpeakerSmallCard, ChairSmallCard } from "@components/SpeakerSmallCard";
import { usePath } from "@components/ConferenceContext";
import { VideoConfCard } from "@components/VideoConfCard";
const icons = {
  opening: faDoorOpen,
  session: faFlag,
  break: faCoffee,
  lecture: faGraduationCap,
  closing: faFlagCheckered,
  welcomeSpeech: faComment,
  registration: faAddressCard,
};
const Item = ({ type, children }: { type: keyof typeof icons; children: ReactNode }) => {
  const color =
    type === "lecture"
      ? "bg-indigo-300"
      : type === "break"
        ? "bg-pink-300"
        : type === "session"
          ? "bg-gray-400"
          : "bg-gray-500";
  return (
    <li className="mb-12 flex items-center">
      <div
        className={`${type === "lecture" ? "h-12 w-12" : "h-16 w-16 -ml-2"} flex-none ${color} rounded-full flex items-center justify-center z-10`}
      >
        <FontAwesomeIcon icon={icons[type]} size="lg" className="text-white" />
      </div>
      <div className="pl-8 min-w-0">{children}</div>
    </li>
  );
};
export const ProgramPlenary = ({ schedule }: { schedule: Plenary }) => {
  const path = usePath();
  return (
    <>
      <VideoConfCard links={schedule.links} className="mt-8" />
      <div className="relative mt-8">
        <div className="border-r-4 border-gray-400 absolute h-full top-0 left-[22px]" />
        <ul className="list-none m-0 pt-3 pb-1">
          {schedule.parts.map((part) => (
            <Fragment key={part.startTime}>
              <Item type={part.type}>
                <p className="text-indigo-600 font-extrabold mb-0">
                  {part.type === "registration" && `${date(part.startTime, "day")}, `}
                  {time(part.startTime)}
                  {part.endTime &&
                    ["session", "break", "closing"].includes(part.type) &&
                    `-${time(part.endTime)}`}
                </p>
                <h6 className="text-xl font-bold text-gray-800">{part.name}</h6>
                {part.chairs.map((chair) => (
                  <ChairSmallCard key={chair.slug} chair={chair} className="mt-2" />
                ))}
              </Item>
              {part.lectures.map(({ startTime, duration, speaker, title }) => (
                <Item key={startTime} type="lecture">
                  <p className="mb-0 font-bold text-gray-700">
                    {time(startTime)}
                    <FontAwesomeIcon icon={faClock} className="ml-3 mr-1" />
                    {duration}
                  </p>
                  <Link
                    href={path(`/keynotes/${speaker.slug}`)}
                    className="text-xl font-medium leading-7 text-blue-500 hover:underline"
                  >
                    {title}
                  </Link>
                  <div className="flex flex-col lg:flex-row lg:items-center">
                    <SpeakerSmallCard speaker={speaker} className="mt-2" />
                    {speaker.coauthor && (
                      <>
                        <span className="hidden lg:block mt-2 mx-2">and</span>
                        <SpeakerSmallCard speaker={speaker.coauthor} className="mt-2" />
                      </>
                    )}
                  </div>
                </Item>
              ))}
            </Fragment>
          ))}
        </ul>
      </div>
    </>
  );
};
