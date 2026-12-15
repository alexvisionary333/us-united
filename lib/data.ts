import managementData from "../data/management.json";
import championsData from "../data/champions.json";
import sunMembersData from "../data/sun-members.json";
import speakingTopicsData from "../data/speaking-topics.json";
import pressData from "../data/press.json";
import siteConfigData from "../data/site-config.json";

export interface Person {
  name: string;
  title: string;
  linkedin: string | null;
  /** Optional Instagram profile, shown as an Instagram button on the card. */
  instagram?: string | null;
  photo: string | null;
  /** Set true for a photo with a white/very light background: the card turns
      it grey so the white name and title stay readable. */
  light_photo?: boolean;
}

export interface SUNMember {
  name: string;
  title?: string;
  county?: string;
  city?: string;
  state: string;
  state_full?: string;
  photo?: string | null;
}

export interface SpeakingTopic {
  title: string;
  description: string;
  id: string;
}

export interface PressItem {
  title: string;
  outlet: string;
  author?: string;
  date?: string | null;
  url: string | null;
  type: string;
  _note?: string;
}

export interface ThirtyForUsConfig {
  next_session_date: string;
  next_session_time_edt: string;
  next_session_time_cdt: string;
  next_session_time_mdt: string;
  next_session_time_pdt: string;
}

export interface NationalUnityDayConfig {
  iso_date: string;
  display: string;
  year: number;
}

export interface BreakTheAlgorithmConfig {
  pledge_url: string;
  show_homepage_hero: boolean;
  eyebrow: string;
  finale_date: string;
  instagram_url: string;
  tiktok_url: string;
}

export interface SiteConfig {
  "30_for_us": ThirtyForUsConfig;
  national_unity_day: NationalUnityDayConfig;
  break_the_algorithm: BreakTheAlgorithmConfig;
}

export function getManagement(): Person[] {
  return managementData as Person[];
}

// Returns Champions in the order they appear in data/champions.json.
// The JSON is curated alphabetically by last name; the loader preserves
// that order rather than re-sorting by full name (which would put
// "CHRIS LOONEY" before "CHARLIE HORSEY").
export function getChampions(): Person[] {
  return championsData as Person[];
}

// NOTE: data/sun-members.json may contain a leading `{ "_comment": "…" }`
// sentinel object marking the array as placeholder data — we filter those
// out by requiring a real `name` field. Drop the sentinel when the real
// roster (Google Sheet → JSON) lands.
export function getSUNMembers(): SUNMember[] {
  return (sunMembersData as Array<Partial<SUNMember> & { _comment?: string }>)
    .filter((m): m is SUNMember => typeof m.name === "string" && typeof m.state === "string")
    .slice()
    .sort((a, b) => {
      if (a.state !== b.state) return a.state.localeCompare(b.state);
      return a.name.localeCompare(b.name);
    });
}

export function getSUNStates(): string[] {
  return Array.from(
    new Set(getSUNMembers().map((m) => m.state)),
  ).sort();
}

export function getSpeakingTopics(): SpeakingTopic[] {
  return speakingTopicsData as SpeakingTopic[];
}

export function getPress(): PressItem[] {
  return pressData as PressItem[];
}

export function getSiteConfig(): SiteConfig {
  return siteConfigData as SiteConfig;
}
