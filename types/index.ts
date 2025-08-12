import { Database } from '@/lib/supabase/types'

export interface IUser {
  id: string
  email: string
  full_name?: string
  avatar_url?: string
  created_at: string
  updated_at: string
}

export interface IComment {
  id: string
  text: string
  author: string
  created_at: string
}

export interface IPost {
  id: string
  title: string
  content: string
  author: string
  created_at: string
  updated_at: string
}

export type Tables<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Row']
export type TablesInsert<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Insert']
export type TablesUpdate<T extends keyof Database['public']['Tables']> = Database['public']['Tables'][T]['Update']