import { useState, useMemo, useRef, useEffect } from 'react'
import { Calendar, Clock, MapPin, MessageSquare, Search, Send, X } from 'lucide-react'
import { Modal } from '@/components/ui/Modal'
import type { Player } from '@/lib/data'

// Mock venue suggestions (simulating Google Maps API)
const MOCK_SUGGESTIONS = [
  { id: 's1', name: 'Sân Cầu Lông Phú Nhuận', address: '123 Phan Xích Long, Phú Nhuận, TP.HCM' },
  { id: 's2', name: 'Sân Tennis Tân Bình', address: '456 Hoàng Văn Thụ, Tân Bình, TP.HCM' },
  { id: 's3', name: 'CLB Thể Thao Quận 1', address: '789 Nguyễn Huệ, Quận 1, TP.HCM' },
  { id: 's4', name: 'Nhà Thi Đấu Phú Thọ', address: '1 Lữ Gia, Quận 11, TP.HCM' },
  { id: 's5', name: 'Sân Vận Động Thống Nhất', address: '138 Đào Duy Từ, Quận 10, TP.HCM' },
  { id: 's6', name: 'Công viên Gia Định', address: 'Hoàng Minh Giám, Gò Vấp, TP.HCM' },
  { id: 's7', name: 'Sân Bóng Đá Mini Gò Vấp', address: '321 Quang Trung, Gò Vấp, TP.HCM' },
  { id: 's8', name: 'Nhà Thi Đấu Quận 7', address: '159 Nguyễn Thị Thập, Quận 7, TP.HCM' },
]

interface MatchRequestModalProps {
  open: boolean
  onClose: () => void
  onSubmit: (data: { venue: string; date: string; time: string; message: string }) => void
  opponent: Player | null
}

