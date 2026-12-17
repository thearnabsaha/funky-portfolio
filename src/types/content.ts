import type { IssuerLogo } from "@/config/issuerLogos";
/** Typed schemas for everything the page renders. Content lives in src/config. */

export type SocialKind = "github" | "linkedin" | "resume" | "x" | "website";

export interface Social {
  kind: SocialKind;
  label: string;
  handle: string;
  href: string;
}

/** One field of the contact form */
export interface FormField {
  label: string;
  placeholder: string;
  /** shown under the field when it fails validation */
  error: string;
}

/** The "Send a message" form on the contact board */
export interface ContactForm {
  title: string;
  /**
   * Web3Forms access key: messages are posted to Web3Forms, which emails them to you (the key is public by design).
   * Without one the form opens the visitor's email app with the message filled in.
   */
  web3formsKey?: string;
  /** Free alternative without a key: FormSubmit.co emails the message to this address (needs a one-time activation) */
  formsubmitTo?: string;
  /** the Web3Forms submit URL */
  endpoint: string;
  /** sender name on the emails Web3Forms sends you */
  fromName: string;
  fields: { name: FormField; email: FormField; message: FormField };
  send: string;
  sending: string;
  sent: string;
  /** shown when posting fails; the email address is appended */
  failed: string;
  /** shown when there is no access key and the email app is opened instead */
  opening: string;
  /** email subject; {name} is replaced */
  subject: string;
}

export interface SiteConfig {
  name: { first: string; last: string; full: string };
  role: string;
  description: string;
  url: string;
  locale: string;
  email: string;
  location: string;
  /** shown next to the location, with the current local time */
  timezone: { label: string; iana: string };
  availability: string;
  employer: { name: string; url?: string };
  education: { school: string; degree: string; from: string; to?: string };
  hero: {
    tags: string[];
    /** `**bold**` segments are highlighted */
    subheading: string;
    scribble: string;
    ctas: { label: string; href: string; primary?: boolean }[];
  };
  contact: {
    pitch: string;
    /** heading sticker over the links */
    reachTitle: string;
    emailLabel: string;
    copyLabel: string;
    copiedLabel: string;
    openLabel: string;
    basedIn: string;
    /** sticker slapped across the bottom edge of the board */
    sticker: string;
    /** graffiti tag sprayed on the ramp in the background */
    tag: string;
    form: ContactForm;
  };
  socials: Social[];
  resume: { title: string; href: string; label: string };
}

export interface Checkpoint {
  /** DOM id of the section; also the in-page anchor */
  id: string;
  /** the real word, rendered as the big title and on the rail */
  title: string;
  /** race name, rendered as the sticker and on the checkpoint banner */
  alias: string;
  blurb?: string;
}

/** cover art drawn on a bib's front (BibArt.tsx) */
export type BibArt = "finance" | "gym" | "day" | "tiles" | "sandbox" | "search" | "shield" | "sync";

export interface Project {
  name: string;
  art: BibArt;
  /** title lines on the front; defaults to the name on one line */
  lines?: string[];
  /** bib paint: background, title and its offset shadow, the header band and its text */
  colors: {
    bg: ThemeColor;
    title: ThemeColor;
    shadow: ThemeColor;
    band: ThemeColor;
    bandText: ThemeColor;
  };
  meta: string;
  tag: string;
  /** small muted label under the title on the back, e.g. "File transfer" */
  category: string;
  problem: string;
  built: string;
  result: { value: string; unit: string };
  stack: string[];
  /** deployed app: shows the LIVE sticker and a "Live" link */
  live?: string;
  /** demo video, for projects without a deployed app */
  demo?: string;
  /** source code */
  repo?: string;
  /** case-study page on this site (the popup links to it) */
  page?: string;
  /** one or two sentences for the popup (defaults to nothing) */
  summary?: string;
  /** Why I needed it, first person (popup) */
  why?: string;
  /** key features listed in the popup */
  features?: string[];
  /** shown instead of "Private repo" when there is no code link, e.g. "Internal PwC project" */
  privateNote?: string;
  /** the story in short beats (popup) */
  highlights?: { label: string; text: string }[];
  /** a pull-quote shown in the popup */
  quote?: { text: string; note?: string };
  /** makes the page link a primary button with this label (default: "Read the full case study →") */
  pageLabel?: string;
}

/** how much a skill gets used, most to least */
export type WatchLevel = "daily" | "shipped" | "built with";

export interface WatchGroup {
  name: string;
  /** theme color token name used for the watch case */
  color: ThemeColor;
  /** theme color token name used for the printed text */
  text: ThemeColor;
  items: { name: string; level: WatchLevel }[];
}

/** Rubber stamp on a run-log row: big value in the middle, text around the rim. */
export interface Stamp {
  value: string;
  caption?: string;
  ring: string;
  /** ink color token; defaults to pink */
  color?: ThemeColor;
}

export interface ExperienceEntry {
  from: string;
  /** omit while ongoing: the range then ends in the highlighted "now" badge */
  to?: string;
  title: string;
  org: string;
  /** the org's website: the name links to it */
  orgUrl?: string;
  badge?: string;
  stamp?: Stamp;
  /** `**bold**` segments are emphasised */
  points: string[];
}

export type CardType = "ai" | "ops" | "be";

export interface Certificate {
  /** page on this site: /certs/<slug>/ */
  slug: string;
  name: string;
  /** the full official title, shown as a tooltip when `name` is a shortened form */
  full?: string;
  /** the issuer's mark beside its name (config/issuerLogos.ts) */
  logo?: IssuerLogo;
  type: CardType;
  art: string;
  issuer: string;
  date: string;
  hours?: string;
  move: string;
  desc: string;
  rare?: boolean;
  /** the level it was awarded at: professional, associate or fundamentals */
  medal: "gold" | "silver" | "bronze";
}

export interface Publication {
  title: string;
  venue: string;
  authors: string[];
}

export type ThemeColor = "paper" | "paper2" | "ink" | "muted" | "pink" | "acid" | "blue" | "cyan" | "grip" | "white";
