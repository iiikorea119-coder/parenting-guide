'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase/server';

/**
 * 가족 프로필 저장 Server Action
 * 엄마 역할과 자녀 정보를 Supabase에 저장합니다 (동적 자녀 수 지원).
 */
export const saveFamilyProfile = async (formData: FormData) => {
  const supabase = await createServerSupabaseClient();

  // 사용자 인증 확인
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    redirect('/login');
  }

  // 폼 데이터 추출
  const parentRole = formData.get('parent_role') as string;

  // 동적으로 자녀 정보 추출 (child_0_age, child_1_age, ...)
  const childrenInfo: Array<{ age: number; note: string }> = [];
  let index = 0;

  while (true) {
    const ageKey = `child_${index}_age`;
    const noteKey = `child_${index}_note`;
    
    const ageValue = formData.get(ageKey);
    const noteValue = formData.get(noteKey);

    // 더 이상 자녀 정보가 없으면 중단
    if (!ageValue || !noteValue) {
      break;
    }

    const age = parseInt(ageValue as string, 10);
    const note = noteValue as string;

    // 유효성 검사
    if (isNaN(age) || age < 0 || age > 20) {
      throw new Error(`자녀 ${index + 1}의 나이가 유효하지 않습니다.`);
    }

    if (!note.trim()) {
      throw new Error(`자녀 ${index + 1}의 성향을 입력해 주세요.`);
    }

    childrenInfo.push({ age, note });
    index++;

    // 최대 5명 제한
    if (index >= 5) {
      break;
    }
  }

  // 최소 1명 확인
  if (childrenInfo.length === 0) {
    throw new Error('최소 1명의 자녀 정보를 입력해 주세요.');
  }

  if (process.env.NODE_ENV === 'development') {
    console.log('저장할 자녀 정보:', childrenInfo);
  }

  // 기존 프로필 확인
  const { data: existingProfile } = await supabase
    .from('family_profile')
    .select('id')
    .eq('user_id', user.id)
    .single();

  if (existingProfile) {
    // 업데이트
    const { error } = await supabase
      .from('family_profile')
      .update({
        parent_role: parentRole,
        children_info: childrenInfo,
        updated_at: new Date().toISOString(),
      })
      .eq('user_id', user.id);

    if (error) {
      if (process.env.NODE_ENV === 'development') {
        console.error('가족 프로필 업데이트 오류:', error);
      }
      throw new Error('가족 정보 업데이트에 실패했습니다.');
    }
  } else {
    // 새로 생성
    const { error } = await supabase
      .from('family_profile')
      .insert({
        user_id: user.id,
        parent_role: parentRole,
        children_info: childrenInfo,
      });

    if (error) {
      if (process.env.NODE_ENV === 'development') {
        console.error('가족 프로필 생성 오류:', error);
      }
      throw new Error('가족 정보 저장에 실패했습니다.');
    }
  }

  revalidatePath('/setup');
  revalidatePath('/ask');
};


