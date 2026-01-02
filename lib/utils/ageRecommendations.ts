/**
 * 나이대별 육아 조언 추천 시스템
 * 자녀의 나이에 맞는 적절한 질문과 조언 주제를 제공합니다.
 */

export interface AgeCategory {
  name: string;
  minAge: number;
  maxAge: number;
  description: string;
  emoji: string;
}

export interface RecommendedQuestion {
  category: string;
  question: string;
  description: string;
}

/**
 * 나이대별 카테고리 정의
 */
export const AGE_CATEGORIES: AgeCategory[] = [
  {
    name: '영유아기',
    minAge: 0,
    maxAge: 3,
    description: '0~3세 (수면, 식사, 발달)',
    emoji: '👶',
  },
  {
    name: '유치원기',
    minAge: 4,
    maxAge: 7,
    description: '4~7세 (놀이, 사회성, 유치원 적응)',
    emoji: '🧒',
  },
  {
    name: '초등 저학년',
    minAge: 8,
    maxAge: 10,
    description: '8~10세 (학교생활, 친구관계)',
    emoji: '👦',
  },
  {
    name: '초등 고학년',
    minAge: 11,
    maxAge: 13,
    description: '11~13세 (학습, 자립심)',
    emoji: '🧑',
  },
  {
    name: '청소년기',
    minAge: 14,
    maxAge: 20,
    description: '14세 이상 (사춘기, 진로, 정체성)',
    emoji: '👨',
  },
];

/**
 * 나이대별 추천 질문 모음
 */
export const RECOMMENDED_QUESTIONS: Record<string, RecommendedQuestion[]> = {
  영유아기: [
    {
      category: '수면',
      question: '아이가 밤에 자주 깨서 너무 힘들어요',
      description: '밤중 수면 문제',
    },
    {
      category: '식사',
      question: '아이가 편식이 심해서 걱정이에요',
      description: '편식 및 식습관',
    },
    {
      category: '발달',
      question: '또래보다 말이 늦은 것 같아 걱정돼요',
      description: '언어 발달 관련',
    },
    {
      category: '훈육',
      question: '떼쓰고 울 때 어떻게 대응해야 할까요?',
      description: '떼쓰기 대응법',
    },
  ],
  유치원기: [
    {
      category: '사회성',
      question: '유치원에서 친구들과 잘 어울리지 못해요',
      description: '또래 관계',
    },
    {
      category: '분리불안',
      question: '엄마와 떨어지기 싫어하고 유치원 가기 싫어해요',
      description: '유치원 적응',
    },
    {
      category: '감정',
      question: '감정 표현이 거칠고 화를 자주 내요',
      description: '감정 조절',
    },
    {
      category: '자립',
      question: '혼자서 옷 입기나 정리정돈을 안 하려고 해요',
      description: '생활습관 형성',
    },
  ],
  '초등 저학년': [
    {
      category: '학교생활',
      question: '학교 가기 싫어하고 아침마다 힘들어해요',
      description: '학교 적응',
    },
    {
      category: '친구관계',
      question: '친구들이 놀려서 속상해해요',
      description: '또래 갈등',
    },
    {
      category: '학습',
      question: '숙제하기 싫어하고 공부에 흥미가 없어요',
      description: '학습 의욕',
    },
    {
      category: '형제',
      question: '형제끼리 매일 싸우고 다퉈서 힘들어요',
      description: '형제 갈등',
    },
  ],
  '초등 고학년': [
    {
      category: '자존감',
      question: '자신감이 없고 매사에 소극적이에요',
      description: '자존감 형성',
    },
    {
      category: '학습',
      question: '성적에 대한 스트레스가 심한 것 같아요',
      description: '학업 스트레스',
    },
    {
      category: '독립심',
      question: '스스로 하려는 의지가 없고 의존적이에요',
      description: '자립심 키우기',
    },
    {
      category: '디지털',
      question: '스마트폰과 게임에만 빠져있어요',
      description: '미디어 사용',
    },
  ],
  청소년기: [
    {
      category: '사춘기',
      question: '대화를 거부하고 방에만 있어요',
      description: '의사소통 단절',
    },
    {
      category: '진로',
      question: '진로나 미래에 대해 고민이 많은 것 같아요',
      description: '진로 고민',
    },
    {
      category: '정체성',
      question: '자기 자신에 대해 혼란스러워하는 것 같아요',
      description: '정체성 형성',
    },
    {
      category: '독립',
      question: '부모로부터 독립하고 싶어하지만 준비가 안 된 것 같아요',
      description: '독립 준비',
    },
  ],
};

/**
 * 공통 추천 질문 (모든 연령대)
 */
export const COMMON_QUESTIONS: RecommendedQuestion[] = [
  {
    category: '엄마 감정',
    question: '제가 너무 지쳐서 아이에게 짜증을 내게 돼요',
    description: '양육 스트레스',
  },
  {
    category: '엄마 감정',
    question: '좋은 엄마가 아닌 것 같아서 죄책감이 들어요',
    description: '엄마 죄책감',
  },
  {
    category: '의사소통',
    question: '아이에게 뭐라고 말해야 할지 모르겠어요',
    description: '대화법',
  },
  {
    category: '훈육',
    question: '훈육과 사랑의 균형을 어떻게 맞춰야 할까요?',
    description: '균형잡힌 양육',
  },
];

/**
 * 자녀 나이를 기반으로 적절한 카테고리 찾기
 */
export const getAgeCategoryForAge = (age: number): AgeCategory | null => {
  return (
    AGE_CATEGORIES.find(
      (category) => age >= category.minAge && age <= category.maxAge
    ) || null
  );
};

/**
 * 자녀들의 나이를 기반으로 추천 질문 가져오기
 */
export const getRecommendedQuestionsForChildren = (
  children: Array<{ age: number; note: string }>
): RecommendedQuestion[] => {
  const recommendations: RecommendedQuestion[] = [];
  const addedQuestions = new Set<string>();

  // 각 자녀의 나이대별 추천 질문 추가
  children.forEach((child) => {
    const category = getAgeCategoryForAge(child.age);
    if (category) {
      const questions = RECOMMENDED_QUESTIONS[category.name] || [];
      questions.forEach((q) => {
        if (!addedQuestions.has(q.question)) {
          recommendations.push(q);
          addedQuestions.add(q.question);
        }
      });
    }
  });

  // 공통 질문 추가
  COMMON_QUESTIONS.forEach((q) => {
    if (!addedQuestions.has(q.question)) {
      recommendations.push(q);
      addedQuestions.add(q.question);
    }
  });

  return recommendations;
};

/**
 * 자녀 나이 요약 텍스트 생성
 */
export const getChildrenAgeSummary = (
  children: Array<{ age: number; note: string }>
): string => {
  if (children.length === 0) return '';

  const categories = children
    .map((child) => {
      const category = getAgeCategoryForAge(child.age);
      return category ? `${category.emoji} ${child.age}세 (${category.name})` : `${child.age}세`;
    })
    .join(', ');

  return `자녀: ${categories}`;
};

