/**
 * Issuer marks for certificate cards. Add the owner's issuers here as SVG paths (Simple Icons, CC0, is a good source:
 * https://simpleicons.org). "generic" is a neutral placeholder badge written for this skill.
 */
export type LogoPart = { d: string; fill?: string; stroke?: string; width?: number };
export type LogoArt = { viewBox: string; parts: LogoPart[] };

export const issuerLogos = {
  generic: {
    viewBox: "0 0 24 24",
    parts: [{ d: "M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 20.9l1.6-7L2 9.2l7.1-.6Z", fill: "#2b2b2b" }],
  },
  microsoft: {
    viewBox: "0 0 24 24",
    parts: [
      { d: "M1 1h10.5v10.5H1z", fill: "#F25022" },
      { d: "M12.5 1H23v10.5H12.5z", fill: "#7FBA00" },
      { d: "M1 12.5h10.5V23H1z", fill: "#00A4EF" },
      { d: "M12.5 12.5H23V23H12.5z", fill: "#FFB900" },
    ],
  },
  aws: {
    viewBox: "0 0 24 24",
    parts: [
      { d: "M2 3h20v13H2z", fill: "#232F3E" },
      { d: "M4 18.5c5 3 11 3 16 0", stroke: "#FF9900", width: 2 },
      { d: "M17.6 17.3l2.9 1.1-1.1 2.8", stroke: "#FF9900", width: 2 },
    ],
  },
} satisfies Record<string, LogoArt>;

export type IssuerLogo = keyof typeof issuerLogos;
