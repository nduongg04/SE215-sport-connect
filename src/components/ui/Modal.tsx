import { X } from 'lucide-react'
import { useEffect } from 'react'

interface ModalProps {
  open: boolean
  onClose?: () => void
  title?: string
  children: React.ReactNode
  showCloseButton?: boolean
}

export function Modal({
  open,
  onClose,
  title,
  children,
  showCloseButton = true,
}: ModalProps) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  if (!open) return null

  return (
    // Gestalt: Figure-Ground - Modal overlay creates clear separation
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200"
        onClick={onClose}
      />
      {/* Gestalt: Closure - Modal content in contained card */}
      <div className="relative bg-white border border-slate-200 rounded-2xl w-full max-w-sm max-h-[85vh] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
        {(title || showCloseButton) && (
          <div className="flex items-center justify-between px-5 pt-5 pb-3">
            {title && (
              // Typography: heading-hero style
              <h3 className="text-xl font-black italic uppercase tracking-tighter text-slate-900">
                {title}
              </h3>
            )}
            {showCloseButton && onClose && (
              <button
                onClick={onClose}
                className="p-2 rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-700 transition ml-auto"
              >
                <X size={18} />
              </button>
            )}
          </div>
        )}
        <div className="px-5 pb-5 overflow-y-auto max-h-[calc(85vh-80px)]">
          {children}
        </div>
      </div>
    </div>
  )
}
