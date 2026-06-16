import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getSupabaseAdmin } from "@/lib/supabase";
import { normalizeReply } from "@/lib/validators";
import type { Question } from "@/types/question";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function PATCH(request: Request, context: RouteContext) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "未授权" }, { status: 401 });
  }

  const { id } = await context.params;
  const body = await request.json().catch(() => null);
  const replyResult = normalizeReply(body?.reply);

  if (!replyResult.ok) {
    return NextResponse.json({ error: replyResult.error }, { status: 400 });
  }

  const isPublic = Boolean(body?.is_public);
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

  const { data, error } = await supabase
    .from("questions")
    .update({
      reply: replyResult.reply,
      is_public: isPublic,
    })
    .eq("id", id)
    .select("id, content, reply, is_public, created_at")
    .single();

  if (error) {
    console.error(error);
    return NextResponse.json({ error: "保存失败" }, { status: 500 });
  }

  return NextResponse.json({ question: data as Question });
}

export async function DELETE(_request: Request, context: RouteContext) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "未授权" }, { status: 401 });
  }

  const { id } = await context.params;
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

  const { error } = await supabase.from("questions").delete().eq("id", id);

  if (error) {
    console.error(error);
    return NextResponse.json({ error: "删除失败" }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
