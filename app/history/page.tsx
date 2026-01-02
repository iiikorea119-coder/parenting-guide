import { redirect } from 'next/navigation';
import { createServerSupabaseClient } from '@/lib/supabase/server';
import { QuestionList } from '@/components/history/QuestionList';
import { EmptyState } from '@/components/history/EmptyState';

/**
 * 질문 기록 페이지
 * 과거 질문과 AI 답변을 시간순으로 조회합니다.
 */
export default async function HistoryPage() {
  const supabase = await createServerSupabaseClient();

  // 로그인 확인
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    redirect('/login');
  }

  // 질문 기록 조회 (고정 먼저, 그 다음 최신순)
  const { data: questions, error } = await supabase
    .from('questions')
    .select('*')
    .eq('user_id', user.id)
    .order('is_pinned', { ascending: false })
    .order('pinned_at', { ascending: false, nullsFirst: false })
    .order('created_at', { ascending: false });

  if (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('질문 기록 조회 오류:', error);
    }
  }

  return (
    <div className="min-h-screen bg-primary-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-neutral-800 mb-2">
            질문 기록
          </h1>
          <p className="text-neutral-600">
            지금까지의 질문과 AI 답변을 다시 확인할 수 있습니다.
          </p>
        </div>

        {/* 질문이 없을 때 */}
        {!questions || questions.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            {/* 질문 개수 표시 */}
            <div className="mb-4">
              <p className="text-sm text-neutral-600">
                총 <span className="font-semibold text-accent-600">{questions.length}</span>개의 질문
              </p>
            </div>

            {/* 질문 목록 */}
            <QuestionList questions={questions} />
          </>
        )}
      </div>
    </div>
  );
}


