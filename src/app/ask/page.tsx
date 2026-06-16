import Link from "next/link";
import { ArrowLeft, MessagesSquare } from "lucide-react";
import { QuestionForm } from "@/components/QuestionForm";

export const metadata = {
  title: "向我提问 | ZEN 匿名提问箱",
};

export default function AskPage() {
  return (
    <main className="min-h-screen bg-[#f7f4ef] px-5 py-5 text-[#1f1c19] sm:px-8">
      <nav className="mx-auto flex max-w-3xl items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md px-2 py-2 text-sm font-semibold hover:bg-white/70"
        >
          <ArrowLeft size={18} />
          返回首页
        </Link>
        <Link
          href="/answers"
          className="inline-flex items-center gap-2 rounded-md px-2 py-2 text-sm font-semibold hover:bg-white/70"
        >
          <MessagesSquare size={18} />
          公开回答
        </Link>
      </nav>

      <section className="mx-auto mt-14 max-w-3xl">
        <p className="text-sm font-semibold text-[#526b57]">Anonymous Question</p>
        <h1 className="mt-4 text-3xl font-semibold leading-tight sm:text-5xl">
          向我提问
        </h1>
        <p className="mt-4 text-base leading-7 text-[#6b6259]">
          不用登录，写下你想问的话。
        </p>
        <div className="mt-8">
          <QuestionForm />
        </div>
      </section>
    </main>
  );
}
