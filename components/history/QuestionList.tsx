'use client';

import { useState } from 'react';
import { Question } from '@/types/database';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatDate } from '@/lib/utils/date';
import { getCategoryById, getAllCategories } from '@/lib/utils/categoryClassifier';
import { toggleFavorite, togglePin } from '@/app/history/actions';

interface QuestionListProps {
  questions: Question[];
}

/**
 * 질문 목록 컴포넌트
 * Accordion을 사용하여 질문과 답변을 표시하고 즐겨찾기/고정 기능을 제공합니다.
 */
export const QuestionList = ({ questions }: QuestionListProps) => {
  const [filter, setFilter] = useState<string>('all');
  const [loadingId, setLoadingId] = useState<string | null>(null);

  /**
   * 즐겨찾기 토글
   */
  const handleToggleFavorite = async (questionId: string) => {
    setLoadingId(questionId);
    try {
      await toggleFavorite(questionId);
    } catch (error) {
      console.error('즐겨찾기 토글 실패:', error);
      alert('즐겨찾기 업데이트에 실패했습니다.');
    } finally {
      setLoadingId(null);
    }
  };

  /**
   * 고정 토글
   */
  const handleTogglePin = async (questionId: string) => {
    setLoadingId(questionId);
    try {
      await togglePin(questionId);
    } catch (error) {
      console.error('고정 토글 실패:', error);
      alert('고정 업데이트에 실패했습니다.');
    } finally {
      setLoadingId(null);
    }
  };

  // 필터링된 질문 목록
  const filteredQuestions = questions.filter((q) => {
    if (filter === 'all') return true;
    if (filter === 'favorites') return q.is_favorite;
    if (filter === 'pinned') return q.is_pinned;
    return q.category === filter;
  });

  // 카테고리 목록
  const categories = getAllCategories();

  return (
    <div className="space-y-4">
      {/* 필터 버튼 */}
      <div className="flex flex-wrap gap-2 pb-4 border-b">
        <Button
          variant={filter === 'all' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('all')}
          className={filter === 'all' ? 'bg-accent-500' : ''}
        >
          전체 ({questions.length})
        </Button>
        <Button
          variant={filter === 'favorites' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('favorites')}
          className={filter === 'favorites' ? 'bg-accent-500' : ''}
        >
          ⭐ 즐겨찾기 ({questions.filter((q) => q.is_favorite).length})
        </Button>
        <Button
          variant={filter === 'pinned' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setFilter('pinned')}
          className={filter === 'pinned' ? 'bg-accent-500' : ''}
        >
          📌 고정 ({questions.filter((q) => q.is_pinned).length})
        </Button>
        
        {/* 카테고리 필터 */}
        {categories.slice(1).map((cat) => {
          const count = questions.filter((q) => q.category === cat.id).length;
          if (count === 0) return null;
          
          return (
            <Button
              key={cat.id}
              variant={filter === cat.id ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter(cat.id)}
              className={filter === cat.id ? 'bg-accent-500' : ''}
            >
              {cat.emoji} {cat.name} ({count})
            </Button>
          );
        })}
      </div>

      {/* 질문 목록 */}
      {filteredQuestions.length === 0 ? (
        <div className="text-center py-8 text-neutral-500">
          <p>해당하는 질문이 없습니다.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredQuestions.map((question) => {
            const category = getCategoryById(question.category || 'general');
            const isLoading = loadingId === question.id;

            return (
              <Card
                key={question.id}
                className={`shadow-md hover:shadow-lg transition-shadow duration-200 ${
                  question.is_pinned ? 'border-2 border-accent-400 bg-accent-50/30' : ''
                }`}
              >
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value={question.id} className="border-none">
                    {/* 질문 헤더 */}
                    <AccordionTrigger className="px-6 py-4 hover:no-underline">
                      <div className="flex items-start gap-4 w-full text-left">
                        <div className="flex-shrink-0 mt-1">
                          <div className="w-10 h-10 bg-accent-100 rounded-full flex items-center justify-center">
                            <span className="text-xl">💬</span>
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2 flex-wrap">
                            {question.is_pinned && (
                              <Badge variant="outline" className="bg-accent-100 text-accent-700 border-accent-300">
                                📌 고정됨
                              </Badge>
                            )}
                            {question.is_favorite && (
                              <Badge variant="outline" className="bg-yellow-100 text-yellow-700 border-yellow-300">
                                ⭐ 즐겨찾기
                              </Badge>
                            )}
                            <Badge variant="outline" className={category.color}>
                              {category.emoji} {category.name}
                            </Badge>
                          </div>
                          <p className="text-neutral-800 font-medium line-clamp-2 mb-2">
                            {question.situation_text}
                          </p>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-neutral-500">
                              {formatDate(question.created_at)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </AccordionTrigger>

                    {/* AI 답변 내용 */}
                    <AccordionContent className="px-6 pb-6">
                      <div className="ml-14 space-y-4">
                        <div className="pl-4 border-l-4 border-accent-200">
                          <div className="flex items-center gap-2 mb-3">
                            <span className="text-lg">🤖</span>
                            <span className="text-sm font-medium text-accent-700">
                              AI의 조언
                            </span>
                          </div>
                          <p className="text-neutral-700 leading-relaxed whitespace-pre-wrap">
                            {question.ai_response}
                          </p>
                        </div>

                        {/* 액션 버튼 */}
                        <div className="flex gap-2 pt-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleToggleFavorite(question.id)}
                            disabled={isLoading}
                            className={question.is_favorite ? 'bg-yellow-50 border-yellow-300' : ''}
                          >
                            {question.is_favorite ? '⭐ 즐겨찾기 해제' : '☆ 즐겨찾기'}
                          </Button>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleTogglePin(question.id)}
                            disabled={isLoading}
                            className={question.is_pinned ? 'bg-accent-50 border-accent-300' : ''}
                          >
                            {question.is_pinned ? '📌 고정 해제' : '📍 상단 고정'}
                          </Button>
                        </div>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};
