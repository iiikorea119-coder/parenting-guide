# 🎨 디자인 시스템 - 우리 집 맞춤형 AI 육아·생활 도우미

## 1. 브랜드 아이덴티티

### 디자인 철학
- **따뜻함 (Warmth)**: 가정의 온기와 포근함을 전달
- **신뢰감 (Trust)**: AI 조언에 대한 믿음과 안정감
- **편안함 (Comfort)**: 장시간 사용해도 피로하지 않은 디자인
- **공감 (Empathy)**: 사용자의 감정을 이해하는 인터페이스

### 타겟 사용자
- 40대 가정주부
- 초등학생 자녀를 둔 부모
- AI 입문자/비개발자

---

## 2. 컬러 시스템

### 2.1 Primary Colors (메인 컬러)

#### Warm Beige (따뜻한 베이지)
가정의 따뜻함과 편안함을 표현하는 메인 컬러

```css
primary-50:  #FFF9F0  /* 배경, 카드 배경 */
primary-100: #FFF4E6  /* 밝은 배경 */
primary-200: #FFE7CC  /* 호버 상태 */
primary-300: #FFD9B3  /* 보조 요소 */
primary-400: #FFCC99  /* 강조 */
primary-500: #FFB366  /* 메인 컬러 */
primary-600: #E69944  /* 다크 모드 */
primary-700: #CC8033  /* 액티브 상태 */
```

**사용 예시**
- 배경색: `primary-50`, `primary-100`
- 버튼 배경: `primary-500`
- 호버 효과: `primary-600`

### 2.2 Accent Colors (포인트 컬러)

#### Soft Blue (소프트 블루)
신뢰감과 차분함을 주는 포인트 컬러

```css
accent-50:  #EFF6FF  /* 밝은 배경 */
accent-100: #DBEAFE  /* 알림, 배지 */
accent-200: #BFDBFE  /* 보조 */
accent-300: #93C5FD  /* 링크, 아이콘 */
accent-400: #60A5FA  /* 포인트 컬러 */
accent-500: #3B82F6  /* 버튼, CTA */
accent-600: #2563EB  /* 호버 */
accent-700: #1D4ED8  /* 액티브 */
```

**사용 예시**
- CTA 버튼: `accent-500`
- 링크: `accent-600`
- 배지: `accent-100` (배경) + `accent-700` (텍스트)

### 2.3 Neutral Colors (중립 컬러)

#### Warm Gray (웜 그레이)
텍스트와 UI 요소에 사용

```css
neutral-50:  #FAFAF9  /* 밝은 배경 */
neutral-100: #F5F5F4  /* 카드 배경 */
neutral-200: #E7E5E4  /* 구분선 */
neutral-300: #D6D3D1  /* 비활성 요소 */
neutral-400: #A8A29E  /* 보조 텍스트 */
neutral-500: #78716C  /* 일반 텍스트 */
neutral-600: #57534E  /* 강조 텍스트 */
neutral-700: #44403C  /* 제목 */
neutral-800: #292524  /* 다크 텍스트 */
neutral-900: #1C1917  /* 최고 대비 */
```

**사용 예시**
- 본문 텍스트: `neutral-700`
- 보조 텍스트: `neutral-500`
- 구분선: `neutral-200`

### 2.4 Semantic Colors (의미 컬러)

#### Success (성공)
```css
success-100: #DCFCE7
success-500: #22C55E
success-700: #15803D
```

#### Warning (경고)
```css
warning-100: #FEF3C7
warning-500: #EAB308
warning-700: #A16207
```

#### Error (오류)
```css
error-100: #FEE2E2
error-500: #EF4444
error-700: #B91C1C
```

#### Info (정보)
```css
info-100: #DBEAFE
info-500: #3B82F6
info-700: #1D4ED8
```

---

## 3. Typography (타이포그래피)

### 3.1 폰트 패밀리

```css
font-sans: 'Pretendard', 'Apple SD Gothic Neo', sans-serif
font-mono: 'JetBrains Mono', monospace
```

### 3.2 폰트 크기

```css
text-xs:   0.75rem   (12px)  /* 작은 라벨 */
text-sm:   0.875rem  (14px)  /* 보조 텍스트 */
text-base: 1rem      (16px)  /* 본문 */
text-lg:   1.125rem  (18px)  /* 강조 텍스트 */
text-xl:   1.25rem   (20px)  /* 소제목 */
text-2xl:  1.5rem    (24px)  /* 제목 */
text-3xl:  1.875rem  (30px)  /* 큰 제목 */
text-4xl:  2.25rem   (36px)  /* 페이지 제목 */
```

### 3.3 폰트 무게

```css
font-light:    300  /* 가벼운 텍스트 */
font-normal:   400  /* 본문 */
font-medium:   500  /* 강조 */
font-semibold: 600  /* 제목 */
font-bold:     700  /* 강한 강조 */
```

### 3.4 줄 높이

