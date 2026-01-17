// Shared types
export type MatchStatus = 'pending' | 'confirmed' | 'in_progress' | 'completed' | 'cancelled'
export type IncidentType = 'no_show' | 'misconduct' | 'safety_issue'
export type SportType = 'Badminton' | 'Tennis' | 'Football' | 'Basketball'

// Result reporting types
export type ResultStatus = 'pending_report' | 'pending_confirmation' | 'confirmed' | 'disputed' | 'admin_review'
export type DeclaredWinner = 'requester' | 'opponent' | 'draw'
export type DisputeReason = 'incorrect_result' | 'match_not_played' | 'other'

// Sport-specific metrics configuration
export interface SportMetricConfig {
  key: string
  label: string
  icon: string
  unit?: string
  max: number
}

export interface SportDNAConfig {
  key: string
  label: string
  icon: string
}

export interface SportConfig {
  name: string
  icon: string
  primaryStats: SportMetricConfig[]
  dnaStats: SportDNAConfig[]
}

export const SPORT_METRICS: Record<SportType, SportConfig> = {
  Badminton: {
    name: 'Cầu lông',
    icon: '🏸',
    primaryStats: [
      { key: 'smashSpeed', label: 'Tốc độ Smash', icon: '🏸', unit: 'km/h', max: 500 },
      { key: 'rallyWinRate', label: 'Tỷ lệ thắng Rally', icon: '🎯', unit: '%', max: 100 },
      { key: 'stamina', label: 'Sức bền thi đấu', icon: '🫁', max: 100 },
    ],
    dnaStats: [
      { key: 'smashPower', label: 'Sức mạnh Smash', icon: '💥' },
      { key: 'footwork', label: 'Di chuyển chân', icon: '👟' },
      { key: 'endurance', label: 'Sức bền', icon: '🫁' },
      { key: 'netPlay', label: 'Kỹ thuật sát lưới', icon: '🎯' },
      { key: 'mental', label: 'Tinh thần thi đấu', icon: '🧠' },
    ],
  },
  Tennis: {
    name: 'Tennis',
    icon: '🎾',
    primaryStats: [
      { key: 'serveSpeed', label: 'Tốc độ giao bóng', icon: '🎾', unit: 'km/h', max: 250 },
      { key: 'aceRate', label: 'Tỷ lệ giao bóng Ace', icon: '🎯', unit: '%', max: 30 },
      { key: 'stamina', label: 'Sức bền thi đấu', icon: '🫁', max: 100 },
    ],
    dnaStats: [
      { key: 'servePower', label: 'Lực giao bóng', icon: '🚀' },
      { key: 'volley', label: 'Kỹ thuật Volley', icon: '🎾' },
      { key: 'endurance', label: 'Sức bền', icon: '🫁' },
      { key: 'baseline', label: 'Chơi cuối sân', icon: '📍' },
      { key: 'mental', label: 'Tinh thần thi đấu', icon: '🧠' },
    ],
  },
  Football: {
    name: 'Bóng đá',
    icon: '⚽',
    primaryStats: [
      { key: 'goalsPerGame', label: 'Bàn thắng mỗi trận', icon: '⚽', max: 5 },
      { key: 'passAccuracy', label: 'Chuyền bóng chính xác', icon: '🎯', unit: '%', max: 100 },
      { key: 'stamina', label: 'Sức bền thi đấu', icon: '🫁', max: 100 },
    ],
    dnaStats: [
      { key: 'finishing', label: 'Dứt điểm', icon: '⚽' },
      { key: 'sprintSpeed', label: 'Tốc độ chạy', icon: '💨' },
      { key: 'endurance', label: 'Sức bền', icon: '🫁' },
      { key: 'dribbling', label: 'Rê bóng qua người', icon: '🎯' },
      { key: 'defense', label: 'Phòng ngự', icon: '🛡️' },
    ],
  },
  Basketball: {
    name: 'Bóng rổ',
    icon: '🏀',
    primaryStats: [
      { key: 'ppg', label: 'Điểm mỗi trận', icon: '🏀', max: 50 },
      { key: 'threePtRate', label: 'Ném 3 điểm', icon: '🎯', unit: '%', max: 60 },
      { key: 'stamina', label: 'Sức bền thi đấu', icon: '🫁', max: 100 },
    ],
    dnaStats: [
      { key: 'scoring', label: 'Ghi điểm', icon: '🏀' },
      { key: 'rebounding', label: 'Bắt bảng', icon: '🦘' },
      { key: 'defense', label: 'Phòng thủ', icon: '🛡️' },
      { key: 'playmaking', label: 'Tổ chức lối chơi', icon: '🎯' },
      { key: 'clutch', label: 'Quyết định phút cuối', icon: '🔥' },
    ],
  },
}

