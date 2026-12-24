"use client";

import {
  AlertTriangle,
  Ban,
  Info,
  Leaf,
  Mail,
  Tag,
} from "lucide-react";

interface SignCardProps {
  text?: string;
  image?: string;
  kind?: "notice" | "email" | "prohibit" | "warning" | "info" | "eco" | "label";
}

export function SignCard({ text = "", image, kind = "notice" }: SignCardProps) {
  if (image) {
    return (
      <div className="my-3 inline-block max-w-full overflow-hidden rounded-xl border border-[var(--line)] bg-white p-2 shadow-sm">
        <img
          src={image}
          alt={text || "Hình biển báo / thông báo"}
          loading="lazy"
          className="max-h-56 w-auto object-contain"
        />
      </div>
    );
  }
  if (kind === "email") {
    return (
      <div className="my-3 max-w-md overflow-hidden rounded-xl border border-slate-300 bg-white text-slate-900 shadow-sm dark:border-slate-600">
        <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-100 px-3.5 py-2 text-xs font-bold text-slate-600">
          <Mail className="h-4 w-4 text-slate-500" />
          <span>Tin nhắn / Email</span>
        </div>
        <div className="whitespace-pre-line px-4 py-3 text-sm leading-relaxed">
          {text}
        </div>
      </div>
    );
  }

  if (kind === "prohibit") {
    return (
      <div className="my-3 inline-flex max-w-md items-center gap-3 rounded-2xl border-2 border-red-500 bg-white px-4 py-3 text-slate-900 shadow-sm">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border-4 border-red-600 bg-red-50 text-red-600">
          <Ban className="h-6 w-6" />
        </span>
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-wider text-red-600">
            Biển cấm
          </p>
          <p className="whitespace-pre-line text-sm font-bold leading-snug">{text}</p>
        </div>
      </div>
    );
  }

  if (kind === "warning") {
    return (
      <div className="my-3 inline-flex max-w-md items-center gap-3 rounded-2xl border-2 border-amber-500 bg-amber-50 px-4 py-3 text-slate-900 shadow-sm">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-amber-400 text-slate-950">
          <AlertTriangle className="h-6 w-6" />
        </span>
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-wider text-amber-800">
            Biển cảnh báo
          </p>
          <p className="whitespace-pre-line text-sm font-bold leading-snug">{text}</p>
        </div>
      </div>
    );
  }

  if (kind === "eco") {
    return (
      <div className="my-3 inline-flex max-w-md items-center gap-3 rounded-2xl border-2 border-emerald-500 bg-emerald-50 px-4 py-3 text-emerald-950 shadow-sm">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-emerald-600 text-white">
          <Leaf className="h-6 w-6" />
        </span>
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">
            Nhãn môi trường / sản phẩm
          </p>
          <p className="whitespace-pre-line text-sm font-bold leading-snug">{text}</p>
        </div>
      </div>
    );
  }

  if (kind === "label") {
    return (
      <div className="my-3 inline-flex max-w-md items-center gap-3 rounded-2xl border-2 border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-slate-800 text-white">
          <Tag className="h-5 w-5" />
        </span>
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
            Nhãn / Hướng dẫn
          </p>
          <p className="whitespace-pre-line text-sm font-bold leading-snug">{text}</p>
        </div>
      </div>
    );
  }

  if (kind === "info") {
    return (
      <div className="my-3 inline-flex max-w-md items-center gap-3 rounded-2xl border-2 border-blue-500 bg-blue-50 px-4 py-3 text-blue-950 shadow-sm">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-blue-600 text-white">
          <Info className="h-5 w-5" />
        </span>
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-wider text-blue-700">
            Biển chỉ dẫn
          </p>
          <p className="whitespace-pre-line text-sm font-bold leading-snug">{text}</p>
        </div>
      </div>
    );
  }

  // Default: notice board
  return (
    <div className="my-3 max-w-md rounded-xl border-2 border-slate-700 bg-slate-50 px-4 py-3 text-center text-slate-900 shadow-sm">
      <p className="whitespace-pre-line text-sm font-bold leading-relaxed">{text}</p>
    </div>
  );
}
