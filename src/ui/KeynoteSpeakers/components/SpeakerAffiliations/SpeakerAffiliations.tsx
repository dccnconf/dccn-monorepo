import type { KeynoteSpeaker } from "@shared/lib/data";

type Props = { affiliations: KeynoteSpeaker["affiliations"] };

export const SpeakerAffiliations = (props: Props) => {
  const { affiliations } = props;

  return (
    <ul className="leading-tight">
      {affiliations.map(({ name, department, position }, index) => (
        <li key={index} className="mt-3">
          <div className="text-gray-700 font-bold">
            {name}
            {department && ","}
          </div>
          {department && <div className="text-sm text-gray-600">{department}</div>}
          {position && <div className="font-extrabold text-sm text-indigo-400">{position}</div>}
        </li>
      ))}
    </ul>
  );
};
