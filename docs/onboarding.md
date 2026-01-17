# Onboarding Flow Design Document
## Sports Matching App - User Setup (Simplified)

---

## Overview

A streamlined 4-screen onboarding flow that collects essential user information. Following the same 4 design criteria: **Layout Ratio**, **Gestalt Principles**, **Color**, and **Typography**.

---

## Screen Flow

```
┌─────────────────┐
│  1. Welcome     │ → Introduction + Name & Photo
└────────┬────────┘
         ↓
┌─────────────────┐
│  2. Sports &    │ → Select sports + Skill level
│     Skill       │
└────────┬────────┘
         ↓
┌─────────────────┐
│  3. Profile     │ → DNA attributes + Location
│     Setup       │
└────────┬────────┘
         ↓
┌─────────────────┐
│  4. Complete    │ → Profile preview + Start
└─────────────────┘
```

---

## Screen Specifications

### Screen 1: Welcome & Basic Info
**Purpose**: Introduce app + Collect name and photo

**Content**:
- App logo/brand
- Welcome headline
- Photo upload (optional)
- Name input
- Age selector

**Layout**:
```
┌────────────────────────┐
│   Progress (6%)        │ ●○○○
├────────────────────────┤
│   Logo + Welcome (20%) │ "Chào mừng đến với Arena"
│                        │ "Tìm đối thủ xứng tầm"
├────────────────────────┤
│                        │
│   Photo Upload (25%)   │ [Avatar circle + camera]
│                        │
├────────────────────────┤
│   Inputs (30%)         │
│   - Họ và tên          │ [___________________]
│   - Tuổi               │ [Dropdown: 16-65]
├────────────────────────┤
│   CTA (12%)            │ [TIẾP TỤC →]
└────────────────────────┘
```

**Data Collected**:
| Field | Type | Required |
|-------|------|----------|
| photo | Image | No |
| name | Text | Yes |
| age | Number | Yes |

---

### Screen 2: Sports & Skill Level
**Purpose**: Select sports and self-assess skill

**Content**:
- Sport selection grid (multi-select, max 3)
- Skill level per selected sport

**Sports Options**:
- 🏸 Cầu lông (Badminton)
- 🎾 Tennis
- ⚽ Bóng đá (Football)
- 🏀 Bóng rổ (Basketball)

**Skill Levels**:
| Level | Label | ELO |
|-------|-------|-----|
| 1 | Mới chơi | ~1200 |
| 2 | Nghiệp dư | ~1500 |
| 3 | Trung bình | ~1800 |
| 4 | Khá giỏi | ~2000 |
| 5 | Chuyên nghiệp | ~2200 |

**Layout**:
```
┌────────────────────────┐
│   Progress (6%)        │ ●●○○
├────────────────────────┤
│   Title (10%)          │ "Môn thể thao của bạn"
├────────────────────────┤
│                        │
│   Sports Grid (35%)    │ [2x2 grid of sport cards]
│   - Tap to select      │ [🏸] [🎾]
│   - Max 3 sports       │ [⚽] [🏀]
│                        │
├────────────────────────┤
│   Skill Section (30%)  │ "Trình độ của bạn"
│   [Per selected sport] │
│   - Badminton: ●●●○○   │ "Trung bình"
│   - Tennis:    ●●○○○   │ "Nghiệp dư"
│                        │
├────────────────────────┤
│   Navigation (12%)     │ [← Quay lại] [Tiếp tục →]
└────────────────────────┘
```

**Data Collected**:
| Field | Type | Required |
|-------|------|----------|
| sports | Array (max 3) | Min 1 |
| skillLevel | Per sport (1-5) | Yes |

---

### Screen 3: Profile Setup
**Purpose**: DNA attributes + Location preference

**DNA Attributes** (slider 0-100):
| Attribute | Vietnamese |
|-----------|------------|
| Power | Sức mạnh |
| Speed | Tốc độ |
| Stamina | Thể lực |
| Technique | Kỹ thuật |
| Mental | Tinh thần |

