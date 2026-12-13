import { conference } from "@lib/conference";
import { Layout } from "@components/Layout";
import { Hero } from "@components/Hero";
import { CommitteeMembersList } from "@components/CommitteeMembersList";
import { About } from "@components/About";
import { Timeline } from "@components/Timeline";
import { Fees } from "@components/Fees";
import { SponsorsImageGallery } from "@components/SponsorsImageGallery";
import { Venue } from "@components/Venue";
import { TpcMembersList } from "@components/TpcMembersList";
import { KeynoteSpeakers } from "@components/KeynoteSpeakers";
import { home } from "@lib/home";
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
          <h2 className="h2">About</h2>
          <div className="py-12 text-gray-600">
            <About topics={topics} />
          </div>
        </div>
      </section>
      <section id="keynotes" className="mt-12">
        <div className="container mx-auto px-4 pb-12 lg:w-3/4">
          <h2 className="h2">Keynote Speakers</h2>
          <KeynoteSpeakers className="mt-12" speakers={speakers} />
        </div>
      </section>
      <section id="timeline" className="pt-12">
        <h2 className="h2">Timeline</h2>
        <div className="container mx-auto px-4 pb-12 lg:w-1/2">
          <Timeline deadlines={deadlines} today={today} />
        </div>
      </section>
      <section id="venue" className="pt-12">
        <h2 className="h2">Venue</h2>
        <div className="container mx-auto px-4 pb-12 lg:w-1/2">
          <Venue />
        </div>
      </section>
      <section id="fees" className="pt-12 bg-purple-100">
        <h2 className="h2">Registration & Fees</h2>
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
            <h2 className="h2">Organizers</h2>
            <h3 className="h3 mt-12">Organizing committee</h3>
            <CommitteeMembersList
              members={members}
              className="container mt-2 md:mx-auto lg:w-3/4"
            />
          </div>
          <div>
            <h3 className="h3">Organizers & sponsors</h3>
            <p className="md:leading-7 md:text-xl md:mx-auto text-gray-700 lg:w-3/4 text-center mt-4">
              {site.sponsorNote}
            </p>
            <SponsorsImageGallery
              organizations={sponsors}
              className="mt-8 mb-12 container mx-auto md:w-3/5"
            />
          </div>
          <div>
            <h3 className="h3">Technical Program Committee</h3>
            <TpcMembersList members={tpcMembers} className="container mt-8 mx-auto lg:w-3/4" />
          </div>
        </div>
      </section>
      <section id="previous-events" className="pt-12 bg-gray-100">
        <div className="container mx-auto px-4 pb-12 xl:w-2/3">
          <h2 className="h2">Previous Events</h2>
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
