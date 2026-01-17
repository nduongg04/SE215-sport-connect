# Design Guidelines Documentation
## Light Theme Conversion for Sports Matching App

---

## 1. Layout Ratio

### Current Analysis
The app uses a **mobile-first** layout with consistent spacing patterns.

### Recommended Ratios

#### Screen Structure (Vertical)
| Section | Ratio | Description |
|---------|-------|-------------|
| Header | 8-10% | Fixed navigation/user info |
| Content | 75-80% | Scrollable main content |
| Footer/CTA | 10-12% | Action buttons |

#### Spacing System (8px Grid)
```
Base unit: 8px
xs: 4px   (0.5 unit) - Micro spacing
sm: 8px   (1 unit)   - Tight spacing
md: 16px  (2 units)  - Standard spacing
lg: 24px  (3 units)  - Section spacing
xl: 32px  (4 units)  - Large sections
2xl: 48px (6 units)  - Hero spacing
```

#### Card Proportions
- **Arena Card**: 38% image / 62% content (Golden ratio approximation)
- **Profile Hero**: 40% image / 60% content
- **Match Display**: 1:1 aspect for VS section

#### Component Spacing
| Component | Padding | Margin/Gap |
|-----------|---------|------------|
| Cards | 16-24px | 12px between |
| Buttons | 12-16px vertical | 8-12px gap |
| Inputs | 12px all | 8px gap |
| Badges | 4-8px | 4-6px gap |

### Changes to Apply
1. Increase padding in main content areas from `p-4` to `p-5` or `p-6`
2. Standardize card border-radius: `rounded-2xl` (16px) for cards, `rounded-xl` (12px) for buttons
3. Add consistent section margins of 24px between major sections

---

## 2. Gestalt Principles Applied

### Current Implementation & Recommendations

#### 2.1 Proximity
**Current**: Elements are grouped but spacing is inconsistent
**Recommendation**:
- Group related stats together (ELO, Win Rate, Stamina) with 8px internal gap
- Separate unrelated sections with 24px+ gap
- DNA stats grid should have consistent 6px gap

```
✅ Good grouping in Arena:
- User info (avatar + name + XP) grouped in header
- Last 5 results displayed together
- DNA stats in unified grid

🔧 Improve:
- Add more spacing between "Dự đoán thắng" and "DNA Stats" sections
- Group badges with related trust indicators
```

#### 2.2 Similarity
**Current**: Similar elements share visual treatment
**Recommendation for Light Theme**:
- All interactive buttons: Same border-radius (12px), consistent shadow
- All stat cards: Same background opacity, border treatment
- All badges: Consistent typography and padding

```css
/* Unified component styles */
.stat-card { @apply bg-gray-50 border border-gray-200 rounded-xl }
.badge { @apply px-2 py-1 text-[9px] font-bold uppercase rounded }
.action-btn { @apply rounded-xl font-bold transition active:scale-95 }
```

#### 2.3 Continuity
**Current**: Mirrored stat bars show progression
**Recommendation**:
- Maintain the mirrored stat visualization
- Progress bars should flow left-to-right for positive metrics
- Countdown timer follows natural time flow

#### 2.4 Closure
**Current**: Cards with rounded corners create complete units
**Recommendation**:
- Maintain card encapsulation for each content block
- Use subtle borders on light theme to define boundaries
- Complete visual containers for each section

#### 2.5 Figure-Ground
**Light Theme Adaptation**:
```
Background hierarchy (light):
- Base: #FAFAFA or #F5F5F5 (warm gray)
- Cards: #FFFFFF with subtle shadow
- Elevated: #FFFFFF with stronger shadow
- Overlays: rgba(0,0,0,0.4) for modals
```

#### 2.6 Common Region
**Current**: Cards and sections create regions
**Recommendation**:
- Use card backgrounds to group related content
- Maintain border-radius consistency
- Add subtle dividers within cards using `border-b border-gray-100`

---

## 3. Color Palette

### Light Theme Color System

#### Primary Colors
| Role | Dark Theme | Light Theme | Usage |
|------|------------|-------------|-------|
| Primary | `cyan-500` #06B6D4 | `blue-600` #2563EB | CTAs, primary actions |
| Secondary | `rose-500` #F43F5E | `rose-500` #F43F5E | Opponent, alerts |
| Accent | `amber-400` #FBBF24 | `amber-500` #F59E0B | Ratings, highlights |

#### Semantic Colors
| State | Color | Hex | Usage |
|-------|-------|-----|-------|
| Success | `green-600` | #16A34A | Verified, wins |
| Warning | `amber-500` | #F59E0B | Countdown, caution |
| Error | `rose-600` | #E11D48 | Incidents, losses |
| Info | `blue-600` | #2563EB | Safety protocols |

#### Background Hierarchy (Light Theme)
```
Level 0 (Page):    #F8FAFC (slate-50)
Level 1 (Card):    #FFFFFF (white)
Level 2 (Nested):  #F1F5F9 (slate-100)
Level 3 (Input):   #E2E8F0 (slate-200)
```

