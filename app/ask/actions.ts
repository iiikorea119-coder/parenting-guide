'use server';

import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { createSystemPrompt, generateAIResponse } from '@/lib/ai/gemini';
import { classifyQuestion } from '@/lib/utils/categoryClassifier';

/**
 * AI에게 질문하는 Server Action
 * 가족 정보를 기반으로 개인화된 AI 응답을 생성하고 DB에 저장합니다.
 */
export const askAI = async (question: string) => {
  const supabase = await createServerSupabaseClient();

  // 사용자 인증 확인
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    redirect('/login');
  }

  // 가족 프로필 조회
  const { data: familyProfile, error: profileError } = await supabase
    .from('family_profile')
    .select('*')
    .eq('user_id', user.id)
    .single();

  if (profileError || !familyProfile) {
    throw new Error('가족 정보를 찾을 수 없습니다. 설정 페이지에서 먼저 가족 정보를 입력해 주세요.');
  }

  try {
    // 가족 정보 기반 시스템 프롬프트 생성
    const childrenInfo = familyProfile.children_info as Array<{ age: number; note: string }>;
    const systemPrompt = createSystemPrompt(familyProfile.parent_role, childrenInfo);

    if (process.env.NODE_ENV === 'development') {
      console.log('=== AI 질문 처리 시작 ===');
      console.log('질문 길이:', question.length);
      console.log('프롬프트 길이:', systemPrompt.length);
    }

    // AI 응답 생성
    const aiResponse = await generateAIResponse(question, systemPrompt);

    if (process.env.NODE_ENV === 'development') {
      console.log('AI 응답 생성 완료, 길이:', aiResponse.length);
    }

    // 질문 카테고리 자동 분류
    const category = classifyQuestion(question);

    if (process.env.NODE_ENV === 'development') {
      console.log('자동 분류된 카테고리:', category.name);
    }

    // 질문과 응답을 DB에 저장
    const { error: insertError } = await supabase
      .from('questions')
      .insert({
        user_id: user.id,
        situation_text: question,
        ai_response: aiResponse,
        category: category.id,
        is_favorite: false,
        is_pinned: false,
      });

    if (insertError) {
      if (process.env.NODE_ENV === 'development') {
        console.error('질문 저장 오류:', insertError);
      }
      // 저장 실패해도 응답은 반환 (사용자 경험 우선)
    }

    return {
      answer: aiResponse,
    };
  } catch (error: any) {
    // 상세한 에러 로깅
    if (process.env.NODE_ENV === 'development') {
      console.error('=== askAI Server Action 오류 ===');
      console.error('에러 메시지:', error?.message);
      console.error('전체 에러:', error);
    }

    // 사용자 친화적인 에러 메시지 반환
    throw error;
  }
};

