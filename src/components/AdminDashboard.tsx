"use client";

import { useState } from "react";
import { Eye, EyeOff, LogOut, Save, Trash2 } from "lucide-react";
import type { Question } from "@/types/question";

type SaveState = Record<string, string>;

export function AdminDashboard({
  initialQuestions,
}: {
  initialQuestions: Question[];
}) {
  const [questions, setQuestions] = useState(initialQuestions);
  const [status, setStatus] = useState<SaveState>({});

  function updateQuestion(id: string, patch: Partial<Question>) {
    setQuestions((current) =>
      current.map((question) =>
        question.id === id ? { ...question, ...patch } : question,
      ),
    );
  }

  async function saveQuestion(question: Question) {
    setStatus((current) => ({ ...current, [question.id]: "保存中..." }));

    try {
      const response = await fetch(`/api/admin/questions/${question.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          reply: question.reply ?? "",
          is_public: question.is_public,
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        setStatus((current) => ({
          ...current,
          [question.id]: data.error || "保存失败",
        }));
        return;
      }

      updateQuestion(question.id, data.question);
      setStatus((current) => ({ ...current, [question.id]: "已保存" }));
    } catch {
      setStatus((current) => ({ ...current, [question.id]: "网络异常" }));
    }
  }

  async function deleteQuestion(id: string) {
    const confirmed = window.confirm("确定删除这个问题吗？");

    if (!confirmed) {
      return;
    }

    setStatus((current) => ({ ...current, [id]: "删除中..." }));

    try {
      const response = await fetch(`/api/admin/questions/${id}`, {
        method: "DELETE",
      });
      const data = await response.json();

      if (!response.ok) {
        setStatus((current) => ({ ...current, [id]: data.error || "删除失败" }));
        return;
      }

      setQuestions((current) => current.filter((question) => question.id !== id));
    } catch {
      setStatus((current) => ({ ...current, [id]: "网络异常" }));
    }
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.reload();
  }

  return (
    <div>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[#6b6259]">共 {questions.length} 个问题</p>
        <button
          type="button"
          onClick={logout}
          className="inline-flex items-center justify-center gap-2 rounded-md border border-[#1f1c19]/15 bg-white/70 px-4 py-2 text-sm font-semibold transition hover:bg-white"
        >
          <LogOut size={17} />
          退出登录
        </button>
      </div>

      {questions.length === 0 ? (
        <div className="rounded-lg border border-[#1f1c19]/10 bg-white/80 p-6 text-[#6b6259] shadow-soft">
          暂时还没有匿名问题。
        </div>
      ) : (
        <div className="grid gap-4">
          {questions.map((question) => (
            <article
              key={question.id}
              className="rounded-lg border border-[#1f1c19]/10 bg-white/80 p-4 shadow-soft sm:p-5"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <p className="whitespace-pre-wrap text-base leading-8 text-[#1f1c19]">
                    {question.content}
                  </p>
                  <p className="mt-2 text-xs text-[#8b8278]">
                    {new Date(question.created_at).toLocaleString("zh-CN", {
                      timeZone: "Asia/Shanghai",
                      hour12: false,
                    })}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    updateQuestion(question.id, { is_public: !question.is_public })
                  }
                  className={`inline-flex shrink-0 items-center justify-center gap-2 rounded-md border px-3 py-2 text-sm font-semibold transition ${
                    question.is_public
                      ? "border-[#6aa77f]/40 bg-[#e8f5ed] text-[#2e6541]"
                      : "border-[#1f1c19]/15 bg-[#fbfaf7] text-[#6b6259]"
                  }`}
                >
                  {question.is_public ? <Eye size={17} /> : <EyeOff size={17} />}
                  {question.is_public ? "公开" : "未公开"}
                </button>
              </div>

              <label
                htmlFor={`reply-${question.id}`}
                className="mt-5 block text-sm font-semibold text-[#514b45]"
              >
                回复
              </label>
              <textarea
                id={`reply-${question.id}`}
                value={question.reply ?? ""}
                onChange={(event) =>
                  updateQuestion(question.id, { reply: event.target.value })
                }
                maxLength={1000}
                className="mt-3 min-h-32 w-full resize-y rounded-md border border-[#1f1c19]/15 bg-[#fbfaf7] px-4 py-3 leading-7 outline-none transition focus:border-[#526b57] focus:ring-4 focus:ring-[#d6eadf]"
                placeholder="写下你的回复..."
              />

              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <span className="min-h-5 text-sm text-[#6b6259]">
                  {status[question.id] || ""}
                </span>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <button
                    type="button"
                    onClick={() => saveQuestion(question)}
                    className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1f1c19] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#2b2824]"
                  >
                    <Save size={17} />
                    保存
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteQuestion(question.id)}
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100"
                  >
                    <Trash2 size={17} />
                    删除
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
