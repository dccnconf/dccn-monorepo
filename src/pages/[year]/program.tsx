import { clsx } from "clsx";
import { getConference } from "@shared/lib/data";
import type { GetStaticPropsContext } from "next";
import { getYearsWithPage } from "@shared/lib/data";
import { Layout } from "@ui/Layout";
import nextI18NextConfig from "@shared/config/next-i18next.config.mjs";
import { ProgramOverview } from "@ui/ProgramOverview";
import { ProgramPlenary } from "@ui/ProgramPlenary";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { TrackProgram } from "@ui/TrackProgram";
import { Typography } from "@shared/ui/Typography";
import { useTranslation } from "next-i18next/pages";
import { colors, date } from "@shared/utils";
import { getPlenaries, getProgram } from "@shared/lib/data";

type Props = Awaited<ReturnType<typeof getStaticProps>>["props"];

export const getStaticPaths = () => {
  return {
    paths: nextI18NextConfig.i18n.locales.flatMap((locale) =>
      getYearsWithPage("program").map((year) => ({ params: { year }, locale })),
    ),
    fallback: false,
  };
};

export const getStaticProps = async (context: GetStaticPropsContext) => {
  const year = context.params?.["year"];
  if (typeof year !== "string") throw new Error("Missing year");
  const site = getConference(year);

  return {
    props: {
      ...(await serverSideTranslations(
        context.locale ?? "en",
        ["common", "program"],
        nextI18NextConfig,
      )),
      site,
      program: getProgram(site),
      plenaries: getPlenaries(year),
    },
  };
};

const ProgramPage = (props: Props) => {
  const { site, program, plenaries } = props;
  const { t } = useTranslation("program");

  return (
    <Layout site={site} title={t("title")} active="program">
      <section className="container mx-auto md:w-3/4 px-4 md:px-0" id="top">
        <Typography as="h1" variant="heading" className="mt-8">
          {t("heading")}
        </Typography>
        <ProgramOverview days={program.days} />
      </section>
      <section className="my-12 pt-4 pb-12" id="plenary">
        {plenaries.map((day) => (
          <div key={day.date} className="container mx-auto md:w-3/4 px-4 md:px-0">
            <Typography as="h2" variant="heading" className="text-4xl leading-tight">
              {t("plenary.title")}
            </Typography>
            <Typography
              as="h3"
              className="text-2xl font-extrabold text-indigo-600 text-center leading-tight"
            >
              {date(day.date, "long")}
            </Typography>
            <Typography
              as="h4"
              className="text-xl font-bold text-center leading-tight mt-0 text-gray-500"
            >
              {site.plenaryRoom}
            </Typography>
            <ProgramPlenary schedule={day} />
          </div>
        ))}
      </section>
      {site.tracks.map((track) => (
        <section className={clsx("pt-4 pb-12", colors(track).bg)} id={track.slug} key={track.slug}>
          <div className="container mx-auto md:w-3/4 px-4 md:px-8 my-12">
            <Typography as="h2" variant="heading" className="text-4xl leading-tight">
              {t("track.label", { letter: track.letter })}
            </Typography>
            <Typography
              as="h3"
              className="text-2xl font-bold text-center leading-tight mt-0 text-gray-600"
            >
              {track.name}
            </Typography>
            <Typography
              as="h4"
              className="text-xl font-bold text-center leading-tight mt-0 text-gray-500"
            >
              {t("track.room", { room: track.room })}
            </Typography>
            <TrackProgram
              track={track}
              sessions={program.sessions.filter((s) => s.track === track.slug)}
            />
          </div>
        </section>
      ))}
    </Layout>
  );
};
export default ProgramPage;
