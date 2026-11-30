import { ImageResponse } from "next/og";

export const alt = "Geoffroy Boccon-Liaudet - Data & AI Engineer";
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
          background: "#F6F4EE",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              width: 64,
              height: 3,
              background: "#C8503A",
              marginBottom: 32,
            }}
          />
          <div
            style={{
              display: "flex",
              fontSize: 64,
              fontWeight: 700,
              color: "#221F18",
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
              color: "#C8503A",
              textAlign: "center",
            }}
          >
            Data & AI Engineer
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
