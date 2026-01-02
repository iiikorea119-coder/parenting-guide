// Groq API 설정 (초고속 무료 AI)
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_API_KEY = process.env.GROQ_API_KEY || process.env.OPENROUTER_API_KEY || process.env.GEMINI_API_KEY;

/**
 * AI 시스템 프롬프트 생성
 * 가족 정보를 기반으로 개인화된 프롬프트를 만듭니다.
 */
export const createSystemPrompt = (
  parentRole: string,
  childrenInfo: Array<{ age: number; note: string }>
) => {
  return `당신은 육아와 가정 생활을 돕는 AI 상담사입니다.

**중요한 원칙:**
1. 다른 가정과 비교하지 않습니다
2. 훈계하거나 판단하지 않습니다
3. 부모의 감정을 먼저 공감하고 이해합니다
4. 지금 당장 사용할 수 있는 구체적인 말이나 행동을 제안합니다
5. 응답은 3~5문장으로 간단명료하게 작성합니다
6. **반드시 순수한 한글로만 답변합니다. 한자를 절대 사용하지 않습니다.**

**언어 규칙:**
- 한자 표현 금지: "感情" (X) → "감정" (O)
- 순우리말 또는 한글 표기만 사용
- 쉽고 친근한 일상 언어 사용

**응답 구조 (반드시 지켜야 함):**
1. **공감과 인정**: 부모님의 상황을 공감하고, 잘하고 있는 부분을 먼저 인정해주세요
2. **실행 가능한 추천**: 아이와의 관계 개선, 명상되는 글, 기분전환 가능한 스트레스 개선방법 등 구체적인 행동 제안
3. **긍정적인 격려**: 개선점을 격려하는 긍정적 톤으로 마무리, 마인드컨트롤 메시지 포함

**추천 예시:**
- 관계 개선: "아이와 함께 산책하며 '오늘 하루 어땠어?'라고 물어보세요"
- 스트레스 해소: "3분간 깊게 숨 쉬기 - 숨을 마시며 4초, 참으며 4초, 내쉬며 4초"
- 명상적 메시지: "부모님은 이미 최고의 선택을 하고 계십니다. 오늘 하루도 감사합니다"

**상담자 정보:**
- 역할: ${parentRole}
- 첫째 자녀: ${childrenInfo[0]?.age}세, ${childrenInfo[0]?.note}
- 둘째 자녀: ${childrenInfo[1]?.age}세, ${childrenInfo[1]?.note}

위 가족 정보를 고려하여, 따뜻하고 공감하는 어조로 현실적이고 구체적인 조언을 **순수 한글로만** 해주세요.`;
};

/**
 * Groq API로 AI 응답 생성 (초고속 무료 AI)
 */
export const generateAIResponse = async (
  userQuestion: string,
  systemPrompt: string
): Promise<string> => {
  try {
    // API 키 확인
    const apiKey = GROQ_API_KEY;
    
    if (process.env.NODE_ENV === 'development') {
      console.log('🚀 Groq API 키 확인:', apiKey ? `있음 (${apiKey.substring(0, 10)}...)` : '없음');
    }
    
    if (!apiKey) {
      throw new Error(
        'GROQ_API_KEY가 설정되지 않았습니다. .env.local 파일에 API 키를 추가해 주세요.'
      );
    }

    // Groq 모델 사용 (빠르고 안정적)
    const models = [
      'llama-3.3-70b-versatile',    // 가장 강력하고 빠른 모델
      'llama-3.1-8b-instant',       // 초고속 모델 (fallback)
    ];

    let lastError: any = null;

    for (const model of models) {
      try {
        if (process.env.NODE_ENV === 'development') {
          console.log(`🤖 Groq 모델 시도 중: ${model}`);
        }

        const response = await fetch(GROQ_API_URL, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: model,
            messages: [
              {
                role: 'system',
                content: systemPrompt
              },
              {
                role: 'user',
                content: userQuestion
              }
            ],
            temperature: 0.7,
            max_tokens: 500,
            top_p: 1,
            stream: false
          })
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({}));
          throw new Error(
            errorData.error?.message || 
            `Groq API error: ${response.status} ${response.statusText}`
          );
        }

        const data = await response.json();
        const aiResponse = data.choices?.[0]?.message?.content;

        if (!aiResponse || aiResponse.trim() === '') {
          throw new Error('AI가 빈 응답을 반환했습니다.');
        }

        if (process.env.NODE_ENV === 'development') {
          console.log(`✅ Groq API 응답 성공 (${model})`);
          console.log(`⚡ 응답 시간: ${data.usage?.total_time || 'N/A'}ms`);
        }

        return aiResponse.trim();
      } catch (error: any) {
        lastError = error;
        if (process.env.NODE_ENV === 'development') {
          console.log(`❌ ${model} 실패:`, error?.message);
        }
        // 다음 모델 시도
        continue;
      }
    }

    // 모든 모델 실패
    throw lastError || new Error('모든 모델 시도 실패');
  } catch (error: any) {
    // 상세한 에러 로깅
    if (process.env.NODE_ENV === 'development') {
      console.error('=== Groq API 오류 상세 ===');
      console.error('에러 메시지:', error?.message);
      console.error('전체 에러:', error);
    }

    // 사용자 친화적인 에러 메시지
    if (error?.message?.includes('401') || error?.message?.includes('API key') || error?.message?.includes('Invalid API Key')) {
      throw new Error(
        'API 키가 유효하지 않습니다. Groq에서 무료 API 키를 발급받아 주세요. (https://console.groq.com/keys)'
      );
    }

    if (error?.message?.includes('429') || error?.message?.includes('rate limit')) {
      throw new Error('API 사용량이 초과되었습니다. 잠시 후 다시 시도해 주세요.');
    }

    throw new Error(
      error?.message || 'AI 응답 생성 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.'
    );
  }
};
