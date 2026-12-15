import type { Publication, SiteConfig } from "@/types/content";

/** Arnab Saha's content. Sources: CV (Lebenslauf, Dec 2026), github.com/thearnabsaha, Credly. */
const url = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://funky-portfolio-six.vercel.app").replace(/\/$/, "");
const email = "arnab.careersde@gmail.com";

export const site: SiteConfig = {
  name: { first: "ARNAB", last: "SAHA", full: "Arnab Saha" },
  role: "Full-Stack & Generative AI Engineer",
  description:
    "Arnab Saha is a full-stack and generative AI engineer in Berlin who builds production LLM agents, RAG systems and cloud-native web apps on Azure and AWS. Open to work in Germany.",
  url,
  locale: "en_US",
  email,
  location: "Berlin, Germany",
  timezone: { label: "UTC +1", iana: "Europe/Berlin" },
  availability: "Open to work in Germany",
  employer: { name: "PwC (until Nov 2026)", url: "https://www.pwc.com" },
  education: {
    school: "Indian Institute of Engineering Science and Technology, Shibpur",
    degree: "B.Tech, Computer Science & Technology",
    from: "2020",
    to: "2024",
  },
  hero: {
    tags: ["Full-stack + AI", "Open to work", "AWS + Azure"],
    subheading:
      "I build **production LLM agents**, **RAG systems** and **cloud-native web apps** on Azure and AWS. 2+ years at PwC, where I built products for **1,000+ PwC colleagues worldwide**. Now in Berlin.",
    scribble: "scroll to drop in ↓",
    ctas: [
      { label: "See my work", href: "/work/", primary: true },
      { label: "Contact", href: "#contact" },
    ],
  },
  contact: {
    pitch:
      "Hiring for a full-stack or AI engineering role in Germany? I hold a Chancenkarte with unrestricted work permission, so no visa sponsorship is needed. Email is the fastest way to reach me.",
    reachTitle: "Reach me",
    emailLabel: "Email",
    copyLabel: "Copy",
    copiedLabel: "Copied!",
    openLabel: "Open",
    basedIn: "Based in",
    sticker: "Let's ship something",
    tag: "AS",
    form: {
      title: "Send a message",
      web3formsKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || undefined,
      formsubmitTo: email,
      endpoint: "https://api.web3forms.com/submit",
      fromName: "Funky Portfolio contact form",
      fields: {
        name: { label: "Name", placeholder: "Your name", error: "Name is required" },
        email: { label: "Email", placeholder: "you@company.com", error: "Enter an email I can reply to" },
        message: { label: "Message", placeholder: "What are you building?", error: "Tell me a little about it" },
      },
      send: "Send message",
      sending: "Sending…",
      sent: "Sent. I'll get back to you soon.",
      failed: "That didn't go through. Email me directly:",
      opening: "Opening your email app with the message filled in.",
      subject: "Portfolio: message from {name}",
    },
  },
  socials: [
    { kind: "linkedin", label: "LinkedIn", handle: "thearnabsaha", href: "https://www.linkedin.com/in/thearnabsaha/" },
    { kind: "github", label: "GitHub", handle: "thearnabsaha", href: "https://github.com/thearnabsaha" },
    { kind: "x", label: "X", handle: "@TheArnabSaha", href: "https://x.com/TheArnabSaha" },
  ],
  resume: { title: "Résumé", href: "https://www.linkedin.com/in/thearnabsaha/", label: "On LinkedIn" },
  footnote: "Every graphic on this page is drawn in code. Design by Raghav Goel (raghavgoel.in), used with permission.",
};

export const publications: Publication[] = [];
