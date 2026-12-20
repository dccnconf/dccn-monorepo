import type { Conference } from "@shared/lib/data";
import { createContext, useContext } from "react";

export const ConferenceContext = createContext<Conference | null>(null);

export const useConference = () => {
  const site = useContext(ConferenceContext);
  if (!site) throw new Error("Conference layout missing");

  return site;
};
