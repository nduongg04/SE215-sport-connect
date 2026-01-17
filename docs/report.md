# BÁO CÁO THIẾT KẾ UI/UX - ỨNG DỤNG SPORTMATE

## Mục lục

1. [Layout Ratio (Tỷ lệ bố cục)](#1-layout-ratio-tỷ-lệ-bố-cục)
2. [Gestalt Principles (Nguyên lý Gestalt)](#2-gestalt-principles-nguyên-lý-gestalt)
3. [Color (Màu sắc)](#3-color-màu-sắc)
4. [Typography (Kiểu chữ)](#4-typography-kiểu-chữ)

---

## 1. Layout Ratio (Tỷ lệ bố cục)

### 1.1. Khái niệm

Layout ratio là tỷ lệ phân chia không gian giữa các vùng trong giao diện (header, content, footer, sidebar), giúp:

- Tạo sự dễ đọc và quét thông tin nhanh chóng
- Thiết lập nhịp điệu thị giác hài hòa
- Hướng dẫn ánh mắt người dùng theo luồng tự nhiên

### 1.2. Lựa chọn của ứng dụng

#### A. Thiết kế Mobile-First với Max-Width 448px

Ứng dụng được thiết kế tối ưu cho mobile với container có chiều rộng tối đa `max-w-md` (448px), căn giữa màn hình bằng `mx-auto`.

#### B. Cấu trúc 3 tầng theo chiều dọc

| Vùng                  | Tỷ lệ  | Chức năng                                                      |
| --------------------- | ------ | -------------------------------------------------------------- |
| **Header/Navigation** | 8-10%  | Thông tin user, notifications, filters                         |
| **Main Content**      | 75-80% | Nội dung chính có thể cuộn (cards, profiles, match details)    |
| **Footer Actions**    | 10-12% | Các nút CTA chính, navigation bar                              |

**Tại sao chọn tỷ lệ này?**

- **Header nhỏ gọn (8-10%)**: Trên mobile, không gian màn hình rất quý giá. Header chỉ chứa thông tin thiết yếu (avatar, XP, notifications) để tối đa hóa vùng nội dung.
- **Content chiếm ưu thế (75-80%)**: Người dùng cần xem nhiều thông tin (trận đấu, profile, thống kê) nên vùng này cần lớn nhất.
- **Footer cố định (10-12%)**: Navigation bar cố định ở đáy giúp dễ thao tác bằng ngón tay cái (thumb zone).

#### C. Golden Ratio trong Card Layout

Ứng dụng áp dụng **Tỷ lệ vàng (Golden Ratio ~ 1:1.618)** trong các card:

| Component        | Tỷ lệ     | Chi tiết                              |
| ---------------- | --------- | ------------------------------------- |
| **Arena Card**   | 38% / 62% | Ảnh chiếm 38%, nội dung chiếm 62%     |
| **Profile Hero** | 40% / 60% | Ảnh đại diện 40%, thông tin 60%       |
| **VS Section**   | 50% / 50% | Đối xứng hoàn toàn cho 2 đối thủ      |

**Tại sao chọn Golden Ratio?**

- Tạo cảm giác cân đối tự nhiên, dễ chịu cho mắt
- Vùng nội dung (62%) đủ rộng để hiển thị thông tin quan trọng
- Vùng ảnh (38%) đủ lớn để nhận diện người chơi

#### D. Hệ thống lưới 8px (8px Grid System)

```
Đơn vị cơ sở: 8px
xs:  4px   - Spacing siêu nhỏ (viền, khoảng cách nhỏ)
sm:  8px   - Spacing chặt (giữa các element)
md:  16px  - Spacing chuẩn (giữa các section)
lg:  24px  - Spacing lớn (phân cách major)
xl:  32px  - Spacing hero
2xl: 48px  - Spacing hero lớn
```

**Tại sao chọn hệ thống 8px?**

- **Tương thích với grid tiêu chuẩn**: Hầu hết các thiết bị hiện đại sử dụng độ phân giải chia hết cho 8
- **Dễ tính toán**: 8, 16, 24, 32... dễ nhớ và áp dụng nhất quán
- **Responsive tự nhiên**: Các tỷ lệ 8px scale tốt trên nhiều kích thước màn hình

#### E. F-Pattern cho Content dạng danh sách

Ứng dụng sử dụng **F-Pattern** cho trang Arena (danh sách trận đấu):

- Người dùng đọc từ trái sang phải ở đầu card (tên + avatar)
- Sau đó quét xuống dọc theo cạnh trái (thống kê, badges)
- Cuối cùng nhìn sang phải để xem các action buttons

---

## 2. Gestalt Principles (Nguyên lý Gestalt)

### 2.1. Khái niệm

Các nguyên lý Gestalt mô tả cách não bộ con người tự động nhóm và tổ chức các yếu tố thị giác. Áp dụng đúng Gestalt giúp người dùng hiểu giao diện một cách bản năng, không cần suy nghĩ.

### 2.2. Các nguyên lý đã áp dụng

#### A. Proximity (Nguyên lý gần gũi)

**Khái niệm**: Các element đặt gần nhau sẽ được não bộ nhận diện là thuộc cùng một nhóm.

**Áp dụng trong ứng dụng**:

| Vị trí            | Nhóm element            | Spacing     |
| ----------------- | ----------------------- | ----------- |
| **Header**        | Avatar + Tên + XP badge | 8px gap     |
| **Match Details** | Icon + Label + Value    | 12px gap    |
| **DNA Stats**     | 6 chỉ số xếp grid 3x2   | 8px gap đều |
| **Review Card**   | Avatar + Tên + Rating   | 12px gap    |

**Ví dụ cụ thể**:

```tsx
// Nhóm thông tin trận đấu - các element gần nhau tạo thành unit
<div className="flex items-center gap-3">
  <MapPin size={14} /> // Icon
  <span>Sân Phú Thọ</span> // Địa điểm
</div>
```

**Tại sao chọn Proximity?**

- Giảm cognitive load: Não không cần phân tích từng element riêng lẻ
- Tạo hierarchy rõ ràng: Nhóm quan trọng có spacing lớn hơn giữa các nhóm
- Dễ quét thông tin: Mắt di chuyển tự nhiên từ nhóm này sang nhóm khác

#### B. Similarity (Nguyên lý tương đồng)

**Khái niệm**: Các element có hình dạng, màu sắc, kích thước giống nhau sẽ được coi là cùng chức năng.

**Áp dụng trong ứng dụng**:

| Element              | Style thống nhất                              | Ý nghĩa             |
| -------------------- | --------------------------------------------- | ------------------- |
| **Primary Button**   | `bg-blue-600 text-white font-black italic`    | Hành động chính     |
| **Secondary Button** | `bg-slate-100 text-slate-600`                 | Hành động phụ       |
| **Danger Button**    | `bg-rose-600 text-white`                      | Hành động nguy hiểm |
| **Win Badge**        | `bg-green-50 text-green-600 border-green-200` | Thắng               |
| **Lose Badge**       | `bg-rose-50 text-rose-600 border-rose-200`    | Thua                |
| **Info Badge**       | `bg-blue-50 text-blue-600 border-blue-200`    | Thông tin           |

**Ví dụ cụ thể**:

```tsx
// Tất cả badge kết quả có cùng style, chỉ khác màu
<span className="w-7 h-7 rounded-lg font-black text-xs flex items-center justify-center
                 bg-green-100 text-green-600 border border-green-300">W</span>
<span className="w-7 h-7 rounded-lg font-black text-xs flex items-center justify-center
                 bg-rose-100 text-rose-600 border border-rose-300">L</span>
```

**Tại sao chọn Similarity?**

- Pattern recognition nhanh: Người dùng học một lần, nhận diện mãi mãi
- Consistency = Trust: Giao diện nhất quán tạo cảm giác tin cậy
- Giảm learning curve: Không cần giải thích từng button làm gì

#### C. Enclosure/Common Region (Nguyên lý bao bọc)

**Khái niệm**: Các element nằm trong cùng một vùng khép kín (border, background) được coi là thuộc cùng nhóm.

**Áp dụng trong ứng dụng**:

| Component       | Container Style                                           |
| --------------- | --------------------------------------------------------- |
| **Card**        | `bg-white border border-slate-200 rounded-xl shadow-sm`   |
| **Modal**       | `bg-white border border-slate-200 rounded-2xl shadow-2xl` |
| **Section**     | `bg-slate-50 rounded-xl p-4`                              |
| **Input Group** | `border border-slate-200 rounded-xl`                      |

**Ví dụ cụ thể**:

```tsx
// Modal tạo vùng riêng biệt hoàn toàn
<div className="fixed inset-0 z-50">
  <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" /> {/* Backdrop */}
  <div className="relative bg-white rounded-2xl shadow-2xl"> {/* Container */}
    {/* Nội dung modal */}
  </div>
</div>
```

**Tại sao chọn Enclosure?**

- Phân chia rõ ràng: Mỗi card là một unit thông tin độc lập
- Focus attention: Modal overlay làm nổi bật nội dung quan trọng
- Hierarchy levels: Background colors khác nhau tạo depth

#### D. Figure-Ground (Nguyên lý hình-nền)

**Khái niệm**: Não bộ tự động phân biệt object chính (figure) với background (ground).

**Áp dụng trong ứng dụng**:

| Thành phần       | Figure            | Ground                       |
| ---------------- | ----------------- | ---------------------------- |
| **Toàn trang**   | Cards (white)     | Page background (slate-50)   |
| **Modal**        | Modal content     | Backdrop blur (slate-900/60) |
| **CTA Button**   | Button (blue-600) | Card background (white)      |
| **Profile Hero** | Avatar + Name     | Gradient overlay on image    |

**Ví dụ cụ thể**:

```tsx
// Gradient overlay tạo figure-ground effect cho hero image
<div className="relative">
  <img src={player.avatar} className="w-full h-48 object-cover" />
  <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
  <h1 className="absolute bottom-4 left-4 text-2xl font-black">
    {player.name}
  </h1>
</div>
```

**Tại sao chọn Figure-Ground?**

- Nổi bật thông tin quan trọng: CTA buttons pop out từ background
- Tạo depth: Multiple layers tạo cảm giác 3D tự nhiên
- Guide attention: Người dùng biết ngay đâu là focus chính

#### E. Continuation (Nguyên lý liên tục)

**Khái niệm**: Mắt người tự nhiên đi theo các đường thẳng, đường cong mượt mà.

**Áp dụng trong ứng dụng**:

| Component             | Ứng dụng Continuation                 |
| --------------------- | ------------------------------------- |
| **MirroredStat bars** | Progress bars chạy từ trái sang phải  |
| **Timeline reviews**  | Đường thẳng đứng nối các review       |
| **Navigation bar**    | 4 icons xếp hàng ngang đều            |
| **DNA grid**          | 6 stats xếp 3 cột đều đặn             |

**Ví dụ cụ thể**:

```tsx
// Mirrored stat bars tạo visual flow so sánh 2 người chơi
<div className="flex justify-between items-center">
  <div className="w-16 h-1.5 bg-blue-200 rounded-full overflow-hidden">
    <div className="h-full bg-blue-500" style={{ width: `${userPercent}%` }} />
  </div>
  <span className="text-slate-500">Sức bền</span>
  <div className="w-16 h-1.5 bg-rose-200 rounded-full overflow-hidden">
    <div className="h-full bg-rose-500" style={{ width: `${opponentPercent}%` }} />
  </div>
</div>
```

**Tại sao chọn Continuation?**

- So sánh trực quan: Progress bars song song dễ so sánh
- Flow tự nhiên: Mắt di chuyển mượt theo hướng đã định
- Rhythm: Các element đều đặn tạo nhịp điệu thị giác

#### F. Focal Point (Điểm nhấn)

**Khái niệm**: Element khác biệt sẽ thu hút sự chú ý đầu tiên.

**Áp dụng trong ứng dụng**:

| Màn hình    | Focal Point           | Cách tạo nổi bật                                     |
| ----------- | --------------------- | ---------------------------------------------------- |
| **Match**   | Countdown timer       | Màu động (blue->amber->rose), font-black, size lớn   |
| **Arena**   | CTA "Xin Đấu"         | bg-blue-600, shadow, italic uppercase                |
| **Profile** | Avatar + Name         | Size lớn nhất, font-black                            |
| **Modal**   | Primary action button | Màu blue-600, shadow-lg                              |

**Ví dụ cụ thể**:

```tsx
// Countdown timer là focal point với nhiều yếu tố nổi bật
<div className={`p-4 rounded-2xl border-2 shadow-lg ${urgencyStyles[urgency]}`}>
  <span className="text-2xl font-black font-mono tracking-tight">
    {formatTime(timeLeft)}
  </span>
</div>
```

**Tại sao chọn Focal Point?**

- Guide action: Người dùng biết ngay phải làm gì
- Information hierarchy: Quan trọng nhất -> nhìn thấy đầu tiên
- Reduce decision fatigue: Không cần tìm kiếm action chính

---

## 3. Color (Màu sắc)

### 3.1. Khái niệm

Màu sắc đóng vai trò quan trọng trong UX:

- Tạo cảm xúc và mood cho ứng dụng
- Dẫn hướng chú ý người dùng
- Phân cấp thông tin (information hierarchy)
- Truyền tải ý nghĩa ngữ nghĩa (semantic meaning)

### 3.2. Lựa chọn của ứng dụng

#### A. Color Palette chính

Ứng dụng sử dụng **Light Theme** với bảng màu ngữ nghĩa rõ ràng:

| Vai trò      | Màu        | Hex     | Tailwind Class | Ý nghĩa                        |
| ------------ | ---------- | ------- | -------------- | ------------------------------ |
| **Primary**  | Xanh dương | #2563EB | `blue-600`     | Hành động chính, active states |
| **Opponent** | Hồng đỏ    | #F43F5E | `rose-500`     | Đối thủ, cảnh báo, thua        |
| **Accent**   | Cam vàng   | #F59E0B | `amber-500`    | Rating, xếp hạng, cảnh báo nhẹ |
| **Success**  | Xanh lá    | #16A34A | `green-600`    | Xác nhận, thắng, verified      |
| **Warning**  | Cam vàng   | #F59E0B | `amber-500`    | Countdown warning (30 phút)    |
| **Error**    | Đỏ đậm     | #E11D48 | `rose-600`     | Khẩn cấp (15 phút), incidents  |

**Tại sao chọn bảng màu này?**

1. **Blue (Primary)**:
   - Tâm lý học: Xanh dương tạo cảm giác tin cậy, an toàn, chuyên nghiệp
   - Ứng dụng thể thao cần sự tin tưởng khi ghép cặp người lạ
   - Blue không gây mệt mắt khi sử dụng lâu

2. **Rose (Opponent/Danger)**:
   - Tâm lý học: Đỏ/hồng tạo cảm giác cạnh tranh, năng lượng, khẩn cấp
   - Phù hợp để đại diện đối thủ trong context thể thao cạnh tranh
   - Contrast rõ với blue, dễ phân biệt "tôi" vs "đối thủ"

3. **Green (Success)**:
   - Universal: Xanh lá = thành công, an toàn trong hầu hết văn hóa
   - Dùng cho: Thắng, verified badges, confirmed matches

4. **Amber (Warning)**:
   - Tâm lý học: Cam/vàng = chú ý, thận trọng (không khẩn cấp như đỏ)
   - Dùng cho rating stars, countdown 30 phút, xếp hạng

#### B. Background Hierarchy (Phân cấp nền)

```
Level 0 (Page):    #F8FAFC (slate-50)  - Nền trang chính
Level 1 (Card):    #FFFFFF (white)     - Cards, sections nổi
Level 2 (Nested):  #F1F5F9 (slate-100) - Input backgrounds
Level 3 (Field):   #E2E8F0 (slate-200) - Form fields
```

**Tại sao chọn hierarchy này?**

- **Depth perception**: Các level khác nhau tạo cảm giác 3D
- **Content focus**: White cards nổi bật trên nền slate-50
- **Eye comfort**: Light theme với contrast vừa phải không gây mệt mắt

#### C. Text Hierarchy (Phân cấp chữ)

| Level         | Màu       | Hex     | Sử dụng                   |
| ------------- | --------- | ------- | ------------------------- |
| **Primary**   | Slate 900 | #0F172A | Headings, data quan trọng |
| **Secondary** | Slate 600 | #475569 | Body text, descriptions   |
| **Tertiary**  | Slate 400 | #94A3B8 | Captions, hints           |
| **Disabled**  | Slate 300 | #CBD5E1 | Inactive elements         |

**Tại sao chọn Slate color scale?**

- **Neutral nhưng không lạnh**: Slate có hint of blue, ấm hơn gray thuần
- **Nhiều shade**: 9 shades từ 50-900 cho flexibility
- **Consistent với Primary blue**: Slate và Blue cùng họ lạnh, hài hòa

#### D. Dynamic Color States (Trạng thái màu động)

Ứng dụng sử dụng màu động theo ngữ cảnh, đặc biệt trong **Countdown Timer**:

| Trạng thái      | Thời gian    | Background | Icon/Text   | Ý nghĩa       |
| --------------- | ------------ | ---------- | ----------- | ------------- |
| **Normal**      | 30-60 phút   | `blue-50`  | `blue-600`  | Bình thường   |
| **Warning**     | 15-30 phút   | `amber-50` | `amber-600` | Cần chuẩn bị  |
| **Urgent**      | 0-15 phút    | `rose-50`  | `rose-600`  | Khẩn cấp      |
| **In Progress** | Đang diễn ra | `green-50` | `green-600` | Trận đang đấu |

**Ví dụ code**:

```tsx
const getUrgencyColor = (minutes: number) => {
  if (minutes <= 15) return 'rose'   // Khẩn cấp
  if (minutes <= 30) return 'amber'  // Cảnh báo
  return 'blue'                      // Bình thường
}
```

**Tại sao chọn Dynamic States?**

- **Progressive disclosure**: Màu thay đổi dần theo urgency
- **No surprise**: Người dùng được "warn" trước khi urgent
- **Action-oriented**: Màu rose kích thích hành động nhanh

#### E. Color Scheme Type: Triadic với Neutral Base

```
Primary:    Blue (#2563EB)
Secondary:  Rose (#F43F5E)
Accent:     Amber (#F59E0B)
```

Ba màu này tạo thành **Triadic scheme** (cách đều 120 độ trên color wheel), với **Slate** làm neutral base.

**Tại sao chọn Triadic?**

- **Visual interest**: Ba màu tạo sự phong phú nhưng không rối
- **Clear semantics**: Mỗi màu có ý nghĩa riêng, không nhầm lẫn
- **Sports aesthetic**: Màu năng động, cạnh tranh phù hợp app thể thao

---

## 4. Typography (Kiểu chữ)

### 4.1. Khái niệm

Typography đóng vai trò quyết định trong UX:

- Quyết định khả năng đọc (readability)
- Tạo thứ bậc thông tin (hierarchy)
- Thể hiện tính cách thương hiệu (brand personality)
- Ảnh hưởng đến tốc độ xử lý thông tin

### 4.2. Lựa chọn của ứng dụng

#### A. Font Families

**1. Primary Font: System Sans-Serif Stack**

```css
font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto",
             "Oxygen", "Ubuntu", "Cantarell", "Fira Sans", "Droid Sans",
             "Helvetica Neue", sans-serif;
```

**Tại sao chọn System Fonts?**

| Ưu điểm         | Giải thích                                                         |
| --------------- | ------------------------------------------------------------------ |
| **Performance** | Không cần download font, load ngay lập tức                         |
| **Native feel** | Font quen thuộc với từng OS (SF Pro trên iOS, Roboto trên Android) |
| **Legibility**  | System fonts được tối ưu cho màn hình của device                   |
| **Consistency** | Người dùng đã quen đọc font này                                    |

**2. Monospace Font: Code/Stats Display**

```css
font-family: source-code-pro, Menlo, Monaco, Consolas, "Courier New", monospace;
```

**Sử dụng cho**:

- ELO ratings (1847, 1623)
- Countdown timer (00:45:30)
- Timestamps
- Số liệu thống kê

**Tại sao dùng Monospace cho số?**

- **Alignment**: Mỗi ký tự cùng width, số thẳng hàng đẹp
- **Readability**: Dễ đọc nhanh các con số
- **Technical feel**: Phù hợp với data/stats

#### B. Sans-Serif vs Serif

Ứng dụng chọn **100% Sans-Serif**, không dùng Serif.

**So sánh**:

| Đặc điểm          | Serif                   | Sans-Serif        |
| ----------------- | ----------------------- | ----------------- |
| Có chân           | Có                      | Không             |
| Cảm giác          | Cổ điển, học thuật      | Hiện đại, sạch sẽ |
| Phù hợp           | Sách, báo, nội dung dài | UI, App, Website  |
| Đọc trên màn hình | Khó hơn ở size nhỏ      | Dễ hơn ở mọi size |

**Tại sao chọn Sans-Serif?**

1. **Mobile-first**: Sans-serif render tốt hơn trên màn hình nhỏ
2. **Modern aesthetic**: Phù hợp với app thể thao trẻ trung
3. **Legibility**: Không có serifs gây nhiễu ở font size nhỏ
4. **Industry standard**: 90% mobile apps dùng sans-serif

#### C. Type Scale (Thang kích thước chữ)

```
text-xs:   8-9px   - Labels siêu nhỏ, DNA badges
text-sm:   10-11px - Labels, secondary info
text-base: 12-13px - Body text, buttons
text-lg:   14-16px - Subheadings
text-xl:   18-20px - Section titles
text-2xl:  24px    - Page titles
text-3xl:  30px    - Hero player names
```

**Tại sao chọn scale này?**

- **Mobile-optimized**: Size nhỏ hơn desktop vì màn hình gần mắt hơn
- **Clear hierarchy**: Mỗi level cách nhau ~2-4px, đủ phân biệt
- **Touch-friendly**: Button text (12-13px) đủ lớn để tap

#### D. Font Weights

| Weight | Class           | Sử dụng                              |
| ------ | --------------- | ------------------------------------ |
| 400    | `font-normal`   | Body text, descriptions              |
| 500    | `font-medium`   | Labels, slightly emphasized          |
| 600    | `font-semibold` | Subheadings                          |
| 700    | `font-bold`     | Important text, secondary headings   |
| 900    | `font-black`    | Primary headings, CTAs, player names |

**Tại sao dùng nhiều weight?**

- **Visual hierarchy**: Weight khác nhau = importance khác nhau
- **No need for more fonts**: Một font với nhiều weights đủ đa dạng
- **Performance**: Chỉ load weights cần thiết

#### E. Typography Patterns đặc biệt

**1. Sports/Competition Heading Style**

```tsx
// Hero heading - Thể hiện tinh thần thể thao
<h1 className="text-2xl font-black italic uppercase tracking-tighter">
  TRẬN ĐẤU
</h1>
```

| Property           | Value             | Lý do               |
| ------------------ | ----------------- | ------------------- |
| `font-black`       | 900 weight        | Mạnh mẽ, impact     |
| `italic`           | Nghiêng           | Năng động, movement |
| `uppercase`        | Chữ in hoa        | Cạnh tranh, sports  |
| `tracking-tighter` | Letter-spacing âm | Compact, bold look  |

**Tại sao chọn style này?**

- **Sports aesthetic**: Giống typography của ESPN, Nike, các brand thể thao
- **Competitive vibe**: Uppercase + bold = intensity, competition
- **Brand identity**: Tạo personality riêng cho app

**2. Section Label Style**

```tsx
// Section headers
<h3 className="text-xs font-bold uppercase tracking-widest text-slate-500">
  CHỈ SỐ NĂNG LỰC
</h3>
```

| Property          | Value              | Lý do                               |
| ----------------- | ------------------ | ----------------------------------- |
| `text-xs`         | 10-11px            | Nhỏ vì là label, không phải content |
| `uppercase`       | Chữ in hoa         | Formal, section marker              |
| `tracking-widest` | Letter-spacing lớn | Airy, dễ đọc dù size nhỏ            |
| `text-slate-500`  | Màu nhạt           | Secondary importance                |

**3. Mono Data Style**

```tsx
// Số liệu, countdown
<span className="font-mono text-2xl font-black tracking-tight">1847</span>
```

**Tại sao dùng style này cho data?**

- `font-mono`: Số thẳng hàng, dễ so sánh
- `tracking-tight`: Compact, technical feel
- `font-black`: Nổi bật, quan trọng

#### F. Typography Hierarchy tổng hợp

```
Level 1: Hero/Title     - text-2xl/3xl, font-black, italic, uppercase
Level 2: Section Title  - text-xl, font-bold
Level 3: Card Heading   - text-lg, font-black
Level 4: Label          - text-xs, font-bold, uppercase, tracking-widest
Level 5: Body           - text-sm, font-normal
Level 6: Caption        - text-[10px], font-mono, text-slate-400
```

**Nguyên tắc**: Chỉ dùng **2 font families** (system sans-serif + monospace) nhưng tạo ra **6 levels hierarchy** thông qua size, weight, style, và color.

---

## Tổng kết

| Yếu tố           | Lựa chọn chính                                                                  | Lý do cốt lõi                                                          |
| ---------------- | ------------------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| **Layout Ratio** | 3-tier vertical (8/80/12%), Golden ratio cho cards, 8px grid                    | Mobile-first, thumb-zone friendly, Golden ratio tạo cân đối tự nhiên   |
| **Gestalt**      | Proximity, Similarity, Enclosure, Figure-Ground, Continuation, Focal Point      | Giúp não hiểu layout bản năng, giảm cognitive load                     |
| **Color**        | Light theme, Blue primary, Rose opponent, Triadic scheme                        | Blue = tin cậy, Rose = cạnh tranh, Dynamic states theo urgency         |
| **Typography**   | System sans-serif, font-black italic uppercase cho headings, monospace cho data | Performance, modern aesthetic, sports personality                      |

Tất cả 4 yếu tố này kết hợp tạo nên một hệ thống thiết kế nhất quán, hiện đại, và tối ưu cho trải nghiệm người dùng trên mobile trong context ứng dụng thể thao cạnh tranh.
