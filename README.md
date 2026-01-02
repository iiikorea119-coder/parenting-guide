# 🏠 우리 집 맞춤형 AI 육아·생활 도우미

가족을 위한 공감 중심의 AI 육아 조언 서비스

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Supabase](https://img.shields.io/badge/Supabase-Auth%20%2B%20DB-green?logo=supabase)
![Gemini](https://img.shields.io/badge/Google-Gemini%20AI-orange)

## 🎯 프로젝트 개요

40대 가정주부가 자신의 가정 상황을 기반으로 육아·감정·생활 전반에 대해 **공감 중심의 현실적인 AI 조언**을 받을 수 있는 개인용 웹 서비스입니다.

### 핵심 가치

- ✅ **비교하지 않는다** - 다른 가정과 비교하지 않고 우리 집만의 방법을 찾습니다
- ✅ **훈계하지 않는다** - 부모님의 마음을 이해하고 공감으로 함께합니다
- ✅ **실용적인 조언** - 지금 당장 사용할 수 있는 구체적인 말과 행동을 제안합니다

## 🚀 기술 스택

### Frontend
- **Next.js 15** - App Router, Server Components
- **TypeScript** - 타입 안전성
- **Tailwind CSS** - 유틸리티 기반 스타일링
- **Shadcn/ui** - 재사용 가능한 UI 컴포넌트

### Backend & Database
- **Supabase** - 인증, PostgreSQL, Row Level Security
- **Server Actions** - 서버 사이드 데이터 처리

### AI
- **Google Gemini API** - AI 응답 생성

### 개발 도구
- **ESLint** - 코드 품질 관리
- **Cursor** - AI 기반 개발 환경

## 📦 설치 및 실행

### 1. 저장소 클론 및 의존성 설치

```bash
# 의존성 설치
npm install
```

### 2. 환경 변수 설정

`env.example` 파일을 참고하여 `.env.local` 파일을 생성합니다:

```env
# Supabase 설정
NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

# Gemini API 설정
GEMINI_API_KEY=your-gemini-api-key

# 앱 설정
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

#### Supabase 설정 방법
1. [Supabase](https://supabase.com)에서 새 프로젝트 생성
2. Project Settings → API에서 URL과 키 복사
3. SQL Editor에서 `docs/supabase-setup.sql` 스크립트 실행

#### Gemini API 키 발급
1. [Google AI Studio](https://ai.google.dev/)에 접속
2. "Get API Key" 버튼 클릭
3. API 키 생성 및 복사

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인합니다.

## 📁 프로젝트 구조

```
parenting-guide/
├── app/                      # Next.js App Router
│   ├── (auth)/
│   │   ├── login/           # 로그인 페이지
│   │   └── callback/        # 인증 콜백
│   ├── ask/                 # 질문하기 (핵심 기능)
│   ├── history/             # 질문 기록
│   ├── setup/               # 가족 설정
│   ├── layout.tsx           # 루트 레이아웃
│   ├── page.tsx             # 홈 페이지
│   └── globals.css          # 전역 스타일
├── components/
│   ├── auth/                # 인증 관련 컴포넌트
│   ├── ask/                 # 질문하기 컴포넌트
│   ├── history/             # 기록 컴포넌트
│   ├── setup/               # 설정 컴포넌트
│   ├── layout/              # 레이아웃 컴포넌트
│   └── ui/                  # Shadcn/ui 컴포넌트
├── lib/
│   ├── ai/                  # AI 관련 유틸리티
│   │   └──         # Gemini API 클라이언트
│   ├── supabase/            # Supabase 클라이언트
│   │   ├── client.ts        # 브라우저용
│   │   ├── server.ts        # 서버용
│   │   └── middleware.ts    # 미들웨어용
│   └── utils/               # 유틸리티 함수
│       └── date.ts          # 날짜 포맷팅
├── types/
│   └── database.ts          # DB 타입 정의
├── docs/
│   ├── PRD.md              # 제품 요구사항 문서
│   ├── design-system.md    # 디자인 시스템
│   └── supabase-setup.sql  # DB 설정 스크립트
└── middleware.ts            # Next.js 미들웨어

```

## 🎨 주요 기능

### 1. 사용자 인증 🔐
- 이메일 기반 로그인/회원가입
- Supabase Auth 통합
- 자동 세션 관리

### 2. 우리 집 설정 👨‍👩‍👧‍👦
- 엄마 역할 한 줄 설명
- 자녀 2명 정보 (나이, 성향)
- 언제든 수정 가능

### 3. 질문하기 💬 **(핵심 기능)**
- 자유로운 텍스트 입력
- 예시 질문 버튼 3개
- Gemini AI 기반 응답
- 가족 정보를 고려한 개인화된 조언
- 3~5문장으로 제한된 간결한 답변

### 4. 질문 기록 📝
- 과거 질문 및 답변 조회
- 최신순 정렬
- Accordion으로 답변 펼쳐보기
- 읽기 전용 (수정/삭제 없음)

## 🎨 디자인 시스템

### 브랜드 컬러

- **Primary (메인)**: Warm Beige `#FFB366`
  - 가정의 따뜻함과 편안함
- **Accent (포인트)**: Soft Blue `#3B82F6`
  - 신뢰감과 차분함
- **Neutral**: Warm Gray
  - 텍스트 및 보조 UI

상세한 디자인 가이드는 [docs/design-system.md](./docs/design-system.md)를 참고하세요.

## 📊 데이터베이스 구조

### family_profile
```sql
id            uuid (PK)
user_id       uuid (FK → auth.users)
parent_role   text
children_info jsonb  -- [{ age: 11, note: "..." }, { age: 7, note: "..." }]
created_at    timestamp
updated_at    timestamp
```

### questions
```sql
id              uuid (PK)
user_id         uuid (FK → auth.users)
situation_text  text  -- 사용자 질문
ai_response     text  -- AI 답변
category        text  -- 카테고리 (예: 육아)
created_at      timestamp
```

## 🤖 AI 프롬프트 전략

```
시스템 프롬프트:
├─ 원칙 설정
│  ├─ 비교하지 않음
│  ├─ 훈계하지 않음
│  ├─ 감정 공감 우선
│  └─ 구체적 조언
├─ 가족 컨텍스트
│  ├─ 엄마 역할
│  ├─ 첫째: 나이, 성향
│  └─ 둘째: 나이, 성향
└─ 응답 형식: 3~5문장
```

## 🛠️ 개발 명령어

```bash
# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 프로덕션 서버 실행
npm start

# 린트 검사
npm run lint
```

## 📝 개발 규칙

프로젝트의 코딩 스타일과 규칙은 [.cursor/rules/project-rules.mdc](./.cursor/rules/project-rules.mdc)를 참고하세요.

### 주요 규칙
- 모든 함수는 화살표 함수로 작성
- 컴포넌트 파일명은 PascalCase
- 한글 주석 및 JSDoc 필수
- TypeScript strict 모드
- 서버 컴포넌트 우선, 필요시 클라이언트 컴포넌트

## 🎯 MVP 범위

### 포함 ✅
- ✅ 로그인/회원가입
- ✅ 가족 정보 저장
- ✅ AI 질문 및 응답
- ✅ 질문 기록 조회

### 제외 ❌
- ❌ 알림/푸시
- ❌ 자녀 추가/삭제 (고정 2명)
- ❌ 소셜 기능
- ❌ 결제

## 🔒 보안

- Row Level Security (RLS)로 데이터 보호
- 사용자는 자신의 데이터만 접근 가능
- Server Actions로 안전한 API 호출
- 환경 변수로 민감 정보 관리

## 📚 문서

- [PRD (제품 요구사항)](./docs/PRD.md)
- [디자인 시스템](./docs/design-system.md)
- [Supabase 설정 스크립트](./docs/supabase-setup.sql)
- [프로젝트 규칙](./.cursor/rules/project-rules.mdc)

## 🎉 성공 기준

- [ ] 실제 상황에서 3번 이상 사용
- [ ] "이건 내가 계속 쓰고 싶다"는 느낌
- [ ] 기능 추가보다 완성된 경험 제공

## 📄 라이센스

Private Project - All Rights Reserved

---

**Made with 💙 by a parent, for parents**
"# parenting-guide" 
