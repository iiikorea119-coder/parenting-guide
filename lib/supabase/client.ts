import { createBrowserClient } from '@supabase/ssr';

/**
 * 클라이언트 컴포넌트용 Supabase 클라이언트 생성
 * 브라우저에서 실행되며 쿠키를 자동으로 관리합니다.
 */
export const createClientSupabaseClient = () => {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
};


