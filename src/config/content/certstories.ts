/**
 * The page behind each certificate card (/certs/<slug>/). Edit the story here.
 * Dates and view counts of the X posts come from the X API (read 15 Dec 2026). The credential links are from my CV.
 * Lines marked GUESS are my wording around facts from your posts: check them.
 */
export interface CertPost {
  id: string;
  date: string;
  views: number;
  label: string;
  /** a short quote from the post */
  quote: string;
}

export interface CertStory {
  slug: string;
  /** the code printed on the card art */
  code: string;
  /** the exam's full official name */
  full: string;
  /** when I earned it, as shown on the page */
  earned: string;
  /** where "earned" comes from */
  earnedNote: string;
  credential: { label: string; url: string };
  why: string[];
  how: string[];
  posts: CertPost[];
}

export const certStories: CertStory[] = [
  {
    slug: "aws-aip-c01",
    code: "AWS AIP-C01",
    full: "AWS Certified Generative AI Developer – Professional",
    earned: "31 Aug 2026",
    earnedNote: "the day I posted that I had passed",
    credential: {
      label: "Credly",
      url: "https://www.credly.com/badges/a2dd9ef1-19ce-4293-b3b9-9dfed1173288/public_url",
    },
    why: [
      "This is AWS's professional-level certification for putting generative AI into production: designing GenAI architectures, wiring foundation models into apps and workflows, building agentic AI, prompt engineering, and tuning for cost, performance, security and responsible AI.",
      "It matters to me because it is the work I actually do. I build LLM agents, RAG systems and MCP servers, and this is the credential that says so on the cloud I use most for it.",
    ],
    how: [
      "At PwC I had started learning AWS on the side, and it turned into a real interest. When I was already deep into GenAI, I found out that AWS has its own GenAI certification, and I went for it because it matched my LLM and agent work.",
      "My company paid for the voucher. I asked, my profile was strong enough, and the voucher came through in one day. I studied for it next to my deep dive into GenAI, system design and cloud, took the exam about two months later, and passed.",
    ],
    posts: [
      {
        id: "2074556675533730031",
        date: "7 Jul 2026",
        views: 2555,
        label: "Getting the voucher",
        quote:
          "Found that AWS has its own GenAi Certification. So, Took the opportunity and applied for the Voucher in my company and profile was too good so, i got…",
      },
      {
        id: "2094294885520281915",
        date: "31 Aug 2026",
        views: 1554,
        label: "Passing it",
        quote: "Finally GenAi Professional Certification Done",
      },
    ],
  },
  {
    slug: "aws-saa",
    code: "AWS SAA",
    full: "AWS Certified Solutions Architect – Associate",
    earned: "7 Feb 2026",
    earnedNote: "the day I posted my pass; I sat the exam the evening before",
    credential: {
      label: "Credly",
      url: "https://www.credly.com/badges/540ab3f9-98fb-4045-a5b9-337920b38a35/public_url",
    },
    why: [
      "The Solutions Architect – Associate shows that you can design secure, resilient, scalable and cost-aware systems on AWS using well-architected principles.",
      "It matters to me because my work at PwC was on Azure. Understanding the second big cloud, and designing on it rather than only clicking around, makes me a better engineer on either one.",
    ],
    how: [
      "While I was working at PwC I started learning AWS. It turned out to be a new interest rather than homework, so I kept pursuing it: first Cloud Practitioner, then this one.",
      "I studied around my office hours. In the week of the exam I was working about 12 hours a day, sat it that night, and posted the pass the next day.",
    ],
    posts: [
      {
        id: "2019708626513142224",
        date: "6 Feb 2026",
        views: 11474,
        label: "The night of the exam",
        quote: "Another day I Studied for the AWS SAA exam … Tonight is the exam, wish me luck 🤞",
      },
      {
        id: "2020114463995703739",
        date: "7 Feb 2026",
        views: 59065,
        label: "Passing it",
        quote: "Just Passed AWS-SAA 🔥",
      },
    ],
  },
  {
    slug: "aws-ccp",
    code: "AWS CCP",
    full: "AWS Certified Cloud Practitioner",
    earned: "21 Jan 2026",
    earnedNote: "the day I posted that I had passed",
    credential: {
      label: "Credly",
      url: "https://www.credly.com/badges/4bd0547f-d2f4-4553-b87b-9a0a1cb4a083/public_url",
    },
    why: [
      "Cloud Practitioner is AWS's foundational certification: the core services, how the cloud is billed and secured, and the vocabulary to talk about it with anyone.",
      "It matters to me because it was the first step into AWS, and everything after it (Solutions Architect, the GenAI Professional) builds on it.",
    ],
    how: [
      "This is where my AWS journey started. I was working at PwC on Azure and became curious about AWS, so I took the foundational exam first.",
      "I studied for a full day, took the exam, and passed it in under 30 minutes. My next goal was already the Solutions Architect.",
    ],
    posts: [
      {
        id: "2014025961856213363",
        date: "21 Jan 2026",
        views: 565,
        label: "Passing it",
        quote: "Update : Passed the exam under 30 mins 😋",
      },
      {
        id: "2014635917684928580",
        date: "23 Jan 2026",
        views: 2038,
        label: "My day log",
        quote: "Studied whole day for AWS Exam … Passed Exam in just 30 mins … Next goal : AZ-305 exam",
      },
    ],
  },
  {
    slug: "az-204",
    code: "AZ-204",
    full: "Microsoft Certified: Azure Developer Associate",
    earned: "See the credential for the exact date",
    earnedNote: "the Microsoft Learn page shows it",
    credential: {
      label: "Microsoft Learn",
      url: "https://learn.microsoft.com/api/credentials/share/en-gb/TheArnabSaha/D2C013C9188B6266?sharingId=107BCC2DB5600607",
    },
    why: [
      "Azure Developer Associate is about building cloud apps and services on Azure: compute, storage, security, and connecting services together.",
      "It matters to me because it is my daily work at PwC: Azure Functions, event-driven backends, CI/CD and the services around them.",
    ],
    how: [
      // GUESS: no post about AZ-204 exists, so this is written from the work I did at PwC
      "I earned this one alongside my Azure work at PwC. I was building backends on Azure Functions and running the infrastructure around them, so the exam covered things I used every week.",
    ],
    posts: [],
  },
  {
    slug: "az-104",
    code: "AZ-104",
    full: "Microsoft Certified: Azure Administrator Associate",
    earned: "6 Jan 2026",
    earnedNote: "the day I posted that I had passed",
    credential: {
      label: "Microsoft Learn",
      url: "https://learn.microsoft.com/en-us/users/thearnabsaha/credentials/e3a004c71e5eb0eb",
    },
    why: [
      "Azure Administrator Associate is about running Azure: virtual machines, networking, storage, identity, and monitoring and backups.",
      "It matters to me because at PwC I ran Azure infrastructure end to end: deployments, pipelines, monitoring, logging, releases and security.",
    ],
    how: [
      "My office asked me to complete AZ-104 and booked the exam, and I had almost no preparation at first. I gave myself a week of nothing but AZ-104 study.",
      "I passed it with a score of 858 and posted about it on 6 Jan 2026.",
    ],
    posts: [
      {
        id: "1936862942537871524",
        date: "22 Jun 2025",
        views: 1811,
        label: "Where it started",
        quote:
          "Got a mail from my office! Now I have to complete azure AZ-104 before 30th june, currently have zero preparation 😔",
      },
      {
        id: "2008610633940693450",
        date: "6 Jan 2026",
        views: 1618,
        label: "Passing it",
        quote: "Gave AZ-104 exam and passed with 858 marks 🥱",
      },
    ],
  },
  {
    slug: "az-900",
    code: "AZ-900",
    full: "Microsoft Certified: Azure Fundamentals",
    earned: "Early Feb 2025",
    earnedNote: "from my post about it, not from the credential page",
    credential: {
      label: "Microsoft Learn",
      url: "https://learn.microsoft.com/en-us/users/thearnabsaha/credentials/ff04dbcc8b95ded5",
    },
    why: [
      "Azure Fundamentals covers the core cloud ideas (shared responsibility, pricing, regions, identity, governance) and the main Azure services.",
      "It matters to me because it was my first cloud certification, and it gave me the vocabulary for everything after it.",
    ],
    how: [
      "I was already working with Azure at PwC, so I took the fundamentals first. It took me about two days to prepare.",
    ],
    posts: [
      {
        id: "1886386240431468953",
        date: "3 Feb 2025",
        views: 1025,
        label: "Preparing for it",
        quote: "It took merely two days to prepare.",
      },
    ],
  },
];

export const getCertStory = (slug: string) => certStories.find((c) => c.slug === slug);
