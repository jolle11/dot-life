import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "dot life — Visualiza tu vida en puntos";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const COLS = 46;
const ROWS = 15;
const STEP = 25.4;
const NOW = 9 * COLS + 27;

function dotGrid() {
  const dots = Array.from({ length: COLS * ROWS }, (_, i) => {
    const x = 28.5 + (i % COLS) * STEP;
    const y = 28.5 + Math.floor(i / COLS) * STEP;
    const isNow = i === NOW;
    const fill = isNow ? "#7c83ff" : i < NOW ? "#f4f4f5" : "#3a3a3f";
    return `<circle cx="${x}" cy="${y}" r="${isNow ? 17 : 7.5}" fill="${fill}"/>`;
  }).join("");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="410" viewBox="0 0 1200 410">${dots}</svg>`;
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}

export default async function OgImage() {
  const [regular, bold] = await Promise.all(
    ["Figtree-Regular.ttf", "Figtree-Bold.ttf"].map((file) =>
      readFile(join(process.cwd(), "assets", file)),
    ),
  );

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "#18181b",
        fontFamily: "Figtree",
      }}
    >
      {/* biome-ignore lint/performance/noImgElement: next/image is not available in ImageResponse */}
      <img src={dotGrid()} width={1200} height={410} alt="" />
      <div
        style={{
          fontSize: 104,
          lineHeight: 1,
          fontWeight: 700,
          color: "#fafafa",
          letterSpacing: "-0.04em",
          marginLeft: 44,
          marginTop: 18,
        }}
      >
        Estás aquí.
      </div>
      <div
        style={{
          display: "flex",
          gap: 16,
          fontSize: 32,
          marginLeft: 50,
          marginTop: 20,
        }}
      >
        <span style={{ color: "#fafafa", fontWeight: 700 }}>dot life</span>
        <span style={{ color: "#a1a1aa" }}>Tu vida, punto a punto</span>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: "Figtree", data: regular, weight: 400 },
        { name: "Figtree", data: bold, weight: 700 },
      ],
    },
  );
}
