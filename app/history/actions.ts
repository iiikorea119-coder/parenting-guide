'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase/server';

/**
 * 질문 즐겨찾기 토글 Server Action
 */
export const toggleFavorite = async (questionId: string) => {
  const supabase = await createServerSupabaseClient();

  // 사용자 인증 확인
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    redirect('/login');
  }

  // 현재 상태 조회
  const { data: question } = await supabase
    .from('questions')
    .select('is_favorite')
    .eq('id', questionId)
    .eq('user_id', user.id)
    .single();

  if (!question) {
    throw new Error('질문을 찾을 수 없습니다.');
  }

  // 토글
  const newFavoriteState = !question.is_favorite;
  const { error } = await supabase
    .from('questions')
    .update({
      is_favorite: newFavoriteState,
      favorited_at: newFavoriteState ? new Date().toISOString() : null,
    })
    .eq('id', questionId)
    .eq('user_id', user.id);

  if (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('즐겨찾기 토글 오류:', error);
    }
    throw new Error('즐겨찾기 업데이트에 실패했습니다.');
  }

  revalidatePath('/history');
};

/**
 * 질문 고정 토글 Server Action
 */
export const togglePin = async (questionId: string) => {
  const supabase = await createServerSupabaseClient();

  // 사용자 인증 확인
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    redirect('/login');
  }

  // 현재 상태 조회
  const { data: question } = await supabase
    .from('questions')
    .select('is_pinned')
    .eq('id', questionId)
    .eq('user_id', user.id)
    .single();

  if (!question) {
    throw new Error('질문을 찾을 수 없습니다.');
  }

  // 토글
  const newPinnedState = !question.is_pinned;
  const { error } = await supabase
    .from('questions')
    .update({
      is_pinned: newPinnedState,
      pinned_at: newPinnedState ? new Date().toISOString() : null,
    })
    .eq('id', questionId)
    .eq('user_id', user.id);

  if (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('고정 토글 오류:', error);
    }
    throw new Error('고정 업데이트에 실패했습니다.');
  }

  revalidatePath('/history');
};

