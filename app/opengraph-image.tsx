import { ImageResponse } from "next/og";

export const alt = "Geoffroy Boccon-Liaudet - Software Engineer, Full Stack";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundImage:
            "linear-gradient(135deg, #1a0b2e 0%, #0c1d3e 100%)",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -80,
            left: -80,
            width: 320,
            height: 320,
            borderRadius: "50%",
            background: "#f472b6",
            opacity: 0.25,
            filter: "blur(10px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -100,
            right: -60,
            width: 380,
            height: 380,
            borderRadius: "50%",
            background: "#38bdf8",
            opacity: 0.25,
            filter: "blur(10px)",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            zIndex: 1,
          }}
        >
          <div
            style={{
              display: "flex",
              width: 64,
              height: 4,
              background: "linear-gradient(90deg, #f472b6, #38bdf8)",
              marginBottom: 32,
              borderRadius: 2,
            }}
          />
          <div
            style={{
              display: "flex",
              fontSize: 64,
              fontWeight: 700,
              color: "#ffffff",
              textAlign: "center",
            }}
          >
            Geoffroy Boccon-Liaudet
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 20,
              fontSize: 32,
              color: "#38bdf8",
              textAlign: "center",
            }}
          >
            Software Engineer - Full Stack
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
