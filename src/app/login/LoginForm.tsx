"use client";

import { useActionState, useEffect } from "react";
import { signIn, type SignInState } from "./actions";

const FIELD =
  "w-full rounded-md border border-border-token bg-surface px-3 py-2 font-sans text-[14px] text-ink outline-none focus:border-border-strong";

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState<SignInState, FormData>(signIn, { error: false, next: null });

  // 전체 새로고침 — 헤더 메뉴가 로그인 상태로 다시 그려진다.
  useEffect(() => {
    if (state.next) window.location.assign(state.next);
  }, [state.next]);

  return (
    <form action={action} className="flex flex-col gap-3">
      <input type="hidden" name="next" value={next} />
      <label className="flex flex-col gap-1.5">
        <span className="font-sans text-[12.5px] text-ink-soft">이메일</span>
        <input className={FIELD} type="email" name="email" autoComplete="username" required />
      </label>
      <label className="flex flex-col gap-1.5">
        <span className="font-sans text-[12.5px] text-ink-soft">비밀번호</span>
        <input className={FIELD} type="password" name="password" autoComplete="current-password" required />
      </label>

      {state.error && <p className="m-0 text-[13px] text-[#c0563f]">이메일 또는 비밀번호가 맞지 않습니다.</p>}

      <button
        type="submit"
        disabled={pending || !!state.next}
        className="mt-2 cursor-pointer rounded-md border border-border-token bg-ink px-4 py-2.5 font-sans text-[14px] font-medium text-surface transition-opacity hover:opacity-90 disabled:cursor-default disabled:opacity-60"
      >
        로그인
      </button>
    </form>
  );
}
