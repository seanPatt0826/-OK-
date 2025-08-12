interface HeaderProps {
  title?: string
}

export default function Header({ title = "Dashboard" }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-6">
          <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
          <nav>
            {/* 네비게이션 메뉴가 여기에 들어갑니다 */}
          </nav>
        </div>
      </div>
    </header>
  )
}