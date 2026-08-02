# 國賓影城 Ambassador — Design System

A dark, cinema-first mobile design system for **國賓影城 (Ambassador Theatres)**, a
Taiwanese cinema chain. The system covers one product: the **訂票 mobile app** — a
ticket-buying flow that runs film discovery → showtime → seat → ticket type →
payment → digital ticket.

Everything here is extracted from a single source of truth. No values were rounded,
snapped to a grid, or borrowed from a public component library.

## Source

| What | Where |
| --- | --- |
| Figma file | `國賓Design_System.fig` — attached to this project as a mounted read-only file. One page (`Page 1`), one section (`elment`), node `1:44`. |
| Raw extraction | `figma-src/fig-tokens.css` (12 Figma Variables) and `figma-src/fig-typography.css` (the file defines **no** named text or effect styles). |
| Bitmaps | `assets/` — the AMBASSADOR wordmark, the sample film poster and the ticket barcode, copied byte-for-byte out of the file. |
| Vectors | `assets/icons/*.svg`, inlined into `components/icons/Icon.jsx`. |

No public Ambassador brand assets were used. If you have the real logo files, fonts
or a live codebase, add them — see **Open questions** at the bottom.

---

## CONTENT FUNDAMENTALS

**Language.** Traditional Chinese (zh-Hant, Taiwan) throughout the UI. Latin text
appears only for film titles (`Queer`, `QUEER`), numerals, currency and dates.

**Register.** Terse and functional. Labels are two to four characters and are almost
always nouns or bare verbs: 座位, 票種, 餐點, 明細, 訂票, 首頁, 我的票券, 會員設定.
Nothing is a sentence. There is no first or second person anywhere in the file — the
UI never says "你的" or "我的訂單"; the one possessive that exists, **我的票券**, is a
navigation label, not a voice.

**Instructional copy** uses the polite imperative 請 + verb: 請輸入電影名稱, 請輸入信用卡卡號,
請輸入手機條碼或自然人憑證. Selection headings use 選擇 + noun: 選擇影城, 選擇日期,
選擇版本, 選擇場次.

**Actions** name the outcome, not the interaction: 立即訂位 (not "開始"), 下一步,
信用卡付款, 取消付款. Never "確認", never "送出".

**Data formatting** is fixed:
* Date + time — `2025/04/11 20:00(五)`, weekday in parentheses, no space before it.
* Short date on a chip — `4/10` over `當日` / `星期六`.
* Auditorium — `1廳 145席`, no space before 廳 or 席.
* Seat — `2 排 4 號`, spaces **around** the numerals.
* Money — `$ 300`, with a space after the sign.
* Runtime — `1時40分`. Certification — `普遍級(G)`, half-width parentheses.

**No emoji, ever.** No exclamation marks. No marketing adjectives. Mixed
Chinese/Latin runs get no manual spacing — the type does the work.

---

## VISUAL FOUNDATIONS

### Mood
Near-black cinema interior. Everything is a plane of very dark blue-black with a
single saturated cyan for "this is selected" and a single magenta for "this commits".
The film poster is the only colour on most screens; the UI deliberately recedes.

### Colour
| Role | Token | Value |
| --- | --- | --- |
| App background | `--surface-app` | `#171626` |
| Card / raised plane | `--surface-card` | `#222432` |
| Counter tile | `--surface-control` | `#242846` |
| Commit action | `--brand` | `#E40062` |
| Selection / interactive | `--accent` | `#04B1D4` |
| Text strong / default / muted / disabled | `--text-*` | `#FFFFFF` / `#D1D1D4` / `#8E8E93` / `#515155` |

Two accents, and they never swap jobs. **Magenta commits** (立即訂位, 下一步 once it is
enabled, the ticket count once it is non-zero). **Cyan selects** (a chosen date,
format, showtime, seat, invoice option; the active tab; every section heading in the
booking sheet). A screen shows at most one magenta element.

> The source's own swatch board labels the cyan chip **#0473D4**, but every fill in the
> file is **#04B1D4**. The fills win; the label is a typo in the source.

