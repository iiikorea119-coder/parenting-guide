/**
 * 질문 카테고리 자동 분류 시스템
 * 키워드 기반으로 질문을 적절한 카테고리로 분류합니다.
 */

export interface Category {
  id: string;
  name: string;
  keywords: string[];
  emoji: string;
  color: string;
}

/**
 * 카테고리 정의
 */
export const CATEGORIES: Category[] = [
  {
    id: 'emotion',
    name: '엄마 감정',
    keywords: [
      '지쳤', '힘들', '스트레스', '짜증', '화', '우울',
      '죄책감', '미안', '후회', '불안', '걱정', '두려',
      '외롭', '답답', '막막', '지침', '번아웃'
    ],
    emoji: '💙',
    color: 'bg-blue-100 text-blue-700',
  },
  {
    id: 'school',
    name: '학교생활',
    keywords: [
      '학교', '선생님', '등교', '하교', '수업', '시험',
      '성적', '숙제', '공부', '학원', '과외', '학습',
      '학년', '반', '교실'
    ],
    emoji: '🏫',
    color: 'bg-green-100 text-green-700',
  },
  {
    id: 'friends',
    name: '친구관계',
    keywords: [
      '친구', '또래', '놀림', '따돌림', '괴롭힘', '왕따',
      '사귀', '어울리', '사회성', '인기', '단짝', '소외'
    ],
    emoji: '👥',
    color: 'bg-purple-100 text-purple-700',
  },
  {
    id: 'siblings',
    name: '형제관계',
    keywords: [
      '형제', '자매', '오빠', '언니', '동생', '첫째',
      '둘째', '막내', '싸우', '다투', '경쟁', '질투',
      '편애', '차별'
    ],
    emoji: '👨‍👩‍👧‍👦',
    color: 'bg-pink-100 text-pink-700',
  },
  {
    id: 'behavior',
    name: '행동문제',
    keywords: [
      '떼', '고집', '반항', '말 안 들', '거짓말', '도둑질',
      '폭력', '욕설', '난폭', '버릇', '습관', '말대꾸',
      '반항기', '대들'
    ],
    emoji: '⚠️',
    color: 'bg-orange-100 text-orange-700',
  },
  {
    id: 'health',
    name: '건강/발달',
    keywords: [
      '수면', '잠', '식사', '편식', '밥', '발달', '성장',
      '키', '몸무게', '아프', '질병', '병원', '약',
      '말', '언어', '늦'
    ],
    emoji: '🏥',
    color: 'bg-red-100 text-red-700',
  },
  {
    id: 'independence',
    name: '자립심/독립',
    keywords: [
      '혼자', '스스로', '독립', '자립', '의존', '자기주도',
      '책임감', '정리', '청소', '준비', '알아서'
    ],
    emoji: '🎯',
    color: 'bg-yellow-100 text-yellow-700',
  },
  {
    id: 'emotions',
    name: '아이 감정',
    keywords: [
      '우는', '울', '슬퍼', '속상', '분노', '화내',
      '감정', '예민', '민감', '짜증', '화', '불안해',
      '두려워', '무서워'
    ],
    emoji: '😢',
    color: 'bg-indigo-100 text-indigo-700',
  },
  {
    id: 'puberty',
    name: '사춘기',
    keywords: [
      '사춘기', '반항기', '대화 거부', '방문 닫',
      '휴대폰', '게임', '외모', '이성', '변성기',
      '2차 성징'
    ],
    emoji: '🌪️',
    color: 'bg-gray-100 text-gray-700',
  },
  {
    id: 'communication',
    name: '의사소통',
    keywords: [
      '대화', '말', '소통', '표현', '이야기', '듣지 않',
      '무시', '말해야', '어떻게 말', '대답', '말투'
    ],
    emoji: '💬',
    color: 'bg-teal-100 text-teal-700',
  },
  {
    id: 'discipline',
    name: '훈육/양육',
    keywords: [
      '훈육', '양육', '교육', '가르치', '규칙', '보상',
      '벌', '칭찬', '야단', '혼내', '때리', '체벌'
    ],
    emoji: '📚',
    color: 'bg-cyan-100 text-cyan-700',
  },
  {
    id: 'digital',
    name: '디지털/미디어',
    keywords: [
      '스마트폰', '휴대폰', '핸드폰', '게임', '유튜브',
      '영상', '컴퓨터', '인터넷', '디지털', '미디어',
      '화면', '중독'
    ],
    emoji: '📱',
    color: 'bg-violet-100 text-violet-700',
  },
];

/**
 * 기본 카테고리 (분류 실패 시)
 */
export const DEFAULT_CATEGORY: Category = {
  id: 'general',
  name: '일반',
  keywords: [],
  emoji: '💭',
  color: 'bg-neutral-100 text-neutral-700',
};

/**
 * 질문 텍스트를 분석하여 적절한 카테고리 찾기
 */
export const classifyQuestion = (questionText: string): Category => {
  const lowerText = questionText.toLowerCase();
  const scores: { [key: string]: number } = {};

  // 각 카테고리별로 매칭되는 키워드 개수 계산
  CATEGORIES.forEach((category) => {
    const matchCount = category.keywords.filter((keyword) =>
      lowerText.includes(keyword)
    ).length;
    
    if (matchCount > 0) {
      scores[category.id] = matchCount;
    }
  });

  // 가장 높은 점수의 카테고리 선택
  if (Object.keys(scores).length === 0) {
    return DEFAULT_CATEGORY;
  }

  const bestCategoryId = Object.entries(scores).reduce((a, b) =>
    b[1] > a[1] ? b : a
  )[0];

  return CATEGORIES.find((c) => c.id === bestCategoryId) || DEFAULT_CATEGORY;
};

/**
 * 카테고리 ID로 카테고리 정보 찾기
 */
export const getCategoryById = (categoryId: string): Category => {
  return (
    CATEGORIES.find((c) => c.id === categoryId) || 
    (categoryId === 'general' ? DEFAULT_CATEGORY : DEFAULT_CATEGORY)
  );
};

/**
 * 모든 카테고리 목록 가져오기 (필터링용)
 */
export const getAllCategories = (): Category[] => {
  return [DEFAULT_CATEGORY, ...CATEGORIES];
};

