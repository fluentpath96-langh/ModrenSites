import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "ModernSites | Premium Website Design & Development in Lahore";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  const logoBuffer = fs.readFileSync(
    path.join(process.cwd(), "public", "logo.png")
  );
  const logoBase64 = `data:image/png;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background:
            "radial-gradient(circle at 20% 20%, rgba(124, 58, 237, 0.35), transparent 45%), radial-gradient(circle at 80% 80%, rgba(6, 182, 212, 0.28), transparent 45%), #07070A",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
          padding: "64px",
        }}
      >
        <img
          src={logoBase64}
          alt="ModernSites logo"
          width={480}
          height={127}
          style={{ objectFit: "contain" }}
        />
        <div
          style={{
            marginTop: 32,
            fontSize: 28,
            color: "#CBD5E1",
            textAlign: "center",
            maxWidth: 820,
          }}
        >
          Premium Website Design &amp; Development in Lahore
        </div>
      </div>
    ),
    { ...size }
  );
}
