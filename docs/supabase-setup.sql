-- =====================================================
-- Supabase 데이터베이스 설정 스크립트
-- 우리 집 맞춤형 AI 육아·생활 도우미
-- =====================================================

-- 1. family_profile 테이블 생성
-- 사용자의 가족 정보를 저장합니다
CREATE TABLE IF NOT EXISTS family_profile (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  parent_role TEXT NOT NULL,
  children_info JSONB NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  UNIQUE(user_id)
);

-- 2. questions 테이블 생성
-- 사용자의 질문과 AI 응답을 저장합니다
CREATE TABLE IF NOT EXISTS questions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users NOT NULL,
  situation_text TEXT NOT NULL,
  ai_response TEXT NOT NULL,
  category TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 3. Row Level Security (RLS) 활성화
ALTER TABLE family_profile ENABLE ROW LEVEL SECURITY;
ALTER TABLE questions ENABLE ROW LEVEL SECURITY;

-- 4. family_profile RLS 정책
-- 사용자는 자신의 가족 정보만 조회할 수 있습니다
CREATE POLICY "Users can view own family profile"
  ON family_profile FOR SELECT
  USING (auth.uid() = user_id);

-- 사용자는 자신의 가족 정보만 생성할 수 있습니다
CREATE POLICY "Users can insert own family profile"
  ON family_profile FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- 사용자는 자신의 가족 정보만 수정할 수 있습니다
CREATE POLICY "Users can update own family profile"
  ON family_profile FOR UPDATE
  USING (auth.uid() = user_id);

-- 5. questions RLS 정책
-- 사용자는 자신의 질문만 조회할 수 있습니다
CREATE POLICY "Users can view own questions"
  ON questions FOR SELECT
  USING (auth.uid() = user_id);

-- 사용자는 자신의 질문만 생성할 수 있습니다
CREATE POLICY "Users can insert own questions"
  ON questions FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- 6. 인덱스 생성 (성능 최적화)
CREATE INDEX IF NOT EXISTS idx_family_profile_user_id ON family_profile(user_id);
CREATE INDEX IF NOT EXISTS idx_questions_user_id ON questions(user_id);
CREATE INDEX IF NOT EXISTS idx_questions_created_at ON questions(created_at DESC);

-- =====================================================
-- 설정 완료!
-- =====================================================
-- 
-- 다음 단계:
-- 1. Supabase 대시보드에서 SQL Editor를 엽니다
-- 2. 이 스크립트를 복사하여 붙여넣습니다
-- 3. "Run" 버튼을 클릭하여 실행합니다
-- 4. .env.local 파일에 환경 변수를 설정합니다:
--    - NEXT_PUBLIC_SUPABASE_URL
--    - NEXT_PUBLIC_SUPABASE_ANON_KEY
--    - SUPABASE_SERVICE_ROLE_KEY (선택사항)
--    - GEMINI_API_KEY
-- =====================================================


