import type { DeckArt, Project } from "@/types/content";

/**
 * Case studies for the four featured apps (pages at /work/<slug>). Facts come from each repo (README, commits) and the
 * build history with my bots; lines marked GUESS in the notes of the report were not in any source.
 */
export interface CaseStudy {
  slug: string;
  name: string;
  tagline: string;
  kind: string;
  year: string;
  summary: string;
  stack: string[];
  origin: string[];
  features: string[];
  problems: { title: string; text: string }[];
  learned: string[];
  live?: { url: string; note?: string };
  /** public repo URL; when missing the page says "private repo" */
  repo?: string;
  shots: { src: string; alt: string }[];
  /** deck on the home page */
  deck: {
    problem: string;
    built: string;
    art: DeckArt;
    lines: string[];
    colors: Project["colors"];
    meta: string;
    category: string;
    result: Project["result"];
  };
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "finance-pro",
    name: "Finance Pro",
    tagline: "Every rupee, every euro, one quiet ledger.",
    kind: "Personal finance PWA",
    year: "2026",
    summary:
      "My own money tracker, in rupees and euros. Live balances, card dues, loan EMIs, budgets and net worth, on my iPhone and inside my AI assistant.",
    stack: [
      "Next.js 16 (App Router)",
      "React",
      "TypeScript",
      "Neon Postgres (serverless HTTP driver)",
      "shadcn/ui",
      "Hand-written service worker (PWA)",
      "MCP server with OAuth 2.1",
      "Vercel Hobby",
    ],
    origin: [
      "It started as my own expense tracker that lived in a Google Sheet. I asked my finance bot to turn it into a real website, and that became arnab-finance: a Next.js PWA on top of the sheet, with an MCP server so I could log things just by talking to my finance bot.",
      "Everything had to run on free tiers, so the first version used Vercel Hobby and the Google Sheets API as its database.",
      "On 9 November 2026 I asked for a pro version: the same pages and design, but a real Postgres database instead of a spreadsheet. Finance Pro copies the first app and swaps the data layer for Neon.",
    ],
    features: [
      "Dashboard with a month switcher, plus pages for expenses, income, balances and transfers, net worth, loans and budgets.",
      "Every amount in both rupees and euros. Each entry converts at the ECB rate of its own date; balances use today's rate.",
      "Reminders for loan EMIs, card bills, low balances and budgets at 90% or more.",
      'Installable PWA with an offline page, a bottom tab bar on phones and an "update available" prompt after each deploy.',
      "MCP server so AI apps (Claude, ChatGPT, Cursor and others) can read and write the ledger. It supports OAuth 2.1 for hosted apps and a bearer key for scripts.",
      "Login with a signed session cookie and rate-limited attempts; CSV export; a public landing page that uses made-up sample numbers.",
    ],
    problems: [
      {
        title: "The spreadsheet was slow",
        text: "Every page had to read the sheet again, and a tab sometimes crashed with a server error. I added caching first, then moved all data to Postgres and read every table in one round trip, cached under a tag that every write expires.",
      },
      {
        title: "No cron on the free plan",
        text: "Vercel's free plan only allows one cron job a day, so the sheet version refreshed on a 6-hour expiry plus a Refresh button. Direct edits in the database still show up only after Refresh.",
      },
      {
        title: "The tab bar scrolled away on iPhone",
        text: 'On iPhone Safari the bottom bar was "fixed" but moved with the page, because the shell around it became the reference for fixed positioning. I had to find that by testing on a real phone.',
      },
      {
        title: "Getting AI apps to connect",
        text: "Some AI apps will not connect to a remote MCP server with a simple key, so I built OAuth 2.1 with PKCE, dynamic client registration and token rotation, storing only hashes.",
      },
    ],
    learned: [
      "A spreadsheet is a good first database for a prototype and a poor one for an app you use every day.",
      "Caching by tag and expiring it on every write beats timers.",
      "Fixed positions and safe areas have to be checked on a real iPhone, not only in a desktop browser.",
      "For anything with money in it, keep secrets out of the code and keep tokens hashed.",
    ],
    live: {
      url: "https://finance-pro-vert.vercel.app",
      note: "The landing page is public; the app itself needs my login.",
    },
    shots: [
      { src: "/work/finance-pro-1.webp", alt: "Finance Pro landing page on a phone, with the sample data label" },
    ],
    deck: {
      problem: "My money tracker was a Google Sheet: slow, and hard to connect to anything else.",
      built: "A Next.js PWA on Neon Postgres, in rupees and euros, with an MCP server.",
      art: "monitor",
      lines: ["FINANCE", "PRO"],
      colors: { bg: "acid", title: "ink", shadow: "pink", band: "ink", bandText: "paper" },
      meta: "2026",
      category: "Personal finance",
      result: { value: "₹ + €", unit: "One ledger in two currencies, backed by Postgres" },
    },
  },
  {
    slug: "lifeos",
    name: "LifeOS",
    tagline: "One line. Every hour.",
    kind: "Daily time log, offline-first PWA",
    year: "2026",
    summary:
      "A 24-slot log for my day. I write what I did each hour, and it adds up on a clean daily receipt so I can see where the time goes.",
    stack: [
      "Next.js 16",
      "React 19",
      "Tailwind CSS 4",
      "Zustand",
      "shadcn/ui",
      "MongoDB",
      "JWT login",
      "MCP server (mcp-handler)",
      "Service worker",
      "Vercel",
    ],
    origin: [
      "LifeOS v1 went into GitHub on 7 April 2026, rewritten from an Express backend into a Next.js app with API routes, with local storage first and a background sync.",
      "The core idea is the Time Arena: a 24-hour, hour-by-hour log of what I did.",
      "Over the next months it grew notes, a journal, to-dos, reminders and an AI diary, then I cut most of them again. By November it was back to the one thing it was built for.",
    ],
    features: [
      "Time Arena: 24 slots, one line each, with the current hour scrolled into view and Enter moving to the next slot.",
      "Offline-first: edits save to local storage instantly and sync to the database five seconds after I stop typing. If I close the app mid-edit, a keepalive request still sends the changes.",
      "Installable on the iPhone home screen, with an app icon, launch screens and an animated splash.",
      "Light, dark and system themes, and a CSV export.",
      "An MCP server with per-user API keys (stored as SHA-256 hashes), so an AI assistant can read a day, fill slots and get a daily summary.",
      "A public landing page with a live 24-hour ring.",
    ],
    problems: [
      {
        title: "Feature creep",
        text: "I added notes, a journal, to-dos, reminders and an AI diary, and removed them again one by one (the last two on 9 November). Each time the app got faster and clearer.",
      },
      {
        title: "The bottom bar on iOS",
        text: "More commits fix the bottom navigation than anything else: floating bars, dead space under it, a black gap when the keyboard opens, and finally a slimmer bar in the installed PWA.",
      },
      {
        title: "Stale service worker caches",
        text: "An old service worker kept serving outdated code chunks. I made it purge obsolete caches and bump a cache version on each release.",
      },
      {
        title: "Switching databases",
        text: "I moved from PostgreSQL to MongoDB on 31 August 2026 while removing the AI features.",
      },
    ],
    learned: [
      "Small apps stay good by saying no: most of the features I removed were never missed.",
      "Writing to local storage first makes an app feel instant, as long as the sync has a clear retry story.",
      "PWAs on iOS need their own testing: safe areas, keyboards and cached code behave differently from the browser.",
    ],
    live: { url: "https://lifeos-pearl-alpha.vercel.app" },
    repo: "https://github.com/thearnabsaha/lifeos",
    shots: [{ src: "/work/lifeos-1.webp", alt: "LifeOS landing page on a phone: One line. Every hour." }],
    deck: {
      problem: "I wanted to see where my hours actually go.",
      built: "A 24-slot daily log that saves offline first and syncs in the background.",
      art: "stream",
      lines: ["LIFE", "OS"],
      colors: { bg: "cyan", title: "ink", shadow: "pink", band: "ink", bandText: "paper" },
      meta: "2026",
      category: "Time tracking",
      result: { value: "24 slots", unit: "One line for every hour of the day" },
    },
  },
  {
    slug: "fortis",
    name: "Fortis",
    tagline: "Every lift, itemised.",
    kind: "Gym tracker PWA (repo: lift-receipt)",
    year: "2026",
    summary:
      "A fast, no-nonsense gym log modelled on Strong. I tap in my sets, get my next weight suggested, and every session prints like a receipt. It works on my iPhone, offline, or through my AI.",
    stack: [
      "Next.js 16",
      "React 19",
      "Tailwind CSS 4",
      "shadcn/ui",
      "Drizzle ORM",
      "Neon Postgres",
      "Better Auth",
      "MCP server (mcp-handler)",
      "IndexedDB offline queue",
      "Service worker",
    ],
    origin: [
      "I wanted the Strong workout tracker as an app I own: the same feel, built with Next.js and shadcn in my own design style, hosted free on Vercel and committed to GitHub.",
      "I asked for it as a PWA, with an MCP server so my fitness bot could log workouts and read my progress.",
      "It was first called Lift Receipt. Later I asked for a Greek or Latin name, picked from a list of suggestions, and renamed everything to Fortis.",
    ],
    features: [
      "Workout logging with weight, reps and RPE, set types, previous-set column, supersets, a live timer and a rest timer that starts when a set is done.",
      "A library of 171 built-in exercises plus custom ones, with favourites, search, muscle and equipment filters, and demo videos.",
      "Routines in folders, and a public share link that someone else can import.",
      "History as a list or a calendar with streaks, receipt-style session pages with PR badges, and a muscle map of what I trained.",
      "Progress charts, measurements, a plate calculator and a 1RM calculator.",
      "Suggested next weights, a PR history page, CSV import from Strong, Hevy and FitNotes, and export.",
      "Installable PWA with an offline queue that syncs when the signal is back, and an MCP server with coaching tools.",
    ],
    problems: [
      {
        title: "Small things that break a workout",
        text: "I hit a bug where changing everything below a set did not work, an old workout I could not delete, a workout that kept running until I removed it, and no sound when a set was done. I wrote them down and fixed them one by one.",
      },
      {
        title: "Opening the app paused my music",
        text: "The app grabbed audio when it opened and paused YouTube Music. I reported it and it was fixed.",
      },
      {
        title: "Slow on a phone",
        text: "Tapping a nav item felt slow, and at one point the whole app was slow enough that I stopped everything to fix it.",
      },
      {
        title: "It only worked through my bot",
        text: "At first some actions, like adding measurements, only worked through the AI. I changed it so anyone can use Fortis fully without an assistant.",
      },
      {
        title: "Not better than everyone",
        text: "My honest comparison: Hevy and Strong are still ahead overall, with Apple Watch apps and Apple Health sync. Fortis is a PWA, so it has neither.",
      },
      {
        title: "Borrowed artwork",
        text: "The muscle map reuses MIT-licensed path data from MuscleMap via openGym. I credit it in a NOTICE file and use no openGym visual media.",
      },
    ],
    learned: [
      "A clone teaches you how much small interaction detail makes an app feel right: carrying the last weight forward, sounds, swipe to delete.",
      "Offline-first matters in a gym with bad signal.",
      "Check the licence before you reuse someone's drawings or data.",
    ],
    live: { url: "https://lift-receipt.vercel.app" },
    repo: "https://github.com/thearnabsaha/lift-receipt",
    shots: [
      { src: "/work/fortis-1.webp", alt: "Fortis landing page on a phone: Every lift, itemised." },
      { src: "/work/fortis-2.webp", alt: "Fortis landing page: features and a sample session receipt" },
    ],
    deck: {
      problem: "I wanted Strong-style logging as an app I own.",
      built: "A PWA gym log with an offline queue, routines, charts and an MCP coach.",
      art: "upload",
      lines: ["FORTIS"],
      colors: { bg: "pink", title: "ink", shadow: "acid", band: "ink", bandText: "paper" },
      meta: "2026",
      category: "Fitness",
      result: { value: "171", unit: "Built-in exercises, offline logging and an MCP coach" },
    },
  },
  {
    slug: "klick",
    name: "Klick",
    tagline: "German that finally clicks.",
    kind: "German vocabulary game, mobile-first PWA (repo: match-pairs)",
    year: "2026",
    summary:
      "My own German vocabulary, played as games: matching pairs, der/die/das, and typing. A heat system pulls the words I keep missing back to the front until they stick.",
    stack: [
      "Next.js 16",
      "Tailwind CSS 4",
      "Neon Postgres",
      "MCP server (mcp-handler)",
      "motion",
      "Edge TTS neural German voice",
      "Web Audio sound effects",
      "PWA",
      "Vercel",
    ],
    origin: [
      "On 30 October 2026 I asked for a matching app with an MCP server, like Fortis: German tiles on one side, English on the other, Duolingo's feel mixed with my own style.",
      "I did not want built-in lessons. I choose the words, and my German bot adds them to lists through the MCP server.",
      "It was first called Match Pairs. After I noticed two loading skeletons and asked for name ideas, I picked Klick and made the icon and splash to match.",
    ],
    features: [
      "Matching Pairs with a rolling board: when I match a pair, a new word appears after my next match, and the finish screen lists what I got right and wrong.",
      "Der / Die / Das for nouns, and Type It for typing English to German and German to English, with separate mastery for each direction.",
      "Mastery Heat: an adaptive scheduler that brings weak words back more often, and pushes harder on the last 10% of a word list.",
      "German words are spoken on tap with a neural voice, with Google TTS and the browser voice as fallbacks, plus synthesized correct, wrong and combo sounds.",
      "Word lists as accordions that can be hidden, themes, and a public landing page.",
      "An MCP server with tools to add words, manage lists, show weak words and stats.",
    ],
    problems: [
      {
        title: "Taps that needed two tries on iPhone",
        text: "The navigation sometimes needed several taps. I rebuilt the tap handling around pointer events and a persistent shell until one tap always worked.",
      },
      {
        title: "The iPhone keyboard",
        text: "iOS shows a small suggestion bar above the keyboard in the typing game. I tried an in-app QWERTZ keyboard and a different layout, disliked both, and went back to the earlier layout.",
      },
      {
        title: "An oversized tab bar",
        text: "iOS Safari sometimes reported a bottom safe area of about 102px instead of 34px while scrolling. I clamped it, then reverted that change later.",
      },
      {
        title: "Too slow",
        text: "The Words page was server-rendering about 3 MB of HTML. I moved to a compact API and a cache-first client so it loads almost instantly.",
      },
      {
        title: "Spaced review that never ended",
        text: "My spaced-repetition mode lagged and then would not stop. I bounded the sessions, then switched the whole feature off behind a flag for now.",
      },
    ],
    learned: [
      "Optimistic updates make a game feel fast, but the save has to be reliable.",
      "Mobile Safari is its own platform: test taps, keyboards and safe areas on a real phone.",
      "Know the algorithm you ship. I asked for it explained, and changed it twice because it did not match how I learn.",
    ],
    live: {
      url: "https://match-pairs-alpha.vercel.app/welcome",
      note: "The landing page is public; the app needs my login.",
    },
    shots: [
      { src: "/work/klick-1.webp", alt: "Klick landing page on a phone: German that finally clicks." },
      { src: "/work/klick-2.webp", alt: "Klick landing page: how it works in three steps" },
    ],
    deck: {
      problem: "I wanted to drill my own German words, not someone else's lessons.",
      built: "Three games driven by a heat score, plus an MCP server my German bot uses to add words.",
      art: "lyrics",
      lines: ["KLICK"],
      colors: { bg: "blue", title: "white", shadow: "ink", band: "pink", bandText: "ink" },
      meta: "2026",
      category: "German learning",
      result: { value: "3 games", unit: "Matching, articles and typing, driven by a heat score" },
    },
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);

/** the lead decks on the home page */
export const featuredProjects: Project[] = caseStudies.map((c) => ({
  name: c.name.toUpperCase(),
  art: c.deck.art,
  lines: c.deck.lines,
  colors: c.deck.colors,
  meta: c.deck.meta,
  tag: c.tagline,
  category: c.deck.category,
  problem: c.deck.problem,
  built: c.deck.built,
  result: c.deck.result,
  stack: c.stack.slice(0, 6),
  summary: c.summary,
  features: c.features.slice(0, 4),
  live: c.live?.url,
  repo: c.repo,
  page: "/work/" + c.slug + "/",
}));
