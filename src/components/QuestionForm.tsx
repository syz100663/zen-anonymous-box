"use client";

import { FormEvent, useMemo, useState } from "react";
import { Send } from "lucide-react";
import {
  countCharacters,
  MAX_QUESTION_LENGTH,
  validateQuestionContent,
} from "@/lib/validators";

export function QuestionForm() {
  const [content, setContent] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const characterCount = useMemo(() => countCharacters(content), [content]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setError("");

    const result = validateQuestionContent(content);

    if (!result.ok) {
      setError(result.error);
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/questions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ content: result.content }),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "提交失败，请稍后再试");
        return;
      }

      setContent("");
      setMessage(data.message || "提交成功，我会看到你的问题");
    } catch {
      setError("网络异常，请稍后再试");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border border-[#1f1c19]/10 bg-white/80 p-4 shadow-soft sm:p-6"
    >
      <label htmlFor="question" className="block text-sm font-semibold text-[#514b45]">
        匿名问题
      </label>
      <textarea
        id="question"
        value={content}
        onChange={(event) => setContent(event.target.value)}
        maxLength={MAX_QUESTION_LENGTH}
        placeholder="写下你的问题..."
        className="mt-3 min-h-44 w-full resize-y rounded-md border border-[#1f1c19]/15 bg-[#fbfaf7] px-4 py-3 text-base leading-7 outline-none transition placeholder:text-[#9a9288] focus:border-[#526b57] focus:ring-4 focus:ring-[#d6eadf]"
      />
      <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <span
          className={`text-sm ${
            characterCount > MAX_QUESTION_LENGTH ? "text-red-600" : "text-[#6b6259]"
          }`}
        >
          {characterCount}/{MAX_QUESTION_LENGTH}
        </span>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-[#1f1c19] px-5 py-3 text-base font-semibold text-white transition hover:bg-[#2b2824] disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Send size={18} />
          {isSubmitting ? "提交中..." : "提交"}
        </button>
      </div>

      {message ? (
        <p className="mt-4 rounded-md border border-[#6aa77f]/30 bg-[#e8f5ed] px-4 py-3 text-sm font-medium text-[#2e6541]">
          {message}
        </p>
      ) : null}
      {error ? (
        <p className="mt-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </p>
      ) : null}
    </form>
  );
}
