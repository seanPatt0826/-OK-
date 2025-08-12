export default function DashboardStats() {
  const stats = [
    {
      name: '총 사용자',
      value: '2,651',
      change: '+4.75%',
      changeType: 'increase',
    },
    {
      name: '활성 사용자',
      value: '1,842',
      change: '+54.02%',
      changeType: 'increase',
    },
    {
      name: '월간 수익',
      value: '₩1,543,210',
      change: '+12.09%',
      changeType: 'increase',
    },
    {
      name: '오늘 방문자',
      value: '423',
      change: '-2.30%',
      changeType: 'decrease',
    },
  ]

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.name}
          className="bg-white rounded-lg shadow p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">{stat.name}</p>
              <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
            </div>
            <div className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium ${
              stat.changeType === 'increase'
                ? 'bg-green-100 text-green-800'
                : 'bg-red-100 text-red-800'
            }`}>
              {stat.change}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}