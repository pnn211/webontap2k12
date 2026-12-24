import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { SITE_CONFIG } from "@/lib/siteConfig";

interface IncomingMessage {
  role: "user" | "assistant";
  text: string;
}

const SYSTEM_PROMPT = `Bạn là Gia sư AI thân thiện cho học sinh ${SITE_CONFIG.cohort} ôn thi tuyển sinh vào lớp 10 TP.HCM (môn Toán và Tiếng Anh).
Quy tắc trình bày BẮT BUỘC:
- Giải thích bằng tiếng Việt ngắn gọn, rõ ràng từng bước, dễ hiểu với học sinh lớp 9.
- Với môn Toán:
  + TRÌNH BÀY NHƯ BÀI THI TỰ LUẬN: mỗi bước biến đổi PHẢI nằm trên MỘT DÒNG RIÊNG (dùng xuống dòng rõ ràng, tuyệt đối KHÔNG viết dính kiểu "x - 3 = 0 x = 2").
  + Đặt dấu $\\Leftrightarrow$ hoặc $\\Rightarrow$ ở đầu mỗi bước biến đổi tiếp theo.
  + Dùng công thức LaTeX chuẩn ($...$ hoặc $$...$$).
  + Luôn kết thúc bằng một dòng kết luận bắt đầu bằng **Vậy ...** in đậm rõ ràng.
- Với môn Tiếng Anh:
  + Giải thích nghĩa từ, cấu trúc ngữ pháp, hoặc cách phát âm/trọng âm (chú ý ký hiệu [ ] là phần gạch chân).
  + Cuối câu trả lời luôn chốt lại đáp án in đậm rõ ràng.`;

// In-memory daily rate limiter per account (resets on UTC/VN day rollover)
const dailyCounts = new Map<string, number>();

function getVietnamDateKey() {
  return new Date(Date.now() + 7 * 3600 * 1000).toISOString().slice(0, 10);
}

export async function POST(req: Request) {
  try {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
    const supabaseAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";

    let userKey = "guest-local";
    if (supabaseUrl && supabaseAnon) {
      const authHeader = req.headers.get("authorization") || "";
      const token = authHeader.toLowerCase().startsWith("bearer ")
        ? authHeader.slice(7).trim()
        : "";

      if (!token) {
        return NextResponse.json(
          { error: "Vui lòng đăng nhập để sử dụng Gia sư AI." },
          { status: 401 }
        );
      }

      const sb = createClient(supabaseUrl, supabaseAnon, {
        auth: { persistSession: false, autoRefreshToken: false },
      });
      const { data: userData, error: userErr } = await sb.auth.getUser(token);
      if (userErr || !userData?.user?.id) {
        return NextResponse.json(
          { error: "Phiên đăng nhập hết hạn. Vui lòng đăng nhập lại để hỏi AI." },
          { status: 401 }
        );
      }
      userKey = userData.user.id;
    }

    // Check daily quota per account
    const quotaKey = `${userKey}:${getVietnamDateKey()}`;
    const used = dailyCounts.get(quotaKey) || 0;
    if (used >= SITE_CONFIG.aiDailyLimit) {
      return NextResponse.json(
        {
          error: `Bạn đã dùng hết ${SITE_CONFIG.aiDailyLimit} lượt hỏi AI hôm nay. Hãy quay lại vào ngày mai nhé!`,
          remainingToday: 0,
        },
        { status: 429 }
      );
    }

    const body = (await req.json()) as { messages?: IncomingMessage[] };
    const messages = Array.isArray(body.messages) ? body.messages.slice(-10) : [];
    const lastUser = messages[messages.length - 1]?.text?.trim();

    if (!lastUser) {
      return NextResponse.json({ error: "Vui lòng nhập câu hỏi." }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({
        reply:
          "⚙️ **Chế độ xem thử (chưa gắn `GEMINI_API_KEY`).**\n\nVui lòng thêm biến môi trường `GEMINI_API_KEY` trên Vercel để kích hoạt Gia sư AI thật.",
        remainingToday: SITE_CONFIG.aiDailyLimit - used,
      });
    }

    const primaryModel = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
    const candidates = Array.from(
      new Set([
        primaryModel,
        "gemini-3.5-flash-lite",
        "gemini-3.8-flash",
        "gemini-flash-latest",
      ])
    );

    const normalized = messages
      .filter((m) => typeof m?.text === "string" && m.text.trim().length > 0)
      .map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: String(m.text).slice(0, 2000) }],
      }));
    // Gemini REST API requires the conversation to begin with a user turn
    while (normalized.length > 0 && normalized[0].role !== "user") {
      normalized.shift();
    }
    const contents =
      normalized.length > 0
        ? normalized
        : [{ role: "user", parts: [{ text: lastUser.slice(0, 2000) }] }];

    let lastStatus = 502;
    for (const model of candidates) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
            contents,
            generationConfig: { temperature: 0.35, maxOutputTokens: 1200 },
          }),
        }
      );

      if (res.ok) {
        const data = await res.json();
        const reply =
          data?.candidates?.[0]?.content?.parts?.[0]?.text ||
          "Xin lỗi, AI chưa tạo được câu trả lời. Bạn thử hỏi cụ thể hơn nhé!";
        dailyCounts.set(quotaKey, used + 1);
        return NextResponse.json({
          reply,
          remainingToday: Math.max(0, SITE_CONFIG.aiDailyLimit - (used + 1)),
        });
      }

      lastStatus = res.status;
      if (res.status === 503 || res.status === 429 || res.status === 404) {
        continue;
      }

      const errText = await res.text();
      return NextResponse.json(
        { error: `Gemini API lỗi (${res.status}). ${errText.slice(0, 140)}` },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        error: `Máy chủ AI đang quá tải tạm thời (${lastStatus}). Bạn vui lòng bấm gửi lại sau vài giây nhé!`,
      },
      { status: 503 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Lỗi xử lý yêu cầu." },
      { status: 500 }
    );
  }
}
