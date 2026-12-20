import { About } from "@ui/About";
import { CommitteeMembersList } from "@ui/CommitteeMembersList";
import { Fees } from "@ui/Fees";
import { Flex } from "@shared/ui/Flex";
import { getConference } from "@shared/lib/data";
import { getHome } from "@shared/lib/data";
import type { GetStaticPropsContext } from "next";
import { getYearsWithPage } from "@shared/lib/data";
import { Hero } from "@ui/Hero";
import { KeynoteSpeakers } from "@ui/KeynoteSpeakers";
import { Layout } from "@ui/Layout";
import { Link } from "@shared/ui/Link";
import nextI18NextConfig from "@shared/config/next-i18next.config.mjs";
import { serverSideTranslations } from "next-i18next/pages/serverSideTranslations";
import { SponsorsImageGallery } from "@ui/SponsorsImageGallery";
import { Timeline } from "@ui/Timeline";
import { TpcMembersList } from "@ui/TpcMembersList";
import { Typography } from "@shared/ui/Typography";
import { useTranslation } from "next-i18next/pages";
import { Venue } from "@ui/Venue";

type Props = Awaited<ReturnType<typeof getStaticProps>>["props"];

export const getStaticPaths = () => {
  return {
    paths: nextI18NextConfig.i18n.locales.flatMap((locale) =>
      getYearsWithPage("index").map((year) => ({ params: { year }, locale })),
    ),
    fallback: false,
  };
};

export const getStaticProps = async (context: GetStaticPropsContext) => {
  const year = context.params?.["year"];
  if (typeof year !== "string") throw new Error("Missing year");

  return {
    props: {
      ...(await serverSideTranslations(
        context.locale ?? "en",
        ["common", "home"],
        nextI18NextConfig,
      )),
      site: getConference(year),
      ...getHome(year),
    },
  };
};

const Home = (props: Props) => {
  const { site, topics, deadlines, today, speakers, members, tpcMembers, sponsors, fees } = props;
  const { t } = useTranslation("home");

  return (
    <Layout site={site} active="conference">
      <div className="lg:pb-12">
        <Hero />
      </div>
      <section id="about" className="pt-12 bg-gray-100">
        <div className="container mx-auto px-4 pb-12 xl:w-1/2">
          <Typography as="h2" variant="heading">
            {t("sections.about")}
          </Typography>
          <div className="py-12 text-gray-600">
            <About topics={topics} />
          </div>
        </div>
      </section>
      <section id="keynotes" className="mt-12">
        <div className="container mx-auto px-4 pb-12 lg:w-3/4">
          <Typography as="h2" variant="heading">
            {t("sections.keynotes")}
          </Typography>
          <KeynoteSpeakers className="mt-12" speakers={speakers} />
        </div>
      </section>
      <section id="timeline" className="pt-12">
        <Typography as="h2" variant="heading">
          {t("sections.timeline")}
        </Typography>
        <div className="container mx-auto px-4 pb-12 lg:w-1/2">
          <Timeline deadlines={deadlines} today={today} />
        </div>
      </section>
      <section id="venue" className="pt-12">
        <Typography as="h2" variant="heading">
          {t("sections.venue")}
        </Typography>
        <div className="container mx-auto px-4 pb-12 lg:w-1/2">
          <Venue />
        </div>
      </section>
      <section id="fees" className="pt-12 bg-purple-100">
        <Typography as="h2" variant="heading">
          {t("sections.fees")}
        </Typography>
        <div className="container mx-auto px-4 pb-12 lg:w-1/2">
          <Fees className="mt-8" fees={fees} />
          <Typography className="md:leading-7 md:text-xl md:mx-auto text-gray-700 mt-4 font-bold">
            <Link
              isExternal
              variant="indigo"
              href={`/${site.year}/downloads/payment_details.pdf`}
              target="_blank"
            >
              {t("fees.paymentDetails")}
            </Link>
          </Typography>
        </div>
      </section>
      <section id="committee" className="pt-12">
        <div className="container mx-auto px-4 pb-12 lg:w-3/4">
          <div className="mb-16">
            <Typography as="h2" variant="heading">
              {t("sections.organizers")}
            </Typography>
            <Typography as="h3" variant="subheading" className="mt-12">
              {t("sections.organizingCommittee")}
            </Typography>
            <CommitteeMembersList
              members={members}
              className="container mt-2 md:mx-auto lg:w-3/4"
            />
          </div>
          <div>
            <Typography as="h3" variant="subheading">
              {t("sections.organizersSponsors")}
            </Typography>
            <Typography className="md:leading-7 md:text-xl md:mx-auto text-gray-700 lg:w-3/4 text-center mt-4">
              {site.sponsorNote}
            </Typography>
            <SponsorsImageGallery
              organizations={sponsors}
              className="mt-8 mb-12 container mx-auto md:w-3/5"
            />
          </div>
          <div>
            <Typography as="h3" variant="subheading">
              {t("sections.technicalProgramCommittee")}
            </Typography>
            <TpcMembersList members={tpcMembers} className="container mt-8 mx-auto lg:w-3/4" />
          </div>
        </div>
      </section>
      <section id="previous-events" className="pt-12 bg-gray-100">
        <div className="container mx-auto px-4 pb-12 xl:w-2/3">
          <Typography as="h2" variant="heading">
            {t("sections.previousEvents")}
          </Typography>
          <Flex direction="column-reverse" justify="center" align="center" className="xl:flex-row">
            <div className="py-12 text-gray-600 xl:w-1/2 ">
              <ul className="text-center list-disc ml-8 mt-8 m-auto text-xl xl:text-justify">
                {site.previousEvents.map((event) => (
                  <li className="mb-4" key={event.year}>
                    <Link variant="text" isExternal href={event.url} target="_blank">
                      {t("previous.label", { edition: event.edition, year: event.year })}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="self-center w-1/4 ml-4 shrink-0">
              <img src="/common/images/dccn-logo.png" alt="DCCN logotype" />
            </div>
          </Flex>
        </div>
      </section>
    </Layout>
  );
};
export default Home;
