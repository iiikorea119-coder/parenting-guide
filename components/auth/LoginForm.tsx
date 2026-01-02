'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { login, signup } from '@/app/login/actions';

/**
 * 로그인/회원가입 폼 컴포넌트
 * 이메일과 비밀번호를 입력받아 인증을 처리합니다.
 */
export const LoginForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSignUp, setIsSignUp] = useState(false);

  /**
   * 폼 제출 처리
   */
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    const formData = new FormData(e.currentTarget);

    try {
      if (isSignUp) {
        await signup(formData);
      } else {
        await login(formData);
      }
    } catch (err) {
      if (process.env.NODE_ENV === 'development') {
        console.error('로그인/회원가입 오류:', err);
      }
      setError(
        isSignUp
          ? '회원가입 중 오류가 발생했습니다. 다시 시도해 주세요.'
          : '로그인 중 오류가 발생했습니다. 이메일과 비밀번호를 확인해 주세요.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>{isSignUp ? '회원가입' : '로그인'}</CardTitle>
        <CardDescription>
          {isSignUp
            ? '이메일과 비밀번호로 계정을 만드세요'
            : '이메일과 비밀번호를 입력하세요'}
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          {/* 오류 메시지 */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
              {error}
            </div>
          )}

          {/* 이메일 입력 */}
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-neutral-700">
              이메일
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="example@email.com"
              required
              disabled={isLoading}
              className="w-full"
            />
          </div>

          {/* 비밀번호 입력 */}
          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium text-neutral-700">
              비밀번호
            </label>
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              required
              minLength={6}
              disabled={isLoading}
              className="w-full"
            />
            {isSignUp && (
              <p className="text-xs text-neutral-500">
                최소 6자 이상 입력해 주세요
              </p>
            )}
          </div>
        </CardContent>

        <CardFooter className="flex flex-col space-y-4">
          {/* 로그인/회원가입 버튼 */}
          <Button
            type="submit"
            disabled={isLoading}
            className="w-full bg-accent-500 hover:bg-accent-600"
          >
            {isLoading
              ? isSignUp
                ? '회원가입 중...'
                : '로그인 중...'
              : isSignUp
              ? '회원가입'
              : '로그인'}
          </Button>

          {/* 모드 전환 버튼 */}
          <button
            type="button"
            onClick={() => {
              setIsSignUp(!isSignUp);
              setError(null);
            }}
            disabled={isLoading}
            className="text-sm text-accent-600 hover:text-accent-700 disabled:opacity-50"
          >
            {isSignUp
              ? '이미 계정이 있으신가요? 로그인'
              : '계정이 없으신가요? 회원가입'}
          </button>
        </CardFooter>
      </form>
    </Card>
  );
};


