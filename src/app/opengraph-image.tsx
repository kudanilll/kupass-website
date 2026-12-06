import { ImageResponse } from "next/og";

export const alt = "Kupass: the offline password manager for Android";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Default font: the renderer cannot parse the variable Google Sans Flex TTF.
export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 72,
        color: "#004d25",
        background:
          "radial-gradient(120% 70% at 50% 110%, #004d25 0%, #008c45 25%, #afec2c 55%, #dffbc0 75%, #f7faee 95%)",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 40,
          fontWeight: 700,
          letterSpacing: -1,
        }}
      >
        kupass
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 190,
          fontWeight: 700,
          letterSpacing: -10,
          lineHeight: 0.9,
          color: "#008c45",
        }}
      >
        Stay secure
      </div>
      <div style={{ display: "flex", fontSize: 36, color: "#f7faee" }}>
        The offline, open-source password manager for Android
      </div>
    </div>,
    size,
  );
}