```css
leading-tight:  1.25   /* 제목 */
leading-snug:   1.375  /* 짧은 텍스트 */
leading-normal: 1.5    /* 본문 (기본) */
leading-relaxed: 1.625 /* 편안한 읽기 */
leading-loose:  2      /* 여유 있는 텍스트 */
```

---

## 4. Spacing (간격)

### 4.1 기본 스케일

```css
0:   0px
0.5: 2px
1:   4px
2:   8px
3:   12px
4:   16px   /* 기본 패딩 */
5:   20px
6:   24px   /* 카드 패딩 */
8:   32px   /* 섹션 간격 */
10:  40px
12:  48px   /* 큰 섹션 간격 */
16:  64px
20:  80px
24:  96px
```

### 4.2 사용 가이드

**컴포넌트 내부 패딩**
- 작은 버튼: `px-3 py-2`
- 기본 버튼: `px-4 py-2`
- 큰 버튼: `px-6 py-3`
- 카드: `p-6`
- 입력 필드: `px-4 py-2`

**컴포넌트 간 간격**
- 관련 요소: `gap-2` (8px)
- 일반 요소: `gap-4` (16px)
- 섹션 구분: `gap-8` (32px)
- 페이지 섹션: `gap-12` (48px)

---

## 5. Border Radius (모서리 둥글기)

```css
rounded-none: 0px
rounded-sm:   2px   /* 작은 요소 */
rounded:      4px   /* 기본 */
rounded-md:   6px   /* 입력 필드 */
rounded-lg:   8px   /* 카드, 버튼 */
rounded-xl:   12px  /* 큰 카드 */
rounded-2xl:  16px  /* 강조 요소 */
rounded-full: 9999px /* 원형 */
```

**사용 예시**
- 버튼: `rounded-lg`
- 입력 필드: `rounded-md`
- 카드: `rounded-xl`
- 아바타: `rounded-full`

---

## 6. Shadow (그림자)

```css
shadow-sm:   0 1px 2px rgba(0, 0, 0, 0.05)           /* 미세한 입체감 */
shadow:      0 1px 3px rgba(0, 0, 0, 0.1)            /* 기본 */
shadow-md:   0 4px 6px rgba(0, 0, 0, 0.1)            /* 카드 */
shadow-lg:   0 10px 15px rgba(0, 0, 0, 0.1)          /* 부각 */
shadow-xl:   0 20px 25px rgba(0, 0, 0, 0.1)          /* 모달 */
shadow-2xl:  0 25px 50px rgba(0, 0, 0, 0.25)         /* 최대 부각 */
```

**사용 예시**
- 카드: `shadow-md hover:shadow-lg`
- 버튼: `shadow-sm hover:shadow`
- 모달: `shadow-xl`
- 드롭다운: `shadow-lg`

---

## 7. 컴포넌트 스타일 가이드

### 7.1 Button (버튼)

#### Primary Button
```tsx
<button className="
  px-6 py-3
  bg-primary-500 hover:bg-primary-600
  text-white font-medium
  rounded-lg shadow-sm hover:shadow
  transition-all duration-200
">
  AI에게 물어보기
</button>
```

#### Secondary Button
```tsx
<button className="
  px-6 py-3
  bg-accent-500 hover:bg-accent-600
  text-white font-medium
  rounded-lg shadow-sm hover:shadow
  transition-all duration-200
">
  저장하기
</button>
```

#### Outline Button
```tsx
<button className="
  px-4 py-2
  border border-neutral-300 hover:border-neutral-400
  text-neutral-700 font-medium
  rounded-lg hover:bg-neutral-50
  transition-all duration-200
">
  취소
</button>
```

### 7.2 Card (카드)

```tsx
<div className="
  p-6
  bg-white
  border border-neutral-200
  rounded-xl shadow-md
  hover:shadow-lg
  transition-shadow duration-200
">
  {/* 카드 내용 */}
</div>
```

### 7.3 Input (입력 필드)

```tsx
<input className="
  w-full px-4 py-2
  bg-white
  border border-neutral-300
  focus:border-accent-500 focus:ring-2 focus:ring-accent-200
  rounded-md
  text-neutral-900 placeholder:text-neutral-400
  transition-colors duration-200
" />
```

### 7.4 Textarea

```tsx
<textarea className="
  w-full px-4 py-3
  bg-white
  border border-neutral-300
  focus:border-accent-500 focus:ring-2 focus:ring-accent-200
  rounded-lg
  text-neutral-900 placeholder:text-neutral-400
  resize-none
  transition-colors duration-200
" />
```

### 7.5 Badge (배지)

```tsx
<span className="
  inline-flex items-center
  px-3 py-1
  bg-accent-100 text-accent-700
  text-sm font-medium
  rounded-full
">
  육아
</span>
```

---

## 8. 레이아웃 패턴

### 8.1 페이지 레이아웃

