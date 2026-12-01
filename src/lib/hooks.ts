import { useEffect, useState, useSyncExternalStore } from "react";
import { browserClient } from "@/lib/supabase-browser";

const subscribe = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function useMounted(): boolean {
  return useSyncExternalStore(subscribe, getClientSnapshot, getServerSnapshot);
}

/**
 * 로그인한 계정의 이메일 또는 null — 편집 UI(글의 AdminBar 등)를 보여줄지 결정한다.
 *
 * 서버에서 판단하면 ISR 로 캐시된 글 페이지에 특정 사용자의 화면이 굳어버리므로,
 * 마운트 후 클라이언트에서만 확인한다. 잘못 보이더라도 실제 편집은 서버가 막는다.
 */
export function useAuthEmail(): string | null {
  return useAuthState() ?? null;
}

/** useAuthEmail 과 같지만 확인 전에는 undefined — 로그아웃(null)과 구별해 로그인 버튼이 깜빡이지 않게 한다. */
export function useAuthState(): string | null | undefined {
  const [email, setEmail] = useState<string | null | undefined>(undefined);

  useEffect(() => {
    let cancelled = false;
    browserClient()
      .auth.getSession()
      .then(({ data }) => {
        if (!cancelled) setEmail(data.session ? (data.session.user.email ?? "") : null);
      })
      .catch(() => {
        if (!cancelled) setEmail(null);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return email;
}

/** 로그인 여부만 필요할 때. */
export function useAdmin(): boolean {
  return useAuthEmail() !== null;
}
