import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

/**
 * 빈 상태 컴포넌트
 * 아직 질문이 없을 때 표시됩니다.
 */
export const EmptyState = () => {
  return (
    <Card className="shadow-lg">
      <CardContent className="py-16 text-center">
        <div className="mb-6">
          <div className="text-6xl mb-4">📭</div>
          <h2 className="text-2xl font-semibold text-neutral-800 mb-2">
            아직 질문이 없습니다
          </h2>
          <p className="text-neutral-600">
            첫 번째 질문을 하고 AI의 조언을 받아보세요!
          </p>
        </div>

        <Link href="/ask">
          <Button className="bg-accent-500 hover:bg-accent-600">
            질문하러 가기
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
};