```tsx
<div className="min-h-screen bg-primary-50">
  {/* Header */}
  <header className="bg-white border-b border-neutral-200 shadow-sm">
    {/* 헤더 내용 */}
  </header>
  
  {/* Main Content */}
  <main className="max-w-4xl mx-auto px-4 py-8">
    {/* 페이지 내용 */}
  </main>
  
  {/* Footer (선택) */}
  <footer className="bg-white border-t border-neutral-200 py-6">
    {/* 푸터 내용 */}
  </footer>
</div>
```

### 8.2 컨테이너 너비

```css
max-w-sm:   24rem   (384px)  /* 좁은 폼 */
max-w-md:   28rem   (448px)  /* 모달 */
max-w-lg:   32rem   (512px)  /* 폼 */
max-w-xl:   36rem   (576px)  /* 중간 콘텐츠 */
max-w-2xl:  42rem   (672px)  /* 읽기 콘텐츠 */
max-w-4xl:  56rem   (896px)  /* 메인 콘텐츠 (기본) */
max-w-6xl:  72rem   (1152px) /* 넓은 레이아웃 */
```

---

## 9. 반응형 디자인

### 9.1 Breakpoints

```css
sm:  640px   /* 모바일 가로 */
md:  768px   /* 태블릿 */
lg:  1024px  /* 작은 데스크톱 */
xl:  1280px  /* 데스크톱 */
2xl: 1536px  /* 큰 데스크톱 */
```

### 9.2 모바일 우선 접근

```tsx
<div className="
  px-4 sm:px-6 lg:px-8
  py-4 sm:py-6 lg:py-8
  text-sm sm:text-base lg:text-lg
">
  {/* 반응형 콘텐츠 */}
</div>
```

---

## 10. Animation & Transition (애니메이션)

### 10.1 기본 전환 효과

```css
transition-colors:   color, background-color, border-color
transition-opacity:  opacity
transition-shadow:   box-shadow
transition-transform: transform
transition-all:      모든 속성
```

### 10.2 Duration (지속 시간)

```css
duration-75:   75ms   /* 빠른 피드백 */
duration-100:  100ms  /* 기본 피드백 */
duration-150:  150ms  /* 기본 호버 */
duration-200:  200ms  /* 표준 전환 */
duration-300:  300ms  /* 부드러운 전환 */
duration-500:  500ms  /* 느린 전환 */
```

### 10.3 사용 예시

```tsx
<button className="
  hover:bg-primary-600
  active:scale-95
  transition-all duration-200
  ease-in-out
">
  버튼
</button>
```

---

## 11. 접근성 (Accessibility)

### 11.1 색상 대비

- 텍스트와 배경 대비비: 최소 4.5:1 (WCAG AA)
- 큰 텍스트 (18px+): 최소 3:1
- UI 컴포넌트: 최소 3:1

### 11.2 Focus States

```tsx
<button className="
  focus:outline-none
  focus:ring-2 focus:ring-accent-500 focus:ring-offset-2
">
  포커스 가능 버튼
</button>
```

### 11.3 시맨틱 컬러 사용

- 빨강: 오류, 삭제
- 초록: 성공, 완료
- 노랑: 경고, 주의
- 파랑: 정보, 중립적 액션

---

## 12. 다크 모드 (향후 고려사항)

현재 MVP에서는 라이트 모드만 지원하지만, 향후 다크 모드 추가 시 참고:

```tsx
<div className="
  bg-white dark:bg-neutral-900
  text-neutral-900 dark:text-neutral-100
  border-neutral-200 dark:border-neutral-700
">
  다크 모드 지원 콘텐츠
</div>
```

---

## 13. 디자인 체크리스트

### 컴포넌트 제작 시 확인사항

- [ ] 브랜드 컬러 사용 (primary, accent)
- [ ] 적절한 간격 적용 (padding, margin)
- [ ] 모서리 둥글기 일관성 (rounded-lg, rounded-xl)
- [ ] 호버/포커스 상태 구현
- [ ] 반응형 디자인 적용 (모바일 우선)
- [ ] 접근성 확인 (색상 대비, 키보드 네비게이션)
- [ ] 로딩/오류/빈 상태 UI 제공
- [ ] 애니메이션 부드러움 (transition)

---

## 14. Tailwind Config 설정

프로젝트에 적용할 `tailwind.config.ts` 설정:

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#FFF9F0',
          100: '#FFF4E6',
          200: '#FFE7CC',
          300: '#FFD9B3',
          400: '#FFCC99',
          500: '#FFB366',
          600: '#E69944',
          700: '#CC8033',
        },
        accent: {
          50: '#EFF6FF',
          100: '#DBEAFE',
          200: '#BFDBFE',
          300: '#93C5FD',
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
        },
      },
      fontFamily: {
        sans: ['Pretendard', 'Apple SD Gothic Neo', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
```

---

**이 디자인 시스템은 프로젝트의 일관된 UI/UX를 위한 가이드라인입니다.**
**새로운 컴포넌트 제작 시 반드시 이 문서를 참고해 주세요.**

