export const MAX_QUESTION_LENGTH = 300;
export const MAX_REPLY_LENGTH = 1000;

export function countCharacters(value: string) {
  return Array.from(value).length;
}

export function validateQuestionContent(value: unknown) {
  const content = typeof value === "string" ? value.trim() : "";

  if (!content) {
    return { ok: false as const, error: "问题不能为空" };
  }

  if (countCharacters(content) > MAX_QUESTION_LENGTH) {
    return { ok: false as const, error: "问题不能超过 300 字" };
  }

  return { ok: true as const, content };
}

export function normalizeReply(value: unknown) {
  const reply = typeof value === "string" ? value.trim() : "";

  if (countCharacters(reply) > MAX_REPLY_LENGTH) {
    return { ok: false as const, error: "回复不能超过 1000 字" };
  }

  return { ok: true as const, reply: reply || null };
}
