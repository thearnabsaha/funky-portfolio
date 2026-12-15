/**
 * Posts from my X account (@TheArnabSaha). View counts are impression_count from the X API, read on 15 Dec 2026, so
 * they are a snapshot: update `views` (and `asOf`) to refresh. Thumbnails are in public/x/<id>.webp.
 */
export const xAsOf = "15 Dec 2026";
const url = (id: string) => `https://x.com/TheArnabSaha/status/${id}`;

export interface XPost {
  id: string;
  url: string;
  views: number;
  date: string;
  title: string;
  text: string;
  /** thumbnail in /public/x */
  thumb?: string;
}

/** time-lapses and recordings of me studying and learning (AI, system design, cloud), most viewed first */
export const learning: XPost[] = [
  {
    id: "1998071037846786306",
    date: "8 Dec 2025",
    views: 14582,
    title: "Day 131/180: winter arc, day one",
    text: "Restarted the GenAI course, revised all the GenAI concepts I'd learned, and noticed LangChain has a new website.",
  },
  {
    id: "2009307705077649532",
    date: "8 Jan 2026",
    views: 12742,
    title: "Day 140/180: multi-agent pattern",
    text: "GenAI course day: worked on a multi-agent pattern project and learned about human-in-the-loop.",
  },
  {
    id: "2019708626513142224",
    date: "6 Feb 2026",
    views: 11474,
    title: "Day 143/180: AWS SAA exam night",
    text: "Another day studying for the AWS Solutions Architect exam, which I took that night.",
  },
  {
    id: "2000253926067867839",
    date: "14 Dec 2025",
    views: 10197,
    title: "Day 137/180: prompt enhancer",
    text: "GenAI course day: added a multiple-models feature to my prompt enhancer.",
  },
  {
    id: "2049507567752380455",
    date: "29 Apr 2026",
    views: 9241,
    title: "Day 163/180: system design",
    text: "Started learning system design: the basic jargon (HLD, LLD) and the overall picture, then wrote my notes up as a Medium article.",
  },
  {
    id: "2072600940285436249",
    date: "2 Jul 2026",
    views: 8690,
    title: "Day 1/180: the deep dive begins",
    text: "Timelapses are back: a new 180 days on GenAI, system design and cloud.",
  },
].map((p) => ({ ...p, url: url(p.id), thumb: `/x/${p.id}.webp` }));

export interface Brand {
  name: string;
  /** X handle without @ */
  handle: string;
  /** wordmark colours (a styled wordmark stands in for an official logo) */
  mark: { bg: string; fg: string };
  posts: XPost[];
}

/** brands I made posts for (videos on my timeline). Order: most viewed first. */
export const brands: Brand[] = [
  {
    name: "Runable",
    handle: "runable_hq",
    mark: { bg: "#111111", fg: "#ffffff" },
    posts: [
      {
        id: "2083796944502378649",
        date: "2 Aug 2026",
        views: 1484,
        title: "Meet by Runable",
        text: "A meeting bot that connects to your calendar, joins Meet, Zoom and Teams, and records the whole meeting.",
      },
      {
        id: "2086111915588366345",
        date: "8 Aug 2026",
        views: 1370,
        title: "Seedance 2.5 on Runable",
        text: "Playing with Seedance 2.5 on Runable: the quality is wild.",
      },
      {
        id: "2085263307758551172",
        date: "6 Aug 2026",
        views: 945,
        title: "Alumni Finder workflow",
        text: "Find alumni from your college who work at great companies and could refer you, with a Runable workflow.",
      },
    ].map((p) => ({ ...p, url: url(p.id) })),
  },
  {
    name: "Blackbox AI",
    handle: "blackboxai",
    mark: { bg: "#ccff00", fg: "#0b0b0b" },
    posts: [
      {
        id: "2009950904674656744",
        date: "10 Jan 2026",
        views: 41062,
        title: "CREDENZA, an AI resume builder",
        text: "A Next.js, Tailwind and shadcn resume builder with a rich-text and LaTeX editor, built with Blackbox AI.",
      },
      {
        id: "2009897046682284398",
        date: "10 Jan 2026",
        views: 21884,
        title: "Landing page sneak peek",
        text: "The landing page of the resume builder, made with Blackbox AI.",
      },
      {
        id: "2012380448136253474",
        date: "17 Jan 2026",
        views: 10290,
        title: "Making games with Blackbox AI",
        text: "Going to make some games with Blackbox AI today.",
      },
    ].map((p) => ({ ...p, url: url(p.id) })),
  },
];

export const xCopy = {
  learningTitle: "Learning in public",
  learningText: "Time-lapses of me studying: GenAI, system design, cloud and exams. Tap one to watch it on X.",
  brandsTitle: "Brands I've worked with",
  brandsText: "Posts I made for tools I use and like.",
  views: "views",
  watch: "Watch on X",
  openPost: "Open post",
  follow: "Follow @TheArnabSaha",
  profile: "https://x.com/TheArnabSaha",
};
