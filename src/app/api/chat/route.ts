import { NextResponse } from "next/server";

interface IncomingMessage {
  role: "user" | "assistant";
  text: string;
}

const SYSTEM_PROMPT = `Bạn là Gia sư AI thân thiện cho học sinh 2K12 ôn thi tuyển sinh vào lớp 10 TP.HCM (môn Toán và Tiếng Anh).
Quy tắc:
- Giải thích bằng tiếng Việt ngắn gọn, rõ ràng từng bước, dễ hiểu với học sinh lớp 9.
- Với môn Toán, trình bày công thức bằng LaTeX chuẩn ($...$ hoặc $$...$$).
- Với môn Tiếng Anh, giải thích nghĩa từ, cấu trúc ngữ pháp, hoặc cách phát âm/trọng âm cụ thể.
- Cuối câu trả lời luôn chốt lại đáp án hoặc kết luận in đậm rõ ràng.`;

export async function POST(req: Request) {
  try {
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
          "⚙️ **Chế độ xem thử (chưa gắn `GEMINI_API_KEY`).**\n\nĐể kích hoạt Gia sư AI thật (miễn phí trên Google AI Studio):\n1. Lấy key tại `https://aistudio.google.com/apikey`\n2. Thêm biến môi trường `GEMINI_API_KEY` vào file `.env.local` hoặc trên Vercel.\n\n*Câu hỏi bạn vừa hỏi:* " +
          lastUser,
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
            generationConfig: { temperature: 0.4, maxOutputTokens: 1200 },
          }),
        }
      );

      if (res.ok) {
        const data = await res.json();
        const reply =
          data?.candidates?.[0]?.content?.parts?.[0]?.text ||
          "Xin lỗi, AI chưa tạo được câu trả lời. Bạn thử hỏi cụ thể hơn nhé!";
        return NextResponse.json({ reply });
      }

      lastStatus = res.status;
      // Retry with the next fallback model on temporary overload, rate limit, or retired model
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