// Venues data
export interface Venue {
  id: string
  name: string
  address: string
  sports: string[]
}

export const VENUES: Venue[] = [
  { id: 'v1', name: 'Sân Cầu Lông Phú Nhuận', address: '123 Phan Xích Long, Phú Nhuận', sports: ['Badminton'] },
  { id: 'v2', name: 'Sân Tennis Tân Bình', address: '456 Hoàng Văn Thụ, Tân Bình', sports: ['Tennis'] },
  { id: 'v3', name: 'CLB Thể Thao Quận 1', address: '789 Nguyễn Huệ, Quận 1', sports: ['Badminton', 'Tennis', 'Basketball'] },
  { id: 'v4', name: 'Sân Bóng Đá Mini Gò Vấp', address: '321 Quang Trung, Gò Vấp', sports: ['Football'] },
  { id: 'v5', name: 'Nhà Thi Đấu Quận 7', address: '159 Nguyễn Thị Thập, Quận 7', sports: ['Badminton', 'Basketball'] },
]

// Time slots
export const TIME_SLOTS = [
  { id: 't1', label: '06:00', value: 6 },
  { id: 't2', label: '07:00', value: 7 },
  { id: 't3', label: '08:00', value: 8 },
  { id: 't4', label: '17:00', value: 17 },
  { id: 't5', label: '18:00', value: 18 },
  { id: 't6', label: '19:00', value: 19 },
  { id: 't7', label: '20:00', value: 20 },
  { id: 't8', label: '21:00', value: 21 },
]

export interface IncidentReport {
  id: string
  type: IncidentType
  description: string
  timestamp: number
  reportedBy: 'requester' | 'opponent'
}

export interface TrustCriteria {
  identity: boolean
  skill: boolean
  safety: boolean
  punctuality: boolean
}

// Report submitted by a party (requester or opponent)
export interface MatchResultReport {
  reportedBy: 'requester' | 'opponent'
  declaredWinner: DeclaredWinner
  stars: number
  trustCriteria: TrustCriteria
  review: string
  images: Array<string> // base64 or URLs for demo
  submittedAt: number
}

// Dispute information
export interface DisputeInfo {
  reason: DisputeReason
  description: string
  images: Array<string>
  submittedAt: number
}

export interface Match {
  id: string
  opponentId: number
  requesterId: string // who initiated the match request
  status: MatchStatus
  scheduledTime: number
  venue: string
  sport: string
  guidelinesAccepted: boolean
  attendanceConfirmed: boolean
  incidents: IncidentReport[]
  createdAt: number
  // Result reporting fields
  resultStatus: ResultStatus
  requesterReport?: MatchResultReport
  opponentReport?: MatchResultReport
  dispute?: DisputeInfo
  resultSubmittedAt?: number // timestamp when requester submitted result (for 24h window)
}

// Legacy MatchResult for history (kept for backward compatibility)
export interface MatchResult {
  matchId: string
  winner: 'user' | 'opponent' | 'draw'
  stars: number
  trustCriteria: TrustCriteria
  review: string
  incidents: IncidentReport[]
}

export interface Review {
  id: string
  user: string
  comment: string
  likes: number
  dislikes: number
}

// Sport-specific DNA stats interfaces
export interface BadmintonDNA {
  smashPower: number
  footwork: number
  endurance: number
  netPlay: number
  mental: number
}

export interface TennisDNA {
  servePower: number
  volley: number
  endurance: number
  baseline: number
  mental: number
}

