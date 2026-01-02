'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface AIResponseCardProps {
  question: string;
  answer: string;
}

/**
 * AI 응답 표시 카드 컴포넌트
 * 질문과 AI의 답변을 보기 좋게 표시합니다.
 */
export const AIResponseCard = ({ question, answer }: AIResponseCardProps) => {
  return (
    <Card className="shadow-xl border-2 border-accent-200 bg-gradient-to-br from-white to-accent-50">
      <CardHeader>
        <CardTitle className="text-accent-700 flex items-center gap-2">
          <span>🤖</span>
          <span>AI 조언</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* 사용자 질문 */}
        <div className="bg-white rounded-lg p-4 border border-neutral-200">
          <p className="text-sm font-medium text-neutral-500 mb-2">
            💬 나의 질문
          </p>
          <p className="text-neutral-800 whitespace-pre-wrap">
            {question}
          </p>
        </div>

        {/* AI 응답 */}
        <div className="bg-white rounded-lg p-4 border border-accent-200">
          <p className="text-sm font-medium text-accent-600 mb-2">
            💙 AI의 조언
          </p>
          <p className="text-neutral-800 leading-relaxed whitespace-pre-wrap">
            {answer}
          </p>
        </div>

        {/* 안내 메시지 */}
        <div className="text-xs text-neutral-500 text-center pt-2">
          이 답변은 기록에 저장되었습니다
        </div>
      </CardContent>
    </Card>
  );
};


