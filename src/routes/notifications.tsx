import { createFileRoute, useNavigate } from '@tanstack/react-router'
import {
  ArrowLeft,
  Bell,
  Calendar,
  Check,
  CheckCheck,
  MapPin,
  Swords,
  Trash2,
  X,
} from 'lucide-react'
import { useNotificationStore } from '@/stores/notificationStore'
import { useMatchStore } from '@/stores/matchStore'
import { CHALLENGERS } from '@/lib/data'

export const Route = createFileRoute('/notifications')({
  component: NotificationsScreen,
})

function NotificationsScreen() {
  const navigate = useNavigate()
  const {
    notifications,
    markAsRead,
    markAllAsRead,
    removeNotification,
  } = useNotificationStore()
  const { createMatch, acceptGuidelines } = useMatchStore()

  const handleAcceptRequest = (notificationId: string, data: any) => {
    // Create match from the request
    const scheduledTime = new Date(data.scheduledTime).getTime()
    createMatch(data.opponentId, data.sport, scheduledTime, data.venue)
    acceptGuidelines()
    removeNotification(notificationId)
    navigate({ to: '/match' })
  }

  const handleDeclineRequest = (notificationId: string) => {
    removeNotification(notificationId)
  }

  const formatTime = (timestamp: number) => {
    const now = Date.now()
    const diff = now - timestamp
    const minutes = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)

    if (minutes < 1) return 'Vừa xong'
    if (minutes < 60) return `${minutes} phút trước`
    if (hours < 24) return `${hours} giờ trước`
    return `${days} ngày trước`
  }

  const formatMatchTime = (timestamp: number) => {
    const date = new Date(timestamp)
    return date.toLocaleString('vi-VN', {
      weekday: 'short',
      day: 'numeric',
      month: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div className="h-full flex flex-col bg-slate-50">
      {/* Header */}
      <header className="px-5 py-4 bg-white border-b border-slate-200 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate({ to: '/arena' })}
            className="p-2 -ml-2 rounded-xl hover:bg-slate-100 transition"
          >
            <ArrowLeft size={20} className="text-slate-600" />
          </button>
          <div>
            <h1 className="text-lg font-black italic uppercase tracking-tighter text-slate-900">
              Thông báo
            </h1>
            <p className="text-[10px] text-slate-500 font-mono">
              {notifications.filter((n) => !n.read).length} chưa đọc
            </p>
          </div>
        </div>
        {notifications.length > 0 && (
          <button
            onClick={markAllAsRead}
            className="p-2 rounded-xl hover:bg-slate-100 transition text-slate-500"
          >
            <CheckCheck size={18} />
          </button>
        )}
      </header>

      {/* Notification List */}
      <div className="flex-1 overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full p-8 text-center">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
              <Bell size={28} className="text-slate-400" />
            </div>
            <p className="text-slate-600 font-semibold">Chưa có thông báo</p>
            <p className="text-slate-400 text-sm mt-1">
              Các lời thách đấu sẽ xuất hiện ở đây
            </p>
          </div>
        ) : (
          <div className="p-4 space-y-3">
            {notifications.map((notification) => (
              <div
                key={notification.id}
                onClick={() => markAsRead(notification.id)}
                className={`bg-white border rounded-2xl p-4 shadow-sm transition ${
                  notification.read
                    ? 'border-slate-200'
                    : 'border-blue-200 bg-blue-50/30'
                }`}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    {notification.data && (
                      <img
                        src={notification.data.opponentPhoto}
                        alt={notification.data.opponentName}
                        className="w-10 h-10 rounded-full border-2 border-blue-400"
                      />
                    )}
                    <div>
                      <p className="font-bold text-slate-900 text-sm">
                        {notification.title}
                      </p>
                      <p className="text-[10px] text-slate-500">
                        {formatTime(notification.timestamp)}
                      </p>
                    </div>
                  </div>
                  {!notification.read && (
                    <span className="w-2 h-2 bg-blue-500 rounded-full" />
                  )}
                </div>

                {/* Content */}
                <p className="text-sm text-slate-600 mb-3">
                  {notification.message}
                </p>

                {/* Match Request Details */}
                {notification.type === 'match_request' && notification.data && (
                  <>
                    <div className="bg-slate-50 rounded-xl p-3 space-y-2 mb-3">
                      <div className="flex items-center gap-2 text-sm">
                        <Swords size={14} className="text-slate-400" />
                        <span className="text-slate-600">
                          {notification.data.sport === 'Badminton'
                            ? 'Cầu lông'
                            : notification.data.sport}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin size={14} className="text-slate-400" />
                        <span className="text-slate-600">
                          {notification.data.venue}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <Calendar size={14} className="text-slate-400" />
                        <span className="text-slate-600">
                          {formatMatchTime(notification.data.scheduledTime)}
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          handleDeclineRequest(notification.id)
                        }}
                        className="flex-1 h-10 rounded-xl bg-slate-100 border border-slate-200 text-slate-600 font-semibold text-sm flex items-center justify-center gap-1.5 hover:bg-slate-200 transition"
                      >
                        <X size={14} />
                        Từ chối
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          handleAcceptRequest(notification.id, notification.data)
                        }}
                        className="flex-1 h-10 rounded-xl bg-blue-600 text-white font-bold text-sm flex items-center justify-center gap-1.5 hover:bg-blue-700 transition shadow-sm"
                      >
                        <Check size={14} />
                        Chấp nhận
                      </button>
                    </div>
                  </>
                )}

                {/* Other notification types */}
                {notification.type !== 'match_request' && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      removeNotification(notification.id)
                    }}
                    className="text-xs text-slate-400 hover:text-slate-600 flex items-center gap-1"
                  >
                    <Trash2 size={12} />
                    Xóa
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
