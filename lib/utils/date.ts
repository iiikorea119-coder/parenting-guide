/**
 * 날짜 포맷팅 유틸리티 함수들
 */

/**
 * ISO 날짜 문자열을 한글 형식으로 변환
 * @param isoDate - ISO 8601 날짜 문자열
 * @returns 한글 형식 날짜 (예: 2024년 1월 15일 오후 3:24)
 */
export const formatDate = (isoDate: string): string => {
  const date = new Date(isoDate);
  
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const hours = date.getHours();
  const minutes = date.getMinutes();
  
  const period = hours < 12 ? '오전' : '오후';
  const displayHours = hours % 12 || 12;
  const displayMinutes = minutes.toString().padStart(2, '0');
  
  return `${year}년 ${month}월 ${day}일 ${period} ${displayHours}:${displayMinutes}`;
};

/**
 * 상대 시간 표시 (몇 분 전, 몇 시간 전 등)
 * @param isoDate - ISO 8601 날짜 문자열
 * @returns 상대 시간 문자열
 */
export const getRelativeTime = (isoDate: string): string => {
  const now = new Date();
  const date = new Date(isoDate);
  const diffMs = now.getTime() - date.getTime();
  
  const diffMinutes = Math.floor(diffMs / 1000 / 60);
  const diffHours = Math.floor(diffMinutes / 60);
  const diffDays = Math.floor(diffHours / 24);
  
  if (diffMinutes < 1) return '방금 전';
  if (diffMinutes < 60) return `${diffMinutes}분 전`;
  if (diffHours < 24) return `${diffHours}시간 전`;
  if (diffDays < 7) return `${diffDays}일 전`;
  
  // 7일 이상이면 날짜 표시
  return formatDate(isoDate);
};

/**
 * 날짜별로 질문 그룹화
 * @param questions - 질문 배열
 * @returns 날짜별로 그룹화된 질문
 */
export const groupQuestionsByDate = <T extends { created_at: string }>(
  questions: T[]
): Record<string, T[]> => {
  const grouped: Record<string, T[]> = {};
  
  questions.forEach((question) => {
    const date = new Date(question.created_at);
    const dateKey = `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`;
    
    if (!grouped[dateKey]) {
      grouped[dateKey] = [];
    }
    grouped[dateKey].push(question);
  });
  
  return grouped;
};