export interface FootballDNA {
  finishing: number
  sprintSpeed: number
  endurance: number
  dribbling: number
  defense: number
}

export interface BasketballDNA {
  scoring: number
  rebounding: number
  defense: number
  playmaking: number
  clutch: number
}

export type SportDNA = BadmintonDNA | TennisDNA | FootballDNA | BasketballDNA

// Sport-specific primary stats interfaces
export interface BadmintonStats {
  smashSpeed: number // km/h
  rallyWinRate: number // %
}

export interface TennisStats {
  serveSpeed: number // km/h
  aceRate: number // %
}

export interface FootballStats {
  goalsPerGame: number
  passAccuracy: number // %
}

export interface BasketballStats {
  ppg: number // points per game
  threePtRate: number // %
}

export type SportStats = BadmintonStats | TennisStats | FootballStats | BasketballStats

// Legacy DNA interface (for backward compatibility)
export interface PlayerDNA {
  power: number
  speed: number
  stamina: number
  technique: number
  mental: number
}

export interface Player {
  id: number
  name: string
  age: number
  sport: SportType
  rank: string
  elo: number
  distance: number
  reliability: number
  winRate: number
  stamina: number
  lastFive: ('W' | 'L')[]
  verified: boolean
  memberSince: string
  photo: string
  badges: string[]
  dna: PlayerDNA
  sportDNA: SportDNA // New sport-specific DNA
  sportStats: SportStats // New sport-specific primary stats
  insight: string
  reviews: Review[]
}

export interface User {
  name: string
  rank: string
  elo: number
  xp: number
  streak: number
  id: string
  photo: string
  winRate?: number
  stamina?: number
  // Sport-specific stats for user (used in comparisons)
  sportStats?: {
    Badminton: BadmintonStats & BadmintonDNA
    Tennis: TennisStats & TennisDNA
    Football: FootballStats & FootballDNA
    Basketball: BasketballStats & BasketballDNA
  }
}

// Mock data
export const USER_MOCK: User = {
  name: 'An Nguyễn',
  rank: 'Platinum II',
  elo: 2150,
  xp: 12450,
  streak: 3,
  id: 'me',
  photo: 'https://i.pravatar.cc/150?u=me',
  winRate: 68,
  stamina: 82,
  sportStats: {
    Badminton: {
      smashSpeed: 320,
      rallyWinRate: 68,
      smashPower: 85,
      footwork: 80,
      endurance: 82,
      netPlay: 78,
      mental: 75,
    },
    Tennis: {
      serveSpeed: 185,
      aceRate: 12,
      servePower: 82,
      volley: 78,
      endurance: 82,
      baseline: 80,
      mental: 75,
    },
    Football: {
      goalsPerGame: 1.2,
      passAccuracy: 78,
      finishing: 80,
      sprintSpeed: 85,
      endurance: 82,
      dribbling: 75,
      defense: 70,
    },
    Basketball: {
      ppg: 18.5,
      threePtRate: 42,
      scoring: 82,
      rebounding: 70,
      defense: 75,
      playmaking: 78,
      clutch: 80,
    },
  },
}

