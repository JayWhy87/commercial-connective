import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Commercial Connective — Property Tools & Advisory";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #0D1B2A 0%, #1B2D45 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
        }}
      >
        {/* Icon */}
        <div
          style={{
            display: "flex",
            gap: "16px",
            alignItems: "flex-end",
            marginBottom: "32px",
          }}
        >
          <div
            style={{
              width: "40px",
              height: "80px",
              background: "#00D4AA",
              borderRadius: "6px 6px 0 0",
            }}
          />
          <div
            style={{
              width: "40px",
              height: "60px",
              background: "#FF8800",
              borderRadius: "6px 6px 0 0",
            }}
          />
          <div
            style={{
              width: "40px",
              height: "100px",
              background: "#00D4AA",
              borderRadius: "6px 6px 0 0",
            }}
          />
        </div>

        <div
          style={{
            fontSize: "56px",
            fontWeight: 800,
            color: "#F0F4F8",
            letterSpacing: "-1px",
          }}
        >
          Commercial Connective
        </div>
        <div
          style={{
            fontSize: "24px",
            color: "#00D4AA",
            marginTop: "12px",
            letterSpacing: "4px",
            textTransform: "uppercase",
          }}
        >
          Property Tools & Advisory
        </div>
        <div
          style={{
            width: "120px",
            height: "4px",
            background: "#FF8800",
            borderRadius: "2px",
            marginTop: "24px",
          }}
        />
      </div>
    ),
    { ...size }
  );
}
