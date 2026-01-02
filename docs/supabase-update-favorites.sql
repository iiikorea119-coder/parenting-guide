-- =====================================================
-- Supabase 즐겨찾기/고정 기능 추가 스크립트
-- =====================================================

-- 1. questions 테이블에 새 컬럼 추가
ALTER TABLE questions 
ADD COLUMN IF NOT EXISTS is_favorite BOOLEAN DEFAULT FALSE,
ADD COLUMN IF NOT EXISTS is_pinned BOOLEAN DEFAULT FALSE,
ADD COLUMN IF NOT EXISTS pinned_at TIMESTAMP WITH TIME ZONE,
ADD COLUMN IF NOT EXISTS favorited_at TIMESTAMP WITH TIME ZONE;

-- 2. 인덱스 추가 (성능 최적화)
CREATE INDEX IF NOT EXISTS idx_questions_is_favorite ON questions(user_id, is_favorite) WHERE is_favorite = TRUE;
CREATE INDEX IF NOT EXISTS idx_questions_is_pinned ON questions(user_id, is_pinned) WHERE is_pinned = TRUE;
CREATE INDEX IF NOT EXISTS idx_questions_category ON questions(user_id, category);

-- 3. 기존 질문들의 기본값 설정
UPDATE questions 
SET is_favorite = FALSE, is_pinned = FALSE 
WHERE is_favorite IS NULL OR is_pinned IS NULL;

-- =====================================================
-- 완료!
-- =====================================================
-- 
-- 이 스크립트를 Supabase SQL Editor에서 실행하세요.
-- 
-- 새로운 기능:
-- - is_favorite: 즐겨찾기 여부
-- - is_pinned: 상단 고정 여부
-- - pinned_at: 고정된 시간
-- - favorited_at: 즐겨찾기한 시간
-- =====================================================

