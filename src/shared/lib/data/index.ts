export { getConference, getYears, getYearsWithPage, type Conference } from "./site";
export type { Track } from "../schema";
export { getHome, type Fee, type Home } from "./home";
export { getKeynote, getTalk } from "./keynotes";
export {
  getCommittees,
  getOpeningChairs,
  getSpeakers,
  type Committees,
  type KeynoteSpeaker,
  type OpeningChair,
  type Speaker,
} from "./people";
export {
  getPaperDetail,
  getPaperIds,
  getPlenaries,
  getProgram,
  type Day,
  type Interval,
  type Plenary,
  type Program,
  type VideoLink,
} from "./program";
