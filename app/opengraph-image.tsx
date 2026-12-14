import { ImageResponse } from "next/og";

export const alt = "Keith Vuong — Full-stack Developer in Ho Chi Minh City";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#fafbfc",
        color: "#151c29",
        padding: "64px 72px",
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          fontSize: 24,
          color: "#465167",
        }}
      >
        <span>Full-stack Developer</span>
        <span>Ho Chi Minh City, Vietnam</span>
      </div>
      <div style={{ display: "flex", fontSize: 116, letterSpacing: "-7px" }}>
        Keith Vuong<span style={{ color: "#234ca7" }}>.</span>
      </div>
      <div
        style={{
          display: "flex",
          borderTop: "1px solid #dce1e9",
          paddingTop: 28,
          fontSize: 28,
        }}
      >
        Responsive interfaces. Secure APIs. Cloud-ready systems.
      </div>
    </div>,
    size,
  );
}