**Layout**:
```
┌────────────────────────┐
│   Progress (6%)        │ ●●●○
├────────────────────────┤
│   Title (8%)           │ "Chỉ số năng lực"
├────────────────────────┤
│                        │
│   DNA Sliders (45%)    │
│   Sức mạnh   [---●---] │ 70
│   Tốc độ     [--●----] │ 55
│   Thể lực    [----●--] │ 80
│   Kỹ thuật   [---●---] │ 65
│   Tinh thần  [--●----] │ 60
│                        │
├────────────────────────┤
│   Location (22%)       │ "Khu vực thi đấu"
│   - Distance slider    │ [1km ──●── 20km]
│   - Current: 5km       │ "Tìm trong bán kính 5km"
│                        │
├────────────────────────┤
│   Navigation (12%)     │ [← Quay lại] [Tiếp tục →]
└────────────────────────┘
```

**Data Collected**:
| Field | Type | Required |
|-------|------|----------|
| dna.power | 0-100 | Yes |
| dna.speed | 0-100 | Yes |
| dna.stamina | 0-100 | Yes |
| dna.technique | 0-100 | Yes |
| dna.mental | 0-100 | Yes |
| maxDistance | 1-50km | Yes |

---

### Screen 4: Complete
**Purpose**: Show profile summary + Start matching

**Content**:
- Success animation
- Profile card preview
- Key stats summary
- Start CTA

**Layout**:
```
┌────────────────────────┐
│   Progress (6%)        │ ●●●●
├────────────────────────┤
│   Success (15%)        │ ✓ "Hoàn tất!"
│                        │ "Hồ sơ của bạn đã sẵn sàng"
├────────────────────────┤
│                        │
│   Profile Card (50%)   │ ┌─────────────────┐
│                        │ │ [Photo]         │
│                        │ │ Tên, Tuổi       │
│                        │ │ 🏸 Tennis       │
│                        │ │ ELO: 1850       │
│                        │ │ DNA: ⬡ mini    │
│                        │ └─────────────────┘
│                        │
├────────────────────────┤
│   Stats (12%)          │ ELO ~1850 • 2 môn • 5km
├────────────────────────┤
│   CTA (12%)            │ [TÌM ĐỐI THỦ NGAY →]
└────────────────────────┘
```

---

## Design Criteria Application

### 1. Layout Ratio

#### Screen Structure (All Screens)
```
┌────────────────────────┐
│ Progress         6%    │
├────────────────────────┤
│ Header/Title    8-15%  │
├────────────────────────┤
│                        │
│ Main Content   55-65%  │
│                        │
├────────────────────────┤
│ Navigation      12%    │
└────────────────────────┘
```

#### Spacing (8px Grid)
| Element | Value |
|---------|-------|
| Screen padding | 24px |
| Section gap | 20px |
| Input gap | 16px |
| Card padding | 16px |
| Button height | 52px |

#### Component Sizes
| Component | Size |
|-----------|------|
| Photo circle | 100px |
| Sport card | 48% width, 1:1 |
| Input height | 48px |
| Slider height | 40px |
| Progress dots | 8px |

---

### 2. Gestalt Principles

#### Proximity
- Group related inputs (name + age together)
- Sport cards in tight grid (12px gap)
- DNA sliders grouped with 12px spacing
- Separate sections with 24px gap

#### Similarity
- All input fields: same height (48px), radius (12px)
- All sport cards: same size, same selected state
- All sliders: same track style, thumb size
- All buttons: consistent styling

#### Continuity
- Progress dots show linear flow (●●○○)
- Sliders indicate continuous values
- Screen transitions flow left-to-right

#### Closure
- Cards with rounded corners (16px radius)
- Input fields with clear boundaries
- Profile preview as complete card unit

#### Figure-Ground (Light Theme)
```
Page background:    bg-slate-50
Cards/Inputs:       bg-white
Selected state:     bg-blue-50 + border-blue-600
Focus state:        ring-2 ring-blue-500/20
```

#### Common Region
- Each section in visual container
- Profile card encapsulates all user info
- Sport selection area clearly bounded

---

### 3. Color Palette (Light Theme)

#### Primary Colors
| Role | Color | Tailwind |
|------|-------|----------|
| Primary | #2563EB | blue-600 |
| Primary hover | #1D4ED8 | blue-700 |
| Success | #16A34A | green-600 |
| Text primary | #0F172A | slate-900 |
| Text secondary | #475569 | slate-600 |

