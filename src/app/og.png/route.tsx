import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/config/site";
import { colors } from "@/config/theme";
import { ogImage } from "@/config/seo";

export const dynamic = "force-static";

/** Share card: the name on the road, a race bib with the number 42, and the focus tags. */
export async function GET() {
  // the hero's display face, vendored because the image renderer can't read next/font's woff2
  const bowlby = await readFile(join(process.cwd(), "src/assets/fonts/BowlbyOne-Regular.ttf"));
  const ink = colors.ink;
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: colors.paper,
        padding: 64,
        color: ink,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 22,
          letterSpacing: 1,
          textTransform: "uppercase",
        }}
      >
        <span>{site.name.full} / portfolio</span>
        <span style={{ background: ink, color: colors.acid, padding: "8px 18px", borderRadius: 40 }}>
          {site.availability}
        </span>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "flex-start" }}>
          <span
            style={{
              fontSize: 178,
              lineHeight: 0.9,
              letterSpacing: -6,
              textShadow: `10px 10px 0 ${colors.pink}`,
            }}
          >
            {site.name.first.toUpperCase()}
          </span>
          <span
            style={{
              marginLeft: 24,
              marginTop: 10,
              fontSize: 54,
              background: colors.pink,
              border: `6px solid ${ink}`,
              padding: "6px 18px",
              transform: "rotate(-7deg)",
            }}
          >
            {site.name.last.toUpperCase()}
          </span>
        </div>
        {/* the road */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 30,
            marginTop: 28,
            marginLeft: -64,
            width: 1200,
            background: ink,
          }}
        >
          {Array.from({ length: 13 }, (_, i) => (
            <div key={i} style={{ width: 52, height: 5, background: colors.paper }} />
          ))}
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          right: 64,
          top: 372,
          width: 230,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          background: colors.white,
          border: `6px solid ${ink}`,
          borderRadius: 18,
          overflow: "hidden",
          transform: "rotate(6deg)",
        }}
      >
        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "center",
            background: colors.acid,
            borderBottom: `6px solid ${ink}`,
            padding: "10px 0",
            fontSize: 22,
            letterSpacing: 2,
          }}
        >
          PORTFOLIO
        </div>
        <span style={{ fontSize: 112, lineHeight: 1.1, letterSpacing: -4 }}>42</span>
      </div>
      <div style={{ display: "flex", gap: 16 }}>
        {site.hero.tags.map((t, i) => (
          <span
            key={t}
            style={{
              fontSize: 21,
              letterSpacing: 1,
              textTransform: "uppercase",
              border: `4px solid ${ink}`,
              padding: "8px 14px",
              background: i === 1 ? colors.acid : colors.paper,
            }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>,
    {
      width: ogImage.width,
      height: ogImage.height,
      fonts: [{ name: "Bowlby One", data: bowlby, weight: 400, style: "normal" }],
    },
  );
}