export function MatchRequestModal({
  open,
  onClose,
  onSubmit,
  opponent,
}: MatchRequestModalProps) {
  const [venueInput, setVenueInput] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [selectedDate, setSelectedDate] = useState('')
  const [selectedTime, setSelectedTime] = useState('')
  const [message, setMessage] = useState('')
  const venueInputRef = useRef<HTMLInputElement>(null)
  const suggestionsRef = useRef<HTMLDivElement>(null)

  // Filter suggestions based on input
  const filteredSuggestions = useMemo(() => {
    if (!venueInput.trim()) return MOCK_SUGGESTIONS.slice(0, 5)
    const query = venueInput.toLowerCase()
    return MOCK_SUGGESTIONS.filter(
      (s) =>
        s.name.toLowerCase().includes(query) ||
        s.address.toLowerCase().includes(query)
    ).slice(0, 5)
  }, [venueInput])

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        suggestionsRef.current &&
        !suggestionsRef.current.contains(e.target as Node) &&
        venueInputRef.current &&
        !venueInputRef.current.contains(e.target as Node)
      ) {
        setShowSuggestions(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Get minimum date (tomorrow)
  const minDate = useMemo(() => {
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    return tomorrow.toISOString().split('T')[0]
  }, [])

  // Get maximum date (30 days from now)
  const maxDate = useMemo(() => {
    const max = new Date()
    max.setDate(max.getDate() + 30)
    return max.toISOString().split('T')[0]
  }, [])

  const handleSelectSuggestion = (suggestion: (typeof MOCK_SUGGESTIONS)[0]) => {
    setVenueInput(suggestion.name)
    setShowSuggestions(false)
  }

  const handleSubmit = () => {
    if (venueInput && selectedDate && selectedTime) {
      onSubmit({
        venue: venueInput,
        date: selectedDate,
        time: selectedTime,
        message,
      })
      // Reset form
      setVenueInput('')
      setSelectedDate('')
      setSelectedTime('')
      setMessage('')
    }
  }

  const handleClose = () => {
    setVenueInput('')
    setSelectedDate('')
    setSelectedTime('')
    setMessage('')
    setShowSuggestions(false)
    onClose()
  }

  const isValid = venueInput.trim() && selectedDate && selectedTime

  if (!opponent) return null

  return (
    <Modal open={open} onClose={handleClose} title="Gửi thách đấu">
      {/* Opponent Info - Gestalt: Proximity */}
      <div className="flex items-center gap-3 mb-5 pb-4 border-b border-slate-100">
        <img
          src={opponent.photo}
          alt={opponent.name}
          className="w-12 h-12 rounded-full border-2 border-rose-400"
        />
        <div>
          <p className="font-bold text-slate-900">{opponent.name}</p>
          <p className="text-xs text-slate-500">
            {opponent.sport === 'Badminton' ? 'Cầu lông' : opponent.sport} •{' '}
            {opponent.elo} ELO
          </p>
        </div>
      </div>

      {/* Venue Input with Suggestions */}
      <div className="mb-4 relative">
        <label className="flex items-center gap-1.5 text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-2">
          <MapPin size={12} /> Địa điểm thi đấu
        </label>
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            ref={venueInputRef}
            type="text"
            value={venueInput}
            onChange={(e) => {
              setVenueInput(e.target.value)
              setShowSuggestions(true)
            }}
            onFocus={() => setShowSuggestions(true)}
            placeholder="Nhập tên sân hoặc địa chỉ..."
            className="w-full h-11 bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-10 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition"
          />
          {venueInput && (
            <button
              onClick={() => {
                setVenueInput('')
                venueInputRef.current?.focus()
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Suggestions Dropdown */}
        {showSuggestions && filteredSuggestions.length > 0 && (
          <div
            ref={suggestionsRef}
            className="absolute z-10 w-full mt-1 bg-white border border-slate-200 rounded-xl shadow-lg overflow-hidden"
          >
            {filteredSuggestions.map((suggestion) => (
              <button
                key={suggestion.id}
                onClick={() => handleSelectSuggestion(suggestion)}
                className="w-full text-left px-4 py-3 hover:bg-slate-50 border-b border-slate-100 last:border-0 transition"
              >
                <p className="text-sm font-medium text-slate-900">
                  {suggestion.name}
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">
                  {suggestion.address}
                </p>
              </button>
            ))}
            <div className="px-4 py-2 bg-slate-50 border-t border-slate-100">
              <p className="text-[10px] text-slate-400 flex items-center gap-1">
                <Search size={10} />
                Gợi ý từ Google Maps
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Date Input */}
      <div className="mb-4">
        <label className="flex items-center gap-1.5 text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-2">
          <Calendar size={12} /> Ngày thi đấu
        </label>
        <input
          type="date"
          value={selectedDate}
          onChange={(e) => setSelectedDate(e.target.value)}
          min={minDate}
          max={maxDate}
          className="w-full h-11 bg-slate-50 border border-slate-200 rounded-xl px-4 text-sm text-slate-900 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition appearance-none"
        />
        {selectedDate && (
          <p className="text-[11px] text-slate-500 mt-1.5 ml-1">
            {new Date(selectedDate).toLocaleDateString('vi-VN', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </p>
        )}
      </div>

      {/* Time Input */}
      <div className="mb-4">
        <label className="flex items-center gap-1.5 text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-2">
          <Clock size={12} /> Giờ bắt đầu
        </label>
        <input
          type="time"
          value={selectedTime}
          onChange={(e) => setSelectedTime(e.target.value)}
          className="w-full h-11 bg-slate-50 border border-slate-200 rounded-xl px-4 text-sm text-slate-900 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition appearance-none"
        />
        {selectedTime && (
          <p className="text-[11px] text-slate-500 mt-1.5 ml-1">
            Bắt đầu lúc {selectedTime}
          </p>
        )}
      </div>

      {/* Message - Gestalt: Closure */}
      <div className="mb-5">
        <label className="flex items-center gap-1.5 text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-2">
          <MessageSquare size={12} /> Lời nhắn (tùy chọn)
        </label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Gửi lời nhắn cho đối thủ..."
          className="w-full h-16 bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm text-slate-900 placeholder-slate-400 resize-none focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition"
        />
      </div>

      {/* Actions - Gestalt: Similarity */}
      <div className="flex gap-3">
        <button
          onClick={handleClose}
          className="flex-1 h-12 rounded-xl bg-slate-100 border border-slate-200 text-slate-600 font-bold tracking-wider active:scale-95 transition text-sm hover:bg-slate-200"
        >
          HỦY
        </button>
        <button
          onClick={handleSubmit}
          disabled={!isValid}
          className={`flex-1 h-12 rounded-xl font-black italic tracking-wider active:scale-95 transition text-sm flex items-center justify-center gap-2 ${
            isValid
              ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 hover:bg-blue-700'
              : 'bg-slate-100 text-slate-400 cursor-not-allowed'
          }`}
        >
          <Send size={16} />
          GỬI
        </button>
      </div>
    </Modal>
  )
}
