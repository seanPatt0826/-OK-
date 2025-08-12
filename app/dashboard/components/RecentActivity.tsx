export default function RecentActivity() {
  const activities = [
    {
      id: 1,
      user: '김지훈',
      action: '새 프로젝트를 생성했습니다',
      time: '2분 전',
      avatar: '👨‍💻',
    },
    {
      id: 2,
      user: '이서연',
      action: '문서를 업데이트했습니다',
      time: '15분 전',
      avatar: '👩‍💼',
    },
    {
      id: 3,
      user: '박민수',
      action: '새로운 댓글을 작성했습니다',
      time: '1시간 전',
      avatar: '👨‍🎨',
    },
    {
      id: 4,
      user: '최유진',
      action: '파일을 업로드했습니다',
      time: '2시간 전',
      avatar: '👩‍🔬',
    },
  ]

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900">최근 활동</h2>
      </div>
      <div className="divide-y divide-gray-200">
        {activities.map((activity) => (
          <div key={activity.id} className="px-6 py-4 flex items-center space-x-3">
            <div className="text-2xl">{activity.avatar}</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2">
                <p className="text-sm font-medium text-gray-900">{activity.user}</p>
                <p className="text-sm text-gray-500">{activity.action}</p>
              </div>
            </div>
            <div className="text-sm text-gray-500">{activity.time}</div>
          </div>
        ))}
      </div>
    </div>
  )
}