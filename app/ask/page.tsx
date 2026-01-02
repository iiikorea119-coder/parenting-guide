import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { AskForm } from '@/components/ask/AskForm';

/**
 * 질문하기 페이지 (핵심 기능)
 * 사용자가 육아 고민을 질문하고 AI 응답을 받습니다.
 */
export default async function AskPage() {
  const supabase = await createServerSupabaseClient();

  // 로그인 확인
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    redirect('/login');
  }

  // 가족 프로필 확인
  const { data: familyProfile } = await supabase
    .from('family_profile')
    .select('*')
    .eq('user_id', user.id)
    .single();

  // 가족 프로필이 없으면 설정 페이지로
  if (!familyProfile) {
    redirect('/setup');
  }

  return (
    <div className="min-h-screen bg-primary-50 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-neutral-800 mb-2">
            무엇을 도와드릴까요?
          </h1>
          <p className="text-neutral-600">
            오늘의 상황이나 고민을 자유롭게 말씀해 주세요.
            <br />
            AI가 공감하며 현실적인 조언을 드립니다.
          </p>
        </div>

        <AskForm familyProfile={familyProfile} />
      </div>
    </div>
  );
}


