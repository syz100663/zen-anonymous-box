import { NextResponse } from "next/server";
import { getSupabaseAdmin } from "@/lib/supabase";
import { validateQuestionContent } from "@/lib/validators";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const result = validateQuestionContent(body?.content);

  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  let supabase;

  try {
    supabase = getSupabaseAdmin();
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "服务端环境变量未配置" },
      { status: 500 },
    );
  }

  const { error } = await supabase.from("questions").insert({
    content: result.content,
  });

  if (error) {
    console.error(error);
    return NextResponse.json({ error: "提交失败，请稍后再试" }, { status: 500 });
  }

  return NextResponse.json({
    message: "提交成功，我会看到你的问题",
  });
}
