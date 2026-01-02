import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { LoginForm } from '@/components/auth/LoginForm';

/**
 * 로그인 페이지
 * 이메일 기반 인증을 제공합니다.
 */
export default async function LoginPage() {
  // 이미 로그인된 사용자는 메인 페이지로 리다이렉트
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (user) {
    redirect('/ask');
  }

  return (
    <div className="min-h-screen bg-primary-50 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-neutral-800 mb-2">
            우리 집 맞춤형 AI 육아 도우미
          </h1>
          <p className="text-neutral-600">
            로그인하여 시작하세요
          </p>
        </div>

        <LoginForm />
      </div>
    </div>
  );
}


