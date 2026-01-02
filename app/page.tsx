import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

/**
 * 홈 페이지 컴포넌트
 * 메인 랜딩 페이지
 */
export default async function Home() {
  // 로그인된 사용자는 질문하기 페이지로 리다이렉트
  const supabase = await createServerSupabaseClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (user) {
    redirect('/ask');
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-50 to-white flex items-center justify-center px-4 py-8">
      <main className="max-w-4xl mx-auto text-center">
        <div className="mb-8">
          <h1 className="text-5xl font-bold text-neutral-800 mb-4">
            우리 집 맞춤형
            <br />
            <span className="text-accent-600">AI 육아·생활 도우미</span>
          </h1>
          <p className="text-xl text-neutral-600 mb-2">
            가족을 위한 공감 중심의 AI 육아 조언 서비스
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-neutral-800 mb-4">
                우리의 약속
              </h2>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="p-4 bg-primary-50 rounded-lg">
                  <div className="text-3xl mb-2">🤝</div>
                  <h3 className="font-semibold text-neutral-800 mb-1">
                    비교하지 않습니다
                  </h3>
                  <p className="text-sm text-neutral-600">
                    다른 가정과 비교하지 않고
                    <br />
                    우리 집만의 방법을 찾습니다
                  </p>
                </div>
                <div className="p-4 bg-primary-50 rounded-lg">
                  <div className="text-3xl mb-2">💙</div>
                  <h3 className="font-semibold text-neutral-800 mb-1">
                    훈계하지 않습니다
                  </h3>
                  <p className="text-sm text-neutral-600">
                    부모님의 마음을 이해하고
                    <br />
                    공감으로 함께합니다
                  </p>
                </div>
                <div className="p-4 bg-primary-50 rounded-lg">
                  <div className="text-3xl mb-2">✨</div>
                  <h3 className="font-semibold text-neutral-800 mb-1">
                    실용적인 조언
                  </h3>
                  <p className="text-sm text-neutral-600">
                    지금 당장 사용할 수 있는
                    <br />
                    구체적인 말과 행동을 제안합니다
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Link href="/login">
                <Button size="lg" className="bg-accent-500 hover:bg-accent-600 text-lg px-8 py-6">
                  시작하기
                </Button>
              </Link>
              <p className="text-sm text-neutral-500 mt-3">
                이메일로 간편하게 시작하세요
              </p>
            </div>
          </div>
        </div>

        <div className="text-sm text-neutral-500">
          <p>💡 초등학생 자녀를 둔 부모님을 위한 서비스입니다</p>
        </div>
      </main>
    </div>
  );
}