export const CHALLENGERS: Player[] = [
  {
    id: 1,
    name: 'Minh Tuấn',
    age: 26,
    sport: 'Badminton',
    rank: 'Platinum III',
    elo: 2180,
    distance: 0.8,
    reliability: 99.5,
    winRate: 72,
    stamina: 75,
    lastFive: ['W', 'W', 'L', 'W', 'W'],
    verified: true,
    memberSince: '2021',
    photo:
      'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&q=80&w=500',
    badges: ['Smash King', 'Elite Intensity'],
    dna: { power: 92, speed: 85, stamina: 75, technique: 88, mental: 90 },
    sportDNA: {
      smashPower: 92,
      footwork: 85,
      endurance: 75,
      netPlay: 88,
      mental: 90,
    },
    sportStats: {
      smashSpeed: 380,
      rallyWinRate: 72,
    },
    insight:
      'Kéo dài rally để khai thác SỨC BỀN yếu của đối thủ. TRÁNH đối đầu SMASH trực diện - đây là thế mạnh của họ.',
    reviews: [
      {
        id: 'r1',
        user: 'Hoàng Anh',
        comment: 'Punctual and very high skill level. Fair play guaranteed.',
        likes: 12,
        dislikes: 0,
      },
      {
        id: 'r2',
        user: 'Linh Chi',
        comment: 'Professional attitude. Intense match.',
        likes: 8,
        dislikes: 1,
      },
    ],
  },
  {
    id: 2,
    name: 'Hoàng Nam',
    age: 29,
    sport: 'Tennis',
    rank: 'Platinum I',
    elo: 2090,
    distance: 2.4,
    reliability: 92.2,
    winRate: 58,
    stamina: 95,
    lastFive: ['L', 'L', 'W', 'L', 'W'],
    verified: true,
    memberSince: '2022',
    photo:
      'https://images.unsplash.com/photo-1599474924187-334a4ae5bd3c?auto=format&fit=crop&q=80&w=500',
    badges: ['Marathoner', 'Safe Bet'],
    dna: { power: 70, speed: 75, stamina: 95, technique: 82, mental: 85 },
    sportDNA: {
      servePower: 70,
      volley: 75,
      endurance: 95,
      baseline: 82,
      mental: 85,
    },
    sportStats: {
      serveSpeed: 172,
      aceRate: 8,
    },
    insight:
      'Bức tường phòng thủ. Bạn sẽ thắng nếu kiểm soát lưới và duy trì tấn công liên tục.',
    reviews: [
      {
        id: 'r3',
        user: 'Quốc Bảo',
        comment:
          'Great attitude, but skill was slightly different from profile.',
        likes: 4,
        dislikes: 2,
      },
    ],
  },
  {
    id: 3,
    name: 'Đức Mạnh',
    age: 24,
    sport: 'Football',
    rank: 'Gold II',
    elo: 1980,
    distance: 1.5,
    reliability: 95.0,
    winRate: 65,
    stamina: 88,
    lastFive: ['W', 'L', 'W', 'W', 'L'],
    verified: true,
    memberSince: '2023',
    photo:
      'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&q=80&w=500',
    badges: ['Goal Machine', 'Speed Demon'],
    dna: { power: 78, speed: 90, stamina: 88, technique: 75, mental: 72 },
    sportDNA: {
      finishing: 85,
      sprintSpeed: 90,
      endurance: 88,
      dribbling: 78,
      defense: 65,
    },
    sportStats: {
      goalsPerGame: 1.8,
      passAccuracy: 72,
    },
    insight:
      'Tốc độ cao nhưng phòng ngự yếu. Press cao và phản công nhanh sẽ gây khó khăn cho đối thủ.',
    reviews: [
      {
        id: 'r4',
        user: 'Văn Hùng',
        comment: 'Fast and skilled attacker. Fun to play against.',
        likes: 6,
        dislikes: 1,
      },
    ],
  },
  {
    id: 4,
    name: 'Quốc Việt',
    age: 27,
    sport: 'Basketball',
    rank: 'Diamond I',
    elo: 2250,
    distance: 3.2,
    reliability: 97.5,
    winRate: 78,
    stamina: 85,
    lastFive: ['W', 'W', 'W', 'L', 'W'],
    verified: true,
    memberSince: '2020',
    photo:
      'https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&q=80&w=500',
    badges: ['Sharpshooter', 'Clutch Player'],
    dna: { power: 80, speed: 82, stamina: 85, technique: 92, mental: 95 },
    sportDNA: {
      scoring: 92,
      rebounding: 75,
      defense: 78,
      playmaking: 85,
      clutch: 95,
    },
    sportStats: {
      ppg: 24.5,
      threePtRate: 48,
    },
    insight:
      'Clutch player nguy hiểm. Tránh để trận đấu kéo dài đến những phút cuối - đây là thế mạnh của họ.',
    reviews: [
      {
        id: 'r5',
        user: 'Minh Khoa',
        comment: 'Incredible shooter. Very competitive but fair.',
        likes: 15,
        dislikes: 0,
      },
    ],
  },
]
