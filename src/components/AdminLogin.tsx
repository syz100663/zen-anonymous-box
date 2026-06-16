"use client";

import { FormEvent, useState } from "react";
import { LockKeyhole } from "lucide-react";

export function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ password }),
      });
      const data = await response.json();

      if (!response.ok) {
        setError(data.error || "登录失败");
        return;
      }

      window.location.reload();
    } catch {
      setError("网络异常，请稍后再试");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md rounded-lg border border-[#1f1c19]/10 bg-white/80 p-5 shadow-soft"
    >
      <label htmlFor="admin-password" className="block text-sm font-semibold text-[#514b45]">
        管理员密码
      </label>
      <input
        id="admin-password"
        type="password"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        className="mt-3 w-full rounded-md border border-[#1f1c19]/15 bg-[#fbfaf7] px-4 py-3 outline-none transition focus:border-[#526b57] focus:ring-4 focus:ring-[#d6eadf]"
        placeholder="输入 ADMIN_PASSWORD"
      />
      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#1f1c19] px-5 py-3 text-base font-semibold text-white transition hover:bg-[#2b2824] disabled:cursor-not-allowed disabled:opacity-60"
      >
        <LockKeyhole size={18} />
        {isSubmitting ? "验证中..." : "进入后台"}
      </button>
      {error ? (
        <p className="mt-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </p>
      ) : null}
    </form>
  );
}
