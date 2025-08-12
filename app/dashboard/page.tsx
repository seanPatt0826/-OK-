import { DashboardStats, RecentActivity } from './components'
import Header from '@/lib/components/layout/Header'
import Footer from '@/lib/components/layout/Footer'

export default async function DashboardPage() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header title="대시보드" />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">대시보드</h1>
          <p className="text-gray-600">프로젝트 현황을 한눈에 확인하세요</p>
        </div>

        <div className="space-y-8">
          <DashboardStats />
          <RecentActivity />
        </div>
      </main>
      
      <Footer />
    </div>
  )
}