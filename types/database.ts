/**
 * Supabase 데이터베이스 타입 정의
 * 실제 Supabase 프로젝트 생성 후 supabase gen types typescript 명령으로 자동 생성 가능
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      family_profile: {
        Row: {
          id: string;
          user_id: string;
          parent_role: string;
          children_info: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          parent_role: string;
          children_info: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          parent_role?: string;
          children_info?: Json;
          created_at?: string;
          updated_at?: string;
        };
      };
      questions: {
        Row: {
          id: string;
          user_id: string;
          situation_text: string;
          ai_response: string;
          category: string | null;
          is_favorite: boolean;
          is_pinned: boolean;
          pinned_at: string | null;
          favorited_at: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          situation_text: string;
          ai_response: string;
          category?: string | null;
          is_favorite?: boolean;
          is_pinned?: boolean;
          pinned_at?: string | null;
          favorited_at?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          situation_text?: string;
          ai_response?: string;
          category?: string | null;
          is_favorite?: boolean;
          is_pinned?: boolean;
          pinned_at?: string | null;
          favorited_at?: string | null;
          created_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
}

/**
 * 자녀 정보 타입
 */
export interface ChildInfo {
  age: number;
  note: string;
}

/**
 * 가족 프로필 타입
 */
export type FamilyProfile = Database['public']['Tables']['family_profile']['Row'];

/**
 * 질문 타입
 */
export type Question = Database['public']['Tables']['questions']['Row'];


