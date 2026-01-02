'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { logout } from '@/app/login/actions';
import { useState } from 'react';

/**
 * 헤더 컴포넌트
 * 네비게이션 메뉴와 로그아웃 버튼을 포함합니다.
 */
export const Header = () => {
  const pathname = usePathname();
  const [isLoading, setIsLoading] = useState(false);

  /**
   * 로그아웃 처리
   */
  const handleLogout = async () => {
    if (confirm('로그아웃 하시겠습니까?')) {
      setIsLoading(true);
      await logout();
    }
  };

  return (
    <header className="bg-white border-b border-neutral-200 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* 로고/제목 */}
          <Link href="/ask" className="flex items-center">
            <h1 className="text-xl font-bold text-neutral-800">
              🏠 우리 집 AI 도우미
            </h1>
          </Link>

          {/* 네비게이션 메뉴 */}
          <nav className="flex items-center gap-2">
            <Link href="/ask">
              <Button
                variant={pathname === '/ask' ? 'default' : 'ghost'}
                className={pathname === '/ask' ? 'bg-accent-500 hover:bg-accent-600' : ''}
              >
                질문하기
              </Button>
            </Link>
            <Link href="/history">
              <Button
                variant={pathname === '/history' ? 'default' : 'ghost'}
                className={pathname === '/history' ? 'bg-accent-500 hover:bg-accent-600' : ''}
              >
                기록
              </Button>
            </Link>
            <Link href="/setup">
              <Button
                variant={pathname === '/setup' ? 'default' : 'ghost'}
                className={pathname === '/setup' ? 'bg-accent-500 hover:bg-accent-600' : ''}
              >
                설정
              </Button>
            </Link>
            <Button
              variant="outline"
              onClick={handleLogout}
              disabled={isLoading}
            >
              {isLoading ? '로그아웃 중...' : '로그아웃'}
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
};