#### Text Hierarchy (Light Theme)
```
Primary:    #0F172A (slate-900) - Headings, important text
Secondary:  #475569 (slate-600) - Body text, descriptions
Tertiary:   #94A3B8 (slate-400) - Captions, hints
Disabled:   #CBD5E1 (slate-300) - Inactive elements
```

#### Interactive States (Light Theme)
```css
/* Buttons */
.btn-primary {
  background: #2563EB;        /* blue-600 */
  hover: #1D4ED8;             /* blue-700 */
  active: #1E40AF;            /* blue-800 */
}

/* Cards */
.card-interactive {
  background: #FFFFFF;
  border: 1px solid #E2E8F0;  /* slate-200 */
  hover: border-color #CBD5E1; /* slate-300 */
  shadow: 0 1px 3px rgba(0,0,0,0.1);
}
```

#### Color Mapping: Dark → Light
| Element | Dark Theme | Light Theme |
|---------|------------|-------------|
| Page bg | `bg-black`, `bg-[#050505]` | `bg-slate-50` |
| Card bg | `bg-[#0d0d12]`, `bg-[#111]` | `bg-white` |
| Card border | `border-white/10` | `border-slate-200` |
| Text primary | `text-white` | `text-slate-900` |
| Text secondary | `text-gray-400/500` | `text-slate-600` |
| Text muted | `text-gray-600` | `text-slate-400` |

---

## 4. Typography

### Type Scale
```
text-2xs:  7px   - DNA labels, micro text
text-xs:   8-9px - Badges, captions, timestamps
text-sm:   10-11px - Labels, secondary info
text-base: 12-13px - Body text, buttons
text-lg:   14-16px - Subheadings
text-xl:   18-20px - Section titles
text-2xl:  24px   - Page titles
text-3xl:  30px   - Hero names
```

### Font Weights
| Weight | Class | Usage |
|--------|-------|-------|
| Regular | `font-normal` | Body text, descriptions |
| Medium | `font-medium` | Labels, secondary buttons |
| Bold | `font-bold` | Subheadings, emphasis |
| Black | `font-black` | Headings, CTAs, names |

### Typography Styles

#### Headings (Sport/Competition Style)
```css
.heading-hero {
  @apply text-2xl font-black italic uppercase tracking-tighter;
  /* Example: "TRẬN ĐẤU TRỰC TIẾP" */
}

.heading-section {
  @apply text-xs font-bold uppercase tracking-widest;
  /* Example: "CHỈ SỐ NĂNG LỰC" */
}

.heading-card {
  @apply text-lg font-black italic uppercase tracking-tighter;
  /* Example: Player names */
}
```

#### Body Text
```css
.text-body {
  @apply text-sm text-slate-600 leading-relaxed;
}

.text-caption {
  @apply text-[10px] font-mono text-slate-400 uppercase tracking-wider;
}

.text-stat-value {
  @apply text-xs font-bold font-mono text-slate-900;
}
```

#### Monospace (Data/Stats)
```css
.text-mono-data {
  @apply font-mono text-xs tracking-tight;
  /* For: ELO values, timestamps, countdowns */
}
```

### Typography for Light Theme
| Element | Dark Style | Light Style |
|---------|------------|-------------|
| Page title | `text-white` | `text-slate-900` |
| Card title | `text-white` | `text-slate-800` |
| Body | `text-gray-400` | `text-slate-600` |
| Caption | `text-gray-500` | `text-slate-500` |
| Link/Action | `text-cyan-400` | `text-blue-600` |

---

## Implementation Priority

### Phase 1: Foundation (Start Here)
1. **Colors** - Replace all background and text colors
   - Update `styles.css` base styles
   - Create color CSS variables for consistency

2. **Typography** - Ensure readability on light backgrounds
   - Darken all text colors
   - Maintain font weights and styles

### Phase 2: Components
3. **Layout Ratio** - Fine-tune spacing
   - Standardize padding/margins
   - Apply 8px grid system

4. **Gestalt Principles** - Enhance visual hierarchy
   - Add proper shadows for elevation
   - Improve border treatments

---

## Quick Reference: Class Replacements

### Backgrounds
```
bg-black → bg-slate-50
bg-[#050505] → bg-slate-50
bg-[#0d0d12] → bg-white
bg-[#111] → bg-white
bg-white/5 → bg-slate-100
bg-white/[0.03] → bg-slate-50
```

### Borders
```
border-white/5 → border-slate-100
border-white/10 → border-slate-200
border-white/20 → border-slate-300
```

### Text
```
text-white → text-slate-900
text-gray-400 → text-slate-600
text-gray-500 → text-slate-500
text-gray-600 → text-slate-400
```

### Shadows (Add for Light Theme)
```
Cards: shadow-sm or shadow
Elevated cards: shadow-md
Buttons: shadow-sm hover:shadow
Modals: shadow-xl
```
