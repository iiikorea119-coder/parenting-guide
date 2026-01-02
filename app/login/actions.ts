'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase/server';

/**
 * 로그인 Server Action
 * 이메일과 비밀번호로 사용자를 인증합니다.
 */
export const login = async (formData: FormData) => {
  const supabase = await createServerSupabaseClient();

  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('로그인 오류:', error.message);
    }
    redirect('/login?error=invalid_credentials');
  }

  revalidatePath('/', 'layout');
  redirect('/ask');
};

/**
 * 회원가입 Server Action
 * 새로운 사용자 계정을 생성합니다.
 */
export const signup = async (formData: FormData) => {
  const supabase = await createServerSupabaseClient();

  const email = formData.get('email') as string;
  const password = formData.get('password') as string;

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/auth/callback`,
    },
  });

  if (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('회원가입 오류:', error.message);
    }
    redirect('/login?error=signup_failed');
  }

  revalidatePath('/', 'layout');
  redirect('/login?message=check_email');
};

/**
 * 로그아웃 Server Action
 * 현재 사용자를 로그아웃합니다.
 */
export const logout = async () => {
  const supabase = await createServerSupabaseClient();

  const { error } = await supabase.auth.signOut();

  if (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('로그아웃 오류:', error.message);
    }
    redirect('/login?error=logout_failed');
  }

  revalidatePath('/', 'layout');
  redirect('/login');
};


