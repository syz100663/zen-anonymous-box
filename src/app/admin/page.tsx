import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AdminDashboard } from "@/components/AdminDashboard";
import { AdminLogin } from "@/components/AdminLogin";
import { isAdminAuthenticated } from "@/lib/auth";
import { getAllQuestions } from "@/lib/questions";
import type { Question } from "@/types/question";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "管理后台 | ZEN 匿名提问箱",
};

export default async function AdminPage() {
  const authenticated = await isAdminAuthenticated();
  let questions: Question[] = [];
  let loadError = "";

  if (authenticated) {
    try {
      questions = await getAllQuestions();
    } catch {
      loadError = "还没有配置 Supabase 环境变量。";
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f4ef] px-5 py-5 text-[#1f1c19] sm:px-8">
      <nav className="mx-auto flex max-w-5xl items-center justify-between">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md px-2 py-2 text-sm font-semibold hover:bg-white/70"
        >
          <ArrowLeft size={18} />
          返回首页
        </Link>
      </nav>

      <section className="mx-auto mt-12 max-w-5xl">
        <p className="text-sm font-semibold text-[#526b57]">Admin</p>
        <h1 className="mt-4 text-3xl font-semibold leading-tight sm:text-5xl">
          管理后台
        </h1>
        <div className="mt-8">
          {authenticated ? (
            loadError ? (
              <div className="rounded-lg border border-red-200 bg-red-50 p-6 text-red-700 shadow-soft">
                {loadError}
              </div>
            ) : (
              <AdminDashboard initialQuestions={questions} />
            )
          ) : (
            <AdminLogin />
          )}
        </div>
      </section>
    </main>
  );
}