### Type
Noto Sans TC is the interface face; Open Sans carries Latin film titles; Roboto sets
dates, times and prices. The scale is short: **48 / 32 / 24 / 20 / 16 / 14**, and
nothing sits between those steps. Line-heights are only 1.0 (buttons, chips), 1.2
(tags, two-line chips) and 1.5 (body, nav labels). Tracking is 0 by default, 0.02em on
body copy and 0.04em on section headings and nav titles. Weight is binary — 400 or 700
— with a single 500 on one seat tag.

### Space and frame
A 393pt phone, a 20px gutter, a 353px content column that almost every component
inherits as its width. The scale is 4 / 5 / 8 / 10 / 12 / 16 / 20 / 24 / 28 / 36 / 40 /
48 / 60 / 80 — note the **5** and **10**, which are used verbatim and must not be
snapped to 4 or 8.

### Corners
2px (seat body), 5px (buttons, fields, chips, showtime and date tiles), 10px (counter
tiles, nav tiles, movie card, the booking sheet's top corners), 50px (ticket-type row),
100px (tags). Nothing in between.

### Borders, shadows, transparency
There are **no CSS borders** in this system. Every outline is an **inset ring**:
`inset 0 0 0 1px` at rest, `inset 0 0 0 2px` when selected — so turning something on
never shifts a pixel of layout. There is exactly **one** drop shadow in the source
(`rgba(0,0,0,.25)`), reserved for the bottom sheet lifting off the screen. Transparency
appears twice: a 50% scrim behind the sheet, and a `blur(40px)` backdrop on the movie
ticket's lower half. Cards have **no** shadow and **no** border — they are simply a
lighter plane.

### Imagery
Full-bleed posters, `cover`-cropped, never tinted, never gradient-masked, never with
text on top. The poster block on a MovieCard is a fixed 212px tall. Colour temperature
comes from the artwork alone; the UI adds none.

### Motion, hover, press
The source file specifies no motion. The convention this system adopts and documents:
* **Press** — `filter: brightness(.88)` for 150ms on solid fills; no scale, no bounce.
* **Selection** — an instant ring + colour swap, no transition; selection is a state, not an animation.
* **Sheet** — slide up from the bottom edge, 240ms, `cubic-bezier(.2,0,0,1)`.
* There are **no hover states** — this is a touch product. Desktop recreations may
  reuse the press treatment on hover, but nothing else.

### Layout rules
AppHeader (96px, includes the 48px iOS status-bar inset) is pinned to the top;
TabBar (96px) is pinned to the bottom on top-level screens and **hidden inside the
booking flow**; the action Button is pinned above the safe area with 16px above and
28px below. Only one Button per screen.

---

## ICONOGRAPHY

The file uses **line icons on a 24px frame with a 1–2px stroke**, plus four instances of
library components (Phosphor and a Streamline-style "Math / Sign" and "eCommerce" set).
There is no icon font, no sprite sheet and no PNG icon in the file.

* **Exported vectors** — `home`, `tickets-back` / `tickets-front` (the two stacked
  layers of the 我的票券 glyph), `search`, `heart`, `brand-ticket` (the app bar's ticket
  mark), `chevron`, `seatmap-screen` (the cyan screen arc) and the two location marks
  `pin` (20px, teardrop + inner circle) and `pin-small` (13px, teardrop + circle + base)
  are exported as SVG in `assets/icons/` and inlined into `components/icons/Icon.jsx`.
  The multi-path pins are composed with the same nesting offsets the file uses. They
  paint with `currentColor`, so one glyph serves grey, white and cyan states.
* **Redrawn** — `PlusIcon`, `MinusIcon`, `TicketIcon` and `QuestionIcon` are the four
  library icons the file imports. Their vector geometry did not survive extraction
  (the .fig stores them as unresolved library references), so each is redrawn to the
  exact bounding boxes the file records. **Flagged for review.**
* **The member glyph** in the TabBar is assembled from three vectors in the source; only
  one survived export, so `TabBar` draws the ring + head + shoulders to the file's
  measured geometry. **Flagged for review.**
* **No emoji and no Unicode pictographs** are used as icons anywhere.
* The AMBASSADOR wordmark is a bitmap (`assets/logo-ambassador-wordmark.png`, white
  artwork on transparency, 1200x1200). It is the file's own artwork — nothing was
  redrawn or reconstructed. Use it on dark surfaces only.

---

## Components (24 families, matching the source inventory)

`components/core/`
* **Button** — 下一步. Five variants: book / next / disabled / credit / cancel.
* **Tag** — 標籤. Outlined metadata pill (certification, runtime, seat).
* **StepProgress** — 流程. The 座位 / 票種 / 餐點 / 明細 rail.
* **SectionTabs** — 條列. 現正熱映 / 即將上映 / 國賓60 / 場次查詢.

`components/forms/`
* **FieldBox** — box. Search, cinema picker and text inputs in one shell.
* **SpinBox** — spin box. Quantity control, cyan or grey add-only.
* **CountBadge** — 票數. 40x40 counter tile.
* **InvoiceOptions** — 發票. 捐贈 / 歸戶 / 紙本.

`components/booking/`
* **DateChip** — 日期. 78x78 date tile.
* **FormatChip** — 版本. 數位 / D-Box.
* **ShowtimeChip** — 場次. Time over auditorium.
* **TicketTypeRow** — 票種卡片. Count, name, price, quantity control.
* **Seat** — Seat. Two sizes x three states.
* **SeatMap** — 電影座位. Screen arc plus the seat grid.
* **BookingSheet** — 彈跳視窗. The bottom sheet.

`components/navigation/`
* **AppHeader** — header. home / detail / booking.
* **TabBar** — footer. 首頁 / 我的票券 / 會員設定.

`components/media/`
* **MovieCard** — card/movie. Poster tile.
* **TicketStub** — 票根. Lanyard badge with a punched hanger slot.
* **MovieTicket** — 電影票. Scannable ticket with barcode.

`components/icons/`
* **TicketIcon** — eCommerce / Ticket.
* **QuestionIcon** — Icons/Phosphor/Security/Question.
* **PlusIcon** — Math / Sign - Plus.
* **MinusIcon** — Math / Sign - Minus.

### Intentional additions
* **Icon** — a thin wrapper over the SVG glyphs exported from the file. The source has
  no icon component; this exists so a glyph can be requested by name and inherit colour.

Nothing else was added. Toast, Avatar, Tabs, Modal, Accordion and friends are **not**
part of this system because the source does not define them.

---

## Index

| Path | What |
| --- | --- |
| `styles.css` | Global CSS entry point — imports only. Link this one file. |
| `tokens/` | `colors` · `typography` · `spacing` · `radii` · `elevation` · `layout` · `fonts` · `base` |
| `figma-src/` | Generated straight from the .fig: `fig-tokens.css`, `fig-typography.css` |
| `components/` | `core/` · `forms/` · `booking/` · `navigation/` · `media/` · `icons/` |
| `ui_kits/mobile-app/` | The click-through 訂票 app — `index.html`, `screens.jsx`, `README.md` |
| `templates/mobile-screen/` | Starting template: 393pt app screen (app bar, content, tab bar) |
| `templates/booking-step/` | Starting template: a 訂票 flow step (progress rail, seat map, action bar) |
| `guidelines/` | 15 foundation specimen cards (Colors, Type, Spacing, Brand) |
| `assets/` | Wordmark, poster, barcode, `icons/`, `icons.css` |
| `thumbnail.html` | Homepage tile |
| `SKILL.md` | Agent Skills entry point |

---

## Open questions / caveats

1. **Fonts.** Noto Sans TC, Noto Sans, Open Sans and Roboto load from Google Fonts. The
   file also uses **SF Pro Text** five times (iOS chrome mock-ups); that face is not
   redistributable, so `--font-system` resolves to the platform UI font. If Ambassador
   licenses a display face for the wordmark, send it.
2. **Four library icons and the member glyph** are redraws — see ICONOGRAPHY. Send the
   original SVGs and they can be swapped in verbatim.
3. **No text styles or effect styles** are defined in the source file, so
   `figma-src/fig-typography.css` is empty and the type scale above was derived from the
   per-layer values.
4. **餐點** is a stop on the progress rail with no screen behind it, and **會員設定** is a
   tab with no screen behind it. Both are left blank rather than invented.
5. The file contains **one** film (Queer) and **one** cinema (台北長春國賓影城). All sample
   data in the UI kit uses those.
