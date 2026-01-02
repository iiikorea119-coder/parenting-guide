'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { saveFamilyProfile } from '@/app/setup/actions';
import { FamilyProfile } from '@/types/database';

interface FamilyProfileFormProps {
  initialData?: FamilyProfile | null;
}

interface Child {
  age: string | number;
  note: string;
}

/**
 * 가족 프로필 입력 폼 컴포넌트
 * 엄마 역할과 자녀 정보를 유연하게 입력받습니다 (1~5명).
 */
export const FamilyProfileForm = ({ initialData }: FamilyProfileFormProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  // 기존 데이터 파싱 또는 기본 1명으로 시작
  const childrenInfo = initialData?.children_info as Array<{ age: number; note: string }> | null;
  const [children, setChildren] = useState<Child[]>(
    childrenInfo && childrenInfo.length > 0
      ? childrenInfo.map(child => ({ age: child.age, note: child.note }))
      : [{ age: '', note: '' }] // 기본 1명
  );

  /**
   * 자녀 추가
   */
  const handleAddChild = () => {
    if (children.length >= 5) {
      setError('최대 5명까지만 등록할 수 있습니다.');
      setTimeout(() => setError(null), 3000);
      return;
    }
    setChildren([...children, { age: '', note: '' }]);
  };

  /**
   * 자녀 삭제
   */
  const handleRemoveChild = (index: number) => {
    if (children.length <= 1) {
      setError('최소 1명의 자녀 정보는 필요합니다.');
      setTimeout(() => setError(null), 3000);
      return;
    }
    const newChildren = children.filter((_, i) => i !== index);
    setChildren(newChildren);
  };

  /**
   * 폼 제출 처리
   */
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setSuccess(false);

    const formData = new FormData(e.currentTarget);

    try {
      await saveFamilyProfile(formData);
      setSuccess(true);
      
      // 2초 후 질문하기 페이지로 이동
      setTimeout(() => {
        window.location.href = '/ask';
      }, 2000);
    } catch (err) {
      if (process.env.NODE_ENV === 'development') {
        console.error('가족 정보 저장 오류:', err);
      }
      setError('정보 저장 중 오류가 발생했습니다. 다시 시도해 주세요.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="space-y-6">
        {/* 성공 메시지 */}
        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
            ✅ 가족 정보가 저장되었습니다! 질문하기 페이지로 이동합니다...
          </div>
        )}

        {/* 오류 메시지 */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        {/* 엄마 역할 입력 */}
        <Card>
          <CardHeader>
            <CardTitle>나의 역할</CardTitle>
            <CardDescription>
              부모로서 어떤 역할을 하고 계신지 한 줄로 설명해 주세요
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              name="parent_role"
              placeholder="예: 40대 가정주부, 아이를 키우며 일상을 돌보고 있어요"
              defaultValue={initialData?.parent_role || ''}
              required
              disabled={isLoading}
              rows={3}
              className="resize-none"
            />
          </CardContent>
        </Card>

        {/* 자녀 정보 카드들 */}
        {children.map((child, index) => (
          <Card key={index} className="relative">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>
                    {children.length === 1 
                      ? '자녀 정보'
                      : index === 0 
                        ? '첫째 자녀 정보'
                        : index === 1
                          ? '둘째 자녀 정보'
                          : index === 2
                            ? '셋째 자녀 정보'
                            : index === 3
                              ? '넷째 자녀 정보'
                              : '다섯째 자녀 정보'
                    }
                  </CardTitle>
                  <CardDescription>
                    자녀의 나이와 성향을 알려주세요
                  </CardDescription>
                </div>
                {children.length > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => handleRemoveChild(index)}
                    disabled={isLoading}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    삭제
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label 
                  htmlFor={`child_${index}_age`} 
                  className="text-sm font-medium text-neutral-700"
                >
                  나이
                </label>
                <Input
                  id={`child_${index}_age`}
                  name={`child_${index}_age`}
                  type="number"
                  min="0"
                  max="20"
                  placeholder="예: 11"
                  defaultValue={child.age}
                  required
                  disabled={isLoading}
                />
              </div>
              <div className="space-y-2">
                <label 
                  htmlFor={`child_${index}_note`} 
                  className="text-sm font-medium text-neutral-700"
                >
                  성향 및 특징
                </label>
                <Textarea
                  id={`child_${index}_note`}
                  name={`child_${index}_note`}
                  placeholder="예: 예민한 편이고, 학교생활에 적응 중이에요"
                  defaultValue={child.note}
                  required
                  disabled={isLoading}
                  rows={2}
                  className="resize-none"
                />
              </div>
            </CardContent>
          </Card>
        ))}

        {/* 자녀 추가 버튼 */}
        {children.length < 5 && (
          <Button
            type="button"
            variant="outline"
            onClick={handleAddChild}
            disabled={isLoading}
            className="w-full border-dashed border-2 py-6 hover:bg-primary-50"
          >
            ➕ 자녀 추가 ({children.length}/5)
          </Button>
        )}

        {/* 저장 버튼 */}
        <div className="flex gap-4">
          <Button
            type="submit"
            disabled={isLoading || success}
            className="flex-1 bg-accent-500 hover:bg-accent-600 py-6"
          >
            {isLoading ? '저장 중...' : success ? '저장 완료!' : '저장하기'}
          </Button>
        </div>

        <p className="text-sm text-neutral-500 text-center">
          💡 나중에 언제든지 수정할 수 있습니다
        </p>
      </div>
    </form>
  );
};
