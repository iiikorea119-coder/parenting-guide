'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { askAI } from '@/app/ask/actions';
import { FamilyProfile } from '@/types/database';
import { AIResponseCard } from './AIResponseCard';
import { 
  getRecommendedQuestionsForChildren, 
  getChildrenAgeSummary 
} from '@/lib/utils/ageRecommendations';

interface AskFormProps {
  familyProfile: FamilyProfile;
}

/**
 * 질문 입력 폼 컴포넌트
 * 자녀 나이에 맞는 추천 질문과 AI 응답을 표시합니다.
 */
export const AskForm = ({ familyProfile }: AskFormProps) => {
  const [question, setQuestion] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [response, setResponse] = useState<{
    question: string;
    answer: string;
  } | null>(null);
  const [showAllRecommendations, setShowAllRecommendations] = useState(false);

  // 자녀 정보 파싱
  const childrenInfo = familyProfile.children_info as Array<{ age: number; note: string }>;
  
  // 나이대별 맞춤 추천 질문 생성
  const recommendedQuestions = getRecommendedQuestionsForChildren(childrenInfo);
  const childrenSummary = getChildrenAgeSummary(childrenInfo);

  /**
   * 추천 질문 클릭 처리
   */
  const handleRecommendationClick = (questionText: string) => {
    setQuestion(questionText);
    setResponse(null);
    setError(null);
  };

  /**
   * 폼 제출 처리
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!question.trim()) {
      setError('질문을 입력해 주세요.');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const result = await askAI(question);
      setResponse({
        question,
        answer: result.answer,
      });
      setQuestion(''); // 입력창 초기화
    } catch (err: any) {
      if (process.env.NODE_ENV === 'development') {
        console.error('AI 질문 오류:', err);
      }
      // 서버에서 온 에러 메시지를 그대로 표시
      const errorMessage = err?.message || 'AI 응답을 받는 중 오류가 발생했습니다. 다시 시도해 주세요.';
      setError(errorMessage);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* AI 응답 카드 */}
      {response && (
        <AIResponseCard
          question={response.question}
          answer={response.answer}
        />
      )}

      {/* 질문 입력 폼 */}
      <Card className="shadow-lg">
        <CardContent className="pt-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* 오류 메시지 */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            {/* 자녀 정보 요약 */}
            {childrenSummary && (
              <div className="bg-accent-50 border border-accent-200 rounded-lg p-3">
                <p className="text-sm text-accent-700">
                  {childrenSummary}
                </p>
              </div>
            )}

            {/* 나이대별 맞춤 추천 질문 */}
            <div>
              <label className="text-sm font-medium text-neutral-700 mb-3 block">
                💡 우리 아이 나이에 맞는 추천 주제
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {(showAllRecommendations 
                  ? recommendedQuestions 
                  : recommendedQuestions.slice(0, 8)
                ).map((rec, index) => (
                  <div
                    key={index}
                    onClick={() => handleRecommendationClick(rec.question)}
                    className="cursor-pointer p-3 border border-neutral-200 rounded-lg hover:border-accent-400 hover:bg-accent-50 transition-all group"
                  >
                    <div className="flex items-start gap-2">
                      <span className="text-xs px-2 py-1 bg-primary-100 text-primary-700 rounded-full flex-shrink-0">
                        {rec.category}
                      </span>
                      <div className="flex-1">
                        <p className="text-sm text-neutral-700 group-hover:text-accent-700 font-medium">
                          {rec.question}
                        </p>
                        <p className="text-xs text-neutral-500 mt-1">
                          {rec.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {recommendedQuestions.length > 8 && (
                <div className="mt-3 text-center">
                  <button
                    type="button"
                    onClick={() => setShowAllRecommendations(!showAllRecommendations)}
                    className="text-xs text-accent-600 hover:text-accent-700 font-medium underline underline-offset-2 transition-colors"
                  >
                    {showAllRecommendations 
                      ? '접기 ▲'
                      : `외 ${recommendedQuestions.length - 8}개 주제 더보기 ▼`
                    }
                  </button>
                </div>
              )}
            </div>

            {/* 질문 입력 */}
            <div>
              <label htmlFor="question" className="text-sm font-medium text-neutral-700 mb-2 block">
                오늘의 상황을 자유롭게 말씀해 주세요
              </label>
              <Textarea
                id="question"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="예: 오늘 첫째가 학교에서 속상한 일이 있었는데, 저도 어떻게 위로해야 할지 모르겠어요..."
                disabled={isLoading}
                rows={6}
                className="resize-none"
              />
            </div>

            {/* 제출 버튼 */}
            <Button
              type="submit"
              disabled={isLoading || !question.trim()}
              className="w-full bg-accent-500 hover:bg-accent-600 py-6 text-lg"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="animate-spin">🤔</span>
                  AI가 답변을 생각하고 있어요...
                </span>
              ) : (
                'AI에게 물어보기'
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* 안내 메시지 */}
      <div className="text-center text-sm text-neutral-500">
        <p>💙 모든 질문과 답변은 기록에 저장됩니다</p>
      </div>
    </div>
  );
};


