import type { IncidentType } from './data'

export interface Guideline {
  id: string
  icon: string
  title: string
  description: string
}

export const MATCH_GUIDELINES: Guideline[] = [
  {
    id: 'safety',
    icon: 'ShieldCheck',
    title: 'An toàn là trên hết',
    description:
      'Luôn thi đấu tại địa điểm công cộng. Chia sẻ vị trí với người thân nếu cần.',
  },
  {
    id: 'punctuality',
    icon: 'Clock',
    title: 'Đúng giờ',
    description:
      'Có mặt trước giờ thi đấu 10-15 phút. Thông báo ngay nếu có trường hợp khẩn cấp.',
  },
  {
    id: 'respect',
    icon: 'Heart',
    title: 'Tôn trọng đối thủ',
    description:
      'Giữ thái độ fair play trong suốt trận đấu. Chấp nhận kết quả với tinh thần thể thao.',
  },
  {
    id: 'report',
    icon: 'AlertTriangle',
    title: 'Báo cáo sự cố',
    description:
      'Sử dụng tính năng báo cáo nếu có bất kỳ vấn đề nào xảy ra trong hoặc sau trận.',
  },
  {
    id: 'verify',
    icon: 'UserCheck',
    title: 'Xác minh danh tính',
    description:
      'Kiểm tra danh tính đối thủ trước khi bắt đầu. Đảm bảo đúng người như trên hồ sơ.',
  },
]

export interface IncidentTypeInfo {
  type: IncidentType
  label: string
  description: string
  icon: string
}

export const INCIDENT_TYPES: IncidentTypeInfo[] = [
  {
    type: 'no_show',
    label: 'Không đến',
    description: 'Đối thủ không xuất hiện tại địa điểm thi đấu',
    icon: 'UserX',
  },
  {
    type: 'misconduct',
    label: 'Hành vi không đúng',
    description: 'Thái độ thiếu tôn trọng, gian lận hoặc vi phạm quy tắc',
    icon: 'AlertOctagon',
  },
  {
    type: 'safety_issue',
    label: 'Vấn đề an toàn',
    description: 'Cảm thấy không an toàn hoặc bị đe dọa',
    icon: 'ShieldAlert',
  },
]

export const getIncidentLabel = (type: IncidentType): string => {
  return INCIDENT_TYPES.find((i) => i.type === type)?.label ?? type
}
