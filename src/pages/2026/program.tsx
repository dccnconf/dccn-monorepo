import { Layout } from "@components/Layout";
import { ProgramOverview } from "@components/ProgramOverview";
import { ProgramPlenary } from "@components/ProgramPlenary";
import { TrackProgram } from "@components/TrackProgram";
import { conference } from "@lib/conference";
import { program, plenaries } from "@lib/program";
import { colors, date } from "@lib/format";
export const getStaticProps = () => {
  const site = conference();
  return { props: { site, program: program(site), plenaries: plenaries() } };
};
const ProgramPage = ({ site, program, plenaries }: ReturnType<typeof getStaticProps>["props"]) => {
  return (
    <Layout site={site} title="Schedule" active="program">
      <section className="container mx-auto md:w-3/4 px-4 md:px-0" id="top">
        <h1 className="h2 mt-8">Conference Schedule</h1>
        <ProgramOverview days={program.days} />
      </section>
      <section className="my-12 pt-4 pb-12" id="plenary">
        {plenaries.map((day) => (
          <div key={day.date} className="container mx-auto md:w-3/4 px-4 md:px-0">
            <h2 className="h2 text-4xl leading-tight">Plenary Session</h2>
            <h3 className="text-2xl font-extrabold text-indigo-600 text-center leading-tight">
              {date(day.date, "long")}
            </h3>
            <h4 className="text-xl font-bold text-center leading-tight mt-0 text-gray-500">
              {site.plenaryRoom}
            </h4>
            <ProgramPlenary schedule={day} />
          </div>
        ))}
      </section>
      {site.tracks.map((track) => (
        <section className={`pt-4 pb-12 ${colors(track).bg}`} id={track.slug} key={track.slug}>
          <div className="container mx-auto md:w-3/4 px-4 md:px-8 my-12">
            <h2 className="h2 text-4xl leading-tight">Track {track.letter}</h2>
            <h3 className="text-2xl font-bold text-center leading-tight mt-0 text-gray-600">
              {track.name}
            </h3>
            <h4 className="text-xl font-bold text-center leading-tight mt-0 text-gray-500">
              Room {track.room}
            </h4>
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