#### Backgrounds
| Element | Color | Tailwind |
|---------|-------|----------|
| Page | #F8FAFC | slate-50 |
| Card | #FFFFFF | white |
| Input | #F1F5F9 | slate-100 |
| Selected | #EFF6FF | blue-50 |

#### Interactive States
```css
/* Sport Card */
.sport-card-default {
  @apply bg-white border border-slate-200 shadow-sm;
}
.sport-card-selected {
  @apply bg-blue-50 border-2 border-blue-600;
}

/* Input */
.input-default {
  @apply bg-slate-100 border border-slate-200;
}
.input-focus {
  @apply bg-white border-blue-500 ring-2 ring-blue-500/20;
}

/* Slider Track */
.slider-track {
  @apply bg-slate-200;
}
.slider-fill {
  @apply bg-blue-600;
}
```

#### Progress Indicator
```css
.progress-complete { @apply bg-blue-600 }
.progress-pending { @apply bg-slate-200 }
```

---

### 4. Typography

#### Headings
```css
/* Screen Title */
.title {
  @apply text-xl font-bold text-slate-900;
}

/* Section Label */
.section-label {
  @apply text-xs font-semibold text-slate-500 uppercase tracking-wide;
}

/* Subtitle */
.subtitle {
  @apply text-sm text-slate-600;
}
```

#### Inputs & Labels
```css
.input-label {
  @apply text-sm font-medium text-slate-700 mb-1.5;
}

.input-value {
  @apply text-base text-slate-900;
}

.input-placeholder {
  @apply text-slate-400;
}
```

#### Buttons
```css
.btn-primary {
  @apply text-sm font-bold text-white;
}

.btn-secondary {
  @apply text-sm font-medium text-slate-600;
}
```

#### Stats & Values
```css
.stat-value {
  @apply text-lg font-bold font-mono text-slate-900;
}

.skill-label {
  @apply text-xs font-medium text-slate-600;
}
```

---

## Component Summary

### Required Components
```
src/components/onboarding/
├── ProgressDots.tsx      # ●●○○ indicator
├── PhotoUpload.tsx       # Avatar + camera icon
├── SportCard.tsx         # Selectable sport tile
├── SkillDots.tsx         # ●●●○○ skill selector
├── AttributeSlider.tsx   # DNA attribute slider
├── DistanceSlider.tsx    # Location radius
└── ProfilePreview.tsx    # Mini profile card
```

### Route Structure
```
src/routes/onboarding/
├── index.tsx             # Redirect to step 1
├── welcome.tsx           # Screen 1: Welcome + Basic
├── sports.tsx            # Screen 2: Sports + Skill
├── profile.tsx           # Screen 3: DNA + Location
└── complete.tsx          # Screen 4: Preview + Start
```

### Store
```typescript
// src/stores/onboardingStore.ts
interface OnboardingState {
  // Screen 1
  photo: string | null
  name: string
  age: number

  // Screen 2
  sports: {
    id: string
    skillLevel: 1 | 2 | 3 | 4 | 5
  }[]

  // Screen 3
  dna: {
    power: number
    speed: number
    stamina: number
    technique: number
    mental: number
  }
  maxDistance: number

  // Computed
  estimatedElo: number
}
```

---

## Data Output

Final user object created after onboarding:

```typescript
{
  name: "Nguyễn Văn A",
  age: 25,
  photo: "https://...",
  sports: [
    { id: "badminton", skillLevel: 3, elo: 1800 },
    { id: "tennis", skillLevel: 2, elo: 1500 }
  ],
  dna: {
    power: 70,
    speed: 55,
    stamina: 80,
    technique: 65,
    mental: 60
  },
  maxDistance: 5,
  primaryElo: 1800  // highest sport ELO
}
```

---

## Animations

| Interaction | Animation |
|-------------|-----------|
| Screen transition | slide-in-from-right 300ms |
| Sport card select | scale(0.95) → scale(1) |
| Progress dot fill | scale + color 200ms |
| Slider thumb | smooth drag |
| Complete checkmark | scale-in + fade 400ms |
