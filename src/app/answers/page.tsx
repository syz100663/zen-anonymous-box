import Link from "next/link";
import { ArrowLeft, MessageCircleQuestion } from "lucide-react";
import { getPublicQuestions } from "@/lib/questions";
import type { Question } from "@/types/question";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "公开回答 | ZEN 匿名提问箱",
};

export default async function AnswersPage() {
  let questions: Question[] = [];
  let loadError = "";

  try {
    questions = await getPublicQuestions();
  } catch {
    loadError = "还没有配置 Supabase 环境变量。";
  }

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
          href="/ask"
          className="inline-flex items-center gap-2 rounded-md px-2 py-2 text-sm font-semibold hover:bg-white/70"
        >
          <MessageCircleQuestion size={18} />
          向我提问
        </Link>
      </nav>

      <section className="mx-auto mt-12 max-w-3xl">
        <p className="text-sm font-semibold text-[#526b57]">Public Answers</p>
        <h1 className="mt-4 text-3xl font-semibold leading-tight sm:text-5xl">
          公开回答
        </h1>

        <div className="mt-8 space-y-4">
          {loadError ? (
            <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-red-700 shadow-soft">
              {loadError}
            </div>
          ) : questions.length === 0 ? (
            <div className="rounded-lg border border-[#1f1c19]/10 bg-white/75 p-6 text-[#6b6259] shadow-soft">
              还没有公开回答。
            </div>
          ) : (
            questions.map((question) => (
              <article
                key={question.id}
                className="rounded-lg border border-[#1f1c19]/10 bg-white/80 p-5 shadow-soft"
              >
                <p className="whitespace-pre-wrap text-base leading-8 text-[#1f1c19]">
                  {question.content}
                </p>
                <div className="mt-5 border-t border-[#1f1c19]/10 pt-5">
                  <p className="whitespace-pre-wrap text-base leading-8 text-[#514b45]">
                    {question.reply || "还没有回复。"}
                  </p>
                </div>
              </article>
            ))
          )}
        </div>
      </section>
    </main>
  );
}
