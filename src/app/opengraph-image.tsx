import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/lib/siteConfig";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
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
          background: "linear-gradient(135deg, #6b0f1a 0%, #991b1b 55%, #4c0519 100%)",
          color: "#ffffff",
          padding: "64px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            padding: "10px 26px",
            borderRadius: "9999px",
            background: "rgba(0,0,0,0.28)",
            border: "1px solid rgba(252,211,77,0.45)",
            color: "#fde68a",
            fontSize: "24px",
            fontWeight: 700,
            letterSpacing: "2px",
            textTransform: "uppercase",
            marginBottom: "28px",
          }}
        >
          Toán &amp; Tiếng Anh · Miễn phí
        </div>
        <div
          style={{
            fontSize: "66px",
            fontWeight: 900,
            color: "#fcd34d",
            lineHeight: 1.15,
            maxWidth: "980px",
          }}
        >
          {SITE_CONFIG.title}
        </div>
        <div
          style={{
            marginTop: "28px",
            fontSize: "28px",
            color: "rgba(255,255,255,0.92)",
            maxWidth: "880px",
            lineHeight: 1.4,
          }}
        >
          Flashcard từ vựng · Chuyên đề trắc nghiệm · Biển báo · Đề thực chiến &amp; Gia sư AI
        </div>
      </div>
    ),
    { ...size }
  );
}
