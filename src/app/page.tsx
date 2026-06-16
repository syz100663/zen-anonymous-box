import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircleQuestion, MessagesSquare } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#f7f4ef] text-[#1f1c19]">
      <section className="relative min-h-[78svh] overflow-hidden">
        <Image
          src="/hero-notes.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#f7f4ef]/75" />
        <div className="absolute inset-x-0 top-0 z-10 mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
          <Link href="/" className="text-sm font-semibold">
            ZEN Anonymous Box
          </Link>
          <Link
            href="/admin"
            className="rounded-md border border-[#1f1c19]/15 bg-white/50 px-3 py-2 text-sm font-medium backdrop-blur transition hover:bg-white"
          >
            管理后台
          </Link>
        </div>

        <div className="relative z-10 mx-auto flex min-h-[78svh] max-w-5xl flex-col justify-center px-5 pb-16 pt-28 sm:px-8">
          <p className="mb-5 text-sm font-semibold text-[#526b57]">
            ZEN Anonymous Box
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-[1.12] sm:text-6xl">
            ZEN 匿名提问箱
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#514b45] sm:text-xl">
            有什么想问我的，都可以匿名告诉我。
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/ask"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1f1c19] px-5 py-3 text-base font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-[#2b2824]"
            >
              <MessageCircleQuestion size={20} />
              向我提问
              <ArrowRight size={18} />
            </Link>
            <Link
              href="/answers"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-[#1f1c19]/15 bg-white/70 px-5 py-3 text-base font-semibold text-[#1f1c19] backdrop-blur transition hover:-translate-y-0.5 hover:bg-white"
            >
              <MessagesSquare size={20} />
              查看公开回答
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-[#1f1c19]/10 bg-white/55 px-5 py-8 sm:px-8">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 text-sm text-[#6b6259] sm:flex-row sm:items-center sm:justify-between">
          <span>匿名、克制、慢慢回答。</span>
          <Link href="/answers" className="font-semibold text-[#1f1c19] hover:underline">
            去看看已经公开的问题
          </Link>
        </div>
      </section>
    </main>
  );
}
