import { Typography } from "@shared/ui/Typography";
import { conference } from "@shared/lib/conference";
import { Layout } from "@ui/Layout";
import { Hero } from "@ui/Hero";
import { CommitteeMembersList } from "@ui/CommitteeMembersList";
import { About } from "@ui/About";
import { Timeline } from "@ui/Timeline";
import { Fees } from "@ui/Fees";
import { SponsorsImageGallery } from "@ui/SponsorsImageGallery";
import { Venue } from "@ui/Venue";
import { TpcMembersList } from "@ui/TpcMembersList";
import { KeynoteSpeakers } from "@ui/KeynoteSpeakers";
import { home } from "@shared/lib/home";
export const getStaticProps = () => {
  return { props: { site: conference(), ...home() } };
};
const Home = ({
  site,
  topics,
  deadlines,
  today,
  speakers,
  members,
  tpcMembers,
  sponsors,
  fees,
}: ReturnType<typeof getStaticProps>["props"]) => {
  return (
    <Layout site={site} active="conference">
      <div className="lg:pb-12">
        <Hero />
      </div>
      <section id="about" className="pt-12 bg-gray-100">
        <div className="container mx-auto px-4 pb-12 xl:w-1/2">
          <Typography as="h2" variant="heading">
            About
          </Typography>
          <div className="py-12 text-gray-600">
            <About topics={topics} />
          </div>
        </div>
      </section>
      <section id="keynotes" className="mt-12">
        <div className="container mx-auto px-4 pb-12 lg:w-3/4">
          <Typography as="h2" variant="heading">
            Keynote Speakers
          </Typography>
          <KeynoteSpeakers className="mt-12" speakers={speakers} />
        </div>
      </section>
      <section id="timeline" className="pt-12">
        <Typography as="h2" variant="heading">
          Timeline
        </Typography>
        <div className="container mx-auto px-4 pb-12 lg:w-1/2">
          <Timeline deadlines={deadlines} today={today} />
        </div>
      </section>
      <section id="venue" className="pt-12">
        <Typography as="h2" variant="heading">
          Venue
        </Typography>
        <div className="container mx-auto px-4 pb-12 lg:w-1/2">
          <Venue />
        </div>
      </section>
      <section id="fees" className="pt-12 bg-purple-100">
        <Typography as="h2" variant="heading">
          Registration & Fees
        </Typography>
        <div className="container mx-auto px-4 pb-12 lg:w-1/2">
          <Fees className="mt-8" fees={fees} />
          <p className="md:leading-7 md:text-xl md:mx-auto text-gray-700 mt-4 font-bold">
            <a
              href={`/${site.year}/downloads/payment_details.pdf`}
              target="_blank"
              className="text-indigo-700"
            >
              Payment details
            </a>
          </p>
        </div>
      </section>
      <section id="committee" className="pt-12">
        <div className="container mx-auto px-4 pb-12 lg:w-3/4">
          <div className="mb-16">
            <Typography as="h2" variant="heading">
              Organizers
            </Typography>
            <Typography as="h3" variant="subheading" className="mt-12">
              Organizing committee
            </Typography>
            <CommitteeMembersList
              members={members}
              className="container mt-2 md:mx-auto lg:w-3/4"
            />
          </div>
          <div>
            <Typography as="h3" variant="subheading">
              Organizers & sponsors
            </Typography>
            <p className="md:leading-7 md:text-xl md:mx-auto text-gray-700 lg:w-3/4 text-center mt-4">
              {site.sponsorNote}
            </p>
            <SponsorsImageGallery
              organizations={sponsors}
              className="mt-8 mb-12 container mx-auto md:w-3/5"
            />
          </div>
          <div>
            <Typography as="h3" variant="subheading">
              Technical Program Committee
            </Typography>
            <TpcMembersList members={tpcMembers} className="container mt-8 mx-auto lg:w-3/4" />
          </div>
        </div>
      </section>
      <section id="previous-events" className="pt-12 bg-gray-100">
        <div className="container mx-auto px-4 pb-12 xl:w-2/3">
          <Typography as="h2" variant="heading">
            Previous Events
          </Typography>
          <div className="flex flex-col-reverse justify-center items-center xl:flex-row">
            <div className="py-12 text-gray-600 xl:w-1/2 ">
              <ul className="text-center list-disc ml-8 mt-8 m-auto text-xl xl:text-justify">
                {site.previousEvents.map((event) => (
                  <li className="mb-4" key={event.year}>
                    <a href={event.url} target="_blank" className="text-blue-500 hover:underline">
                      {event.edition} International Conference on Distributed Computer and
                      Communication Networks DCCN {event.year}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="self-center w-1/4 ml-4 shrink-0">
              <img src={`/${site.year}/images/dccn-logo.png`} alt="DCCN logotype" />
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};
export default Home;
