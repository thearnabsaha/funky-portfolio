import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/config/site";
import { colors } from "@/config/theme";

export const dynamic = "force-static";
const size = { width: 64, height: 64 };

/**
 * Favicon: a race bib with the AS monogram in the hero's display face, pinned at its corners. Bowlby One is read from
 * a vendored TTF at build time (the image renderer can't read the woff2 next/font serves); nothing extra ships.
 */
export async function GET() {
  const bowlby = await readFile(join(process.cwd(), "src/assets/fonts/BowlbyOne-Regular.ttf"));
  const initials = site.name.first[0] + site.name.last[0];
  return new ImageResponse(
    <div style={{ width: 64, height: 64, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div
        style={{
          width: 62,
          height: 54,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          background: colors.white,
          border: `4px solid ${colors.ink}`,
          borderRadius: 9,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: "100%",
            height: 13,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 5px",
            background: colors.pink,
          }}
        >
          {[0, 1].map((i) => (
            <div key={i} style={{ width: 6, height: 6, borderRadius: 3, background: colors.ink }} />
          ))}
        </div>
        <span style={{ fontFamily: "Bowlby One", fontSize: 29, lineHeight: 1, letterSpacing: -2, color: colors.ink }}>
          {initials}
        </span>
      </div>
    </div>,
    { ...size, fonts: [{ name: "Bowlby One", data: bowlby, weight: 400, style: "normal" }] },
  );
}
