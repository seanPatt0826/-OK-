import Header from '@/lib/components/layout/Header'
import Footer from '@/lib/components/layout/Footer'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header title="대시보드" />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Next.js Dashboard
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            TypeScript, Tailwind CSS, Supabase를 사용한 대시보드 프로젝트입니다.
          </p>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-3">🚀 Next.js 15</h2>
              <p className="text-gray-600">최신 App Router와 서버 컴포넌트 지원</p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-3">🔒 Supabase</h2>
              <p className="text-gray-600">실시간 데이터베이스와 인증 시스템</p>
            </div>
            
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-semibold mb-3">🎨 Tailwind CSS</h2>
              <p className="text-gray-600">유틸리티 우선 CSS 프레임워크</p>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  )
}
