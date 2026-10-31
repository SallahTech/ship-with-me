import { ImageResponse } from "next/og"
import fs from "fs"
import path from "path"

export const runtime = "nodejs"
export const alt = "SallahTech — Ship With Me"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const stencilFont = fs.readFileSync(
  path.join(process.cwd(), "app/og-fonts/BigShouldersStencilDisplay-800.ttf")
)
const monoFont = fs.readFileSync(path.join(process.cwd(), "app/og-fonts/IBMPlexMono-500.ttf"))

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0B1E2D",
          padding: "68px 76px",
        }}
      >
        {/* Brand row */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: "50%",
              border: "4px solid #FF6A2C",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#EAF1F2",
              fontFamily: "mono",
              fontSize: 24,
            }}
          >
            ST
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontFamily: "stencil",
                fontSize: 32,
                color: "#EAF1F2",
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              SallahTech
            </span>
            <span
              style={{
                fontFamily: "mono",
                fontSize: 15,
                color: "#8CA3AE",
                letterSpacing: 3,
                textTransform: "uppercase",
              }}
            >
              · Ship With Me
            </span>
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              fontFamily: "mono",
              fontSize: 18,
              color: "#FF6A2C",
              letterSpacing: 4,
              textTransform: "uppercase",
              marginBottom: 22,
            }}
          >
            Manifest No. SWM-204
          </span>
          <span
            style={{
              fontFamily: "stencil",
              fontSize: 84,
              color: "#EAF1F2",
              lineHeight: 0.98,
              textTransform: "uppercase",
              letterSpacing: 1,
            }}
          >
            Ship clean code.
          </span>
          <span
            style={{
              fontFamily: "stencil",
              fontSize: 84,
              color: "#EAF1F2",
              lineHeight: 0.98,
              textTransform: "uppercase",
              letterSpacing: 1,
            }}
          >
            Ship it fast.
          </span>
        </div>

        {/* Tagline */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", width: 140, height: 3, backgroundColor: "#FF6A2C", marginBottom: 24 }} />
          <div
            style={{
              display: "flex",
              fontFamily: "mono",
              fontSize: 20,
              color: "#8CA3AE",
            }}
          >
            Freelance software for founders who need a working product, not a slide deck.
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "stencil", data: stencilFont, weight: 800, style: "normal" },
        { name: "mono", data: monoFont, weight: 500, style: "normal" },
      ],
    }
  )
}
