import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { FamilyProfileForm } from '@/components/setup/FamilyProfileForm';

/**
 * 우리 집 설정 페이지
 * 가족 정보를 입력하고 저장합니다.
 */
export default async function SetupPage() {
  const supabase = await createServerSupabaseClient();
  
  // 로그인 확인
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    redirect('/login');
  }

  // 기존 가족 프로필 조회
  const { data: familyProfile } = await supabase
    .from('family_profile')
    .select('*')
    .eq('user_id', user.id)
    .single();

  return (
    <div className="min-h-screen bg-primary-50 py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-neutral-800 mb-2">
            우리 집 정보 설정
          </h1>
          <p className="text-neutral-600">
            AI가 우리 가족을 이해할 수 있도록 정보를 입력해 주세요.
            <br />
            이 정보는 더 적절한 조언을 제공하는데 활용됩니다.
          </p>
        </div>

        <FamilyProfileForm initialData={familyProfile} />
      </div>
    </div>
  );
}


