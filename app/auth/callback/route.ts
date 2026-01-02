import { NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase/server';

/**
 * 인증 콜백 Route Handler
 * 이메일 확인 후 사용자를 적절한 페이지로 리다이렉트합니다.
 */
export const GET = async (request: Request) => {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get('code');

  if (code) {
    const supabase = await createServerSupabaseClient();
    await supabase.auth.exchangeCodeForSession(code);
  }

  // 로그인 성공 후 질문하기 페이지로 이동
  return NextResponse.redirect(new URL('/ask', requestUrl.origin));
};


