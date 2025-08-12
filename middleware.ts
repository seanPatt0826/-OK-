import { type NextRequest } from 'next/server'
import { NextResponse } from 'next/server'
// import { updateSession } from '@/lib/supabase/middleware'

export async function middleware(request: NextRequest) {
  // 개발 환경에서는 인증 검사를 비활성화
  // 실제 Supabase 설정이 완료되면 아래 줄의 주석을 해제하세요
  // return await updateSession(request)
  
  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * 다음으로 시작하는 요청 경로를 제외한 모든 요청 경로와 매치:
     * - _next/static (정적 파일)
     * - _next/image (이미지 최적화 파일)
     * - favicon.ico (파비콘 파일)
     * 더 많은 경로를 포함하려면 이 패턴을 자유롭게 수정하세요.
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}