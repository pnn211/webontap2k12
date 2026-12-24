import Link from "next/link";
import { ArrowLeft, SearchX } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg py-20 text-center">
      <div className="rounded-3xl border border-[var(--line)] bg-[var(--surface)] p-10 shadow-sm">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-red-50 text-red-800 dark:bg-red-950/50 dark:text-amber-300">
          <SearchX className="h-8 w-8" />
        </span>
        <p className="mt-4 text-sm font-extrabold uppercase tracking-widest text-red-800 dark:text-amber-300">
          Lỗi 404
        </p>
        <h1 className="mt-1 text-2xl font-black">Không tìm thấy trang này</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Đường dẫn có thể đã thay đổi hoặc không còn tồn tại. Bạn quay về trang chủ để tiếp tục ôn tập nhé!
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-red-800 px-6 py-2.5 text-sm font-bold text-white transition hover:bg-red-900"
        >
          <ArrowLeft className="h-4 w-4" /> Về Trang chủ
        </Link>
      </div>
    </div>
  );
}
