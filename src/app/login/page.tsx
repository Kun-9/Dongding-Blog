/**
 * 로그인 — Studio/Admin 진입용. 공개 가입은 Supabase 쪽에서 막아 두었으므로
 * 가입 화면은 없고, 계정은 관리자 한 명뿐이다.
 */
import { LoginForm } from "./LoginForm";

export const metadata = {
  title: "Login",
  robots: { index: false },
};

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;

  return (
    <main className="mx-auto flex max-w-[420px] flex-col justify-center px-6 py-28">
      <div className="mb-6 font-sans text-[11px] font-bold uppercase tracking-[0.1em] text-ink-muted">
        Studio
      </div>
      <h1 className="m-0 font-sans text-[clamp(24px,5vw,32px)] font-semibold leading-[1.15] tracking-[-0.03em] text-ink">
        로그인
      </h1>
      <p className="mb-8 mt-3 text-[14px] leading-[1.6] text-ink-muted">
        글을 쓰거나 고치려면 로그인이 필요합니다.
      </p>

      <LoginForm next={next ?? "/"} />
    </main>
  );
}
