import { TanStackDevtools } from '@tanstack/react-devtools'
import {
  Link,
  Outlet,
  createRootRoute,
  useRouterState,
} from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { Bell, ShieldPlus, Swords, User } from 'lucide-react'
import { useNotificationStore } from '@/stores/notificationStore'

export const Route = createRootRoute({
  component: RootLayout,
})

function RootLayout() {
  const routerState = useRouterState()
  const currentPath = routerState.location.pathname
  const { unreadCount } = useNotificationStore()

  // Check if current route is arena or home
  const isArena = currentPath === '/arena' || currentPath === '/'
  const isMatch = currentPath === '/match'
  const isNotifications = currentPath === '/notifications'

  return (
    <>
      <div className="relative w-full max-w-md h-screen bg-slate-50 text-slate-900 flex flex-col mx-auto overflow-hidden shadow-2xl border-x border-slate-200">
        <main className="grow relative overflow-hidden">
          <Outlet />
        </main>

        {/* Footer Navigation - Gestalt: Similarity (uniform nav items) */}
        <nav className="flex justify-around items-center p-4 bg-white border-t border-slate-200 z-50 shrink-0 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
          <Link
            to="/arena"
            className={`flex flex-col items-center gap-1 transition ${isArena ? 'text-blue-600' : 'text-slate-400'}`}
          >
            <Swords size={22} />
            <span className="text-[9px] font-bold uppercase tracking-tight">
              Đấu trường
            </span>
          </Link>
          <Link
            to="/match"
            className={`flex flex-col items-center gap-1 transition ${isMatch ? 'text-blue-600' : 'text-slate-400'}`}
          >
            <ShieldPlus size={22} />
            <span className="text-[9px] font-bold uppercase tracking-tight">
              Trận đấu
            </span>
          </Link>
          <Link
            to="/notifications"
            className={`relative flex flex-col items-center gap-1 transition ${isNotifications ? 'text-blue-600' : 'text-slate-400'}`}
          >
            <div className="relative">
              <Bell size={22} />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-[8px] font-bold rounded-full flex items-center justify-center">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </div>
            <span className="text-[9px] font-bold uppercase tracking-tight">
              Thông báo
            </span>
          </Link>
          <button className="flex flex-col items-center gap-1 text-slate-400 hover:text-slate-600 transition">
            <User size={22} />
            <span className="text-[9px] font-bold uppercase tracking-tight">
              Hồ sơ
            </span>
          </button>
        </nav>

        <style
          dangerouslySetInnerHTML={{
            __html: `
          @keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }
          @keyframes zoom-in { from { transform: scale(0.95); } to { transform: scale(1); } }
          @keyframes zoom-in-95 { from { transform: scale(0.95); opacity: 0; } to { transform: scale(1); opacity: 1; } }
          @keyframes slide-in-from-right { from { transform: translateX(100%); } to { transform: translateX(0); } }
          @keyframes slide-in-from-top-2 { from { transform: translateY(-8px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
          .animate-in { animation: 0.3s ease-out forwards; }
          .slide-in-from-right { animation-name: slide-in-from-right; }
          .slide-in-from-top-2 { animation-name: slide-in-from-top-2; }
          .zoom-in { animation-name: zoom-in; }
          .zoom-in-95 { animation-name: zoom-in-95; }
          .fade-in { animation-name: fade-in; }
          .no-scrollbar::-webkit-scrollbar { display: none; }
          .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        `,
          }}
        />
      </div>
      <TanStackDevtools
        config={{
          position: 'bottom-right',
        }}
        plugins={[
          {
            name: 'Tanstack Router',
            render: <TanStackRouterDevtoolsPanel />,
          },
        ]}
      />
    </>
  )
}
