📄 PRD — 우리 집 맞춤형 AI 육아·생활 도우미
1. 개요 (Overview)

제품명(가칭)
우리 집 맞춤형 AI 육아·생활 도우미

목표
가정주부 엄마가 자신의 가정 상황을 기반으로
육아·감정·생활 전반에 대해 공감 중심의 현실적인 AI 조언을 받을 수 있는 개인용 웹 서비스

핵심 가치

비교하지 않는다

훈계하지 않는다

지금 당장 쓸 수 있는 말과 행동을 제안한다

타겟 사용자

40대 가정주부

초등학생 자녀를 둔 부모

AI 입문자/비개발자도 사용할 수 있는 단순한 UX

2. 주요 기능 (Core Features)
2.1 사용자 인증 (Authentication)

이메일 기반 로그인

Supabase Auth 사용

1인 1계정 개인용 서비스

2.2 우리 집 정보 설정 (Family Profile)

엄마 역할 한 줄 설명 입력

자녀 정보 입력 (고정 2명)

나이

성향/특징

해당 정보는 AI 응답의 컨텍스트로 활용

2.3 상황 질문 & AI 응답 (Core Feature)

사용자가 오늘의 상황을 자유 텍스트로 입력

Gemini API를 통해:

감정 공감

현실적인 말/행동 제안

응답은 3~5문장으로 제한

2.4 질문 기록 조회 (History)

과거 질문과 AI 답변 리스트 확인

날짜 기준 정렬

수정/삭제 기능 없음 (읽기 전용)

3. 화면 구성 (UI / Pages)
3.1 로그인 화면 /login

목적

사용자 인증

구성 요소

서비스 제목

이메일 입력 필드

비밀번호 입력 필드

로그인 버튼

3.2 우리 집 설정 화면 /setup

목적

AI가 이해할 수 있는 가족 컨텍스트 저장

구성 요소

엄마 역할 한 줄 입력

자녀 1 정보

나이

성향

자녀 2 정보

나이

성향

저장 버튼

3.3 질문하기 화면 /ask

목적

핵심 사용 화면

구성 요소

상황 입력 Textarea

예시 질문 버튼

“아이들이 계속 싸워요”

“제가 너무 지쳤어요”

“뭐라고 말해야 할지 모르겠어요”

AI에게 물어보기 버튼

AI 응답 출력 카드

3.4 질문 기록 화면 /history

목적

사용자의 고민 기록을 되돌아보기

구성 요소

질문 리스트

날짜

질문 요약

클릭 시 AI 답변 펼쳐보기 (Accordion)

4. 사용 기술 (Tech Stack)
4.1 Frontend

Next.js (App Router)

TypeScript

shadcn/ui

Card

Input

Textarea

Button

Accordion

Badge

4.2 Backend / DB

Supabase

Auth (이메일 로그인)

Database (PostgreSQL)

Row Level Security (RLS)

4.3 AI

Google Gemini API

서버 액션 또는 API Route에서 호출

프롬프트 구성:

시스템 프롬프트

가족 정보 컨텍스트

사용자 질문

4.4 개발 도구

Cursor

GitHub (선택)

5. 데이터 구조 (Supabase)
5.1 users (Supabase Auth 기본)

Supabase Auth 기본 테이블 사용

5.2 family_profile
컬럼명	타입	설명
id	uuid	PK
user_id	uuid	Auth 사용자 ID
parent_role	text	엄마 역할 설명
children_info	jsonb	자녀 정보
created_at	timestamp	생성일

children_info 예시

[
  { "age": 11, "note": "예민한 편" },
  { "age": 7, "note": "활동적이고 감정 표현이 빠름" }
]

5.3 questions
컬럼명	타입	설명
id	uuid	PK
user_id	uuid	사용자 ID
situation_text	text	사용자 질문
ai_response	text	AI 응답
category	text	(선택) 육아 / 감정
created_at	timestamp	생성일
6. Gemini 프롬프트 구조 (요약)
시스템 프롬프트

공감 우선

훈계/비교 금지

3~5문장 제한

현실적인 제안

컨텍스트

엄마 나이 및 역할

자녀 나이 및 성향

사용자 입력

오늘의 상황 자유 서술

7. MVP 범위 정의 (중요)
포함 ⭕

로그인

가족 정보 저장

질문 → AI 응답

질문 기록 조회

제외 ❌

알림

푸시

자녀 추가/삭제

소셜 기능

결제

8. 성공 기준 (2주 후)

내가 실제 상황에서 3번 이상 사용함

“이건 내가 계속 쓰고 싶다”는 느낌

기능 추가보다 완성 경험 확보