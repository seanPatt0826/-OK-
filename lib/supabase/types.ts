export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      // 여기에 데이터베이스 테이블 타입을 추가하세요
      // 예시:
      // users: {
      //   Row: {
      //     id: string
      //     email: string
      //     full_name: string | null
      //     avatar_url: string | null
      //     created_at: string
      //     updated_at: string
      //   }
      //   Insert: {
      //     id?: string
      //     email: string
      //     full_name?: string | null
      //     avatar_url?: string | null
      //     created_at?: string
      //     updated_at?: string
      //   }
      //   Update: {
      //     id?: string
      //     email?: string
      //     full_name?: string | null
      //     avatar_url?: string | null
      //     created_at?: string
      //     updated_at?: string
      //   }
      // }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}