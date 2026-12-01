"use server";

import { redirect } from "next/navigation";
import { authClient } from "@/lib/auth";

/** 안전한 내부 경로만 허용 — `//evil.com` 같은 값으로 밖에 내보내지 않는다. */
function safeNext(value: unknown): string {
  return typeof value === "string" && /^\/[^/]/.test(value) ? value : "/";
}

export type SignInState = { error: boolean; next: string | null };

/**
 * 이동은 화면(LoginForm)이 전체 새로고침으로 한다. 서버 redirect 는 클라이언트 이동이라
 * 헤더의 로그인 상태(마운트 때 한 번 확인)가 그대로 남는다.
 */
export async function signIn(_prev: SignInState, formData: FormData): Promise<SignInState> {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const next = safeNext(formData.get("next"));

  const supabase = await authClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  return error ? { error: true, next: null } : { error: false, next };
}

export async function signOut() {
  const supabase = await authClient();
  await supabase.auth.signOut();
  redirect("/");
}
