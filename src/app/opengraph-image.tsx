import { brandColors } from "@/common/brand";
import { KupassMark } from "@/components/ui/site-ui";
import { campaign } from "@/data/site";
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "Kupass: the offline password manager for Android";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The image renderer needs a static font. The browser uses the full variable font.
const font = await readFile(
  join(process.cwd(), "src/common/fonts/googlesansflex-og.ttf"),
);

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "52px 64px",
        color: brandColors.deep,
        background: brandColors.surface,
        fontFamily: "Google Sans Flex",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          fontSize: 56,
          letterSpacing: "-0.05em",
        }}
      >
        <KupassMark size={58} />
        {campaign.wordmark}
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          fontSize: 108,
          letterSpacing: "-0.04em",
          lineHeight: 1,
        }}
      >
        <div
          style={{
            display: "flex",
            padding: "10px 34px 18px",
            color: brandColors.mint,
            background: brandColors.deep,
          }}
        >
          {campaign.taglineLines[0]}
        </div>
        <div
          style={{
            display: "flex",
            marginLeft: 90,
            padding: "10px 34px 18px",
            color: brandColors.night,
            background: brandColors.lime,
          }}
        >
          {campaign.taglineLines[1]}
        </div>
      </div>
      <div style={{ display: "flex", fontSize: 29, letterSpacing: "-0.025em" }}>
        {campaign.summary}
      </div>
    </div>,
    {
      ...size,
      fonts: [{ name: "Google Sans Flex", data: font, weight: 400 }],
    },
  );
}
