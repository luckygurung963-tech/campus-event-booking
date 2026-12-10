# UI Design and Wireframes

**Author:** uparkoti-collab
**Related issues:** #19 Create website wireframes and UI design
**Status:** Draft prepared with AI assistance (Claude). The author must check it against the real pages in the browser, add screenshots, and make it their own before merging.

## 1. Design goals
- Clear and friendly for students.
- Easy to scan: one idea per card.
- Accessible: readable text, strong contrast, usable with the keyboard.
- Works on a phone and on a laptop.

## 2. Visual style (from `css/style.css`)
| Item | Value | Use |
|---|---|---|
| Brand purple | `#4A2F7C` | Top bar, main buttons, links |
| Dark purple | `#36215C` | Hero gradient, button hover |
| Gold | `#F2B632` | Brand accent, active menu underline, focus outline, gold button |
| Green | `#2E7D32` on `#E8F5E9` | Confirmed and success |
| Red | `#C62828` on `#FFEBEE` | Full, cancelled, errors |
| Background | `#F6F4FA` | Page background |
| Text | `#1D1A26` | Body text |
| Muted text | `#5D5870` | Dates, venues, captions |
| Font | System font stack (`system-ui`, Segoe UI, Roboto) | No download needed, so pages load fast |

**Components:** top bar with menu, hero banner, event card, badge (category, Full, Confirmed, Cancelled), buttons (primary, gold, outline, red, small), filter bar, form fields, message box (success or error), bookings table.

## 3. Wireframes
### 3.1 Home (`index.html`)
```
+----------------------------------------------------------+
| CampusEventBooking            Home  Events  My bookings  |
+----------------------------------------------------------+
|  [ HERO: purple gradient ]                               |
|  Find and book campus events                             |
|  [Browse events]  [My bookings]                          |
+----------------------------------------------------------+
|  Coming up soon                                          |
|  +------------+  +------------+  +------------+          |
|  | Social     |  | Workshop   |  | Social     |          |
|  | Title      |  | Title      |  | Title      |          |
|  | Date, time |  | Date, time |  | Date, time |          |
|  | Venue      |  | Venue      |  | Venue      |          |
|  | Free 1 left|  | ...        |  | ...        |          |
|  | [View det.]|  | [View det.]|  | [View det.]|          |
|  +------------+  +------------+  +------------+          |
|  How it works:  1 Browse   2 Book   3 Attend             |
+----------------------------------------------------------+
|                         Footer                           |
+----------------------------------------------------------+
```

### 3.2 Events (`events.html`)
```
+----------------------------------------------------------+
| Top bar                                                  |
+----------------------------------------------------------+
| All events                                               |
| +------------------------------------------------------+ |
| | Search [_____]  Category [All v]  From date [____]   | |
| |                                   [Clear filters]    | |
| +------------------------------------------------------+ |
| 10 events found                                          |
| [card] [card] [card]                                     |
| [card] [card] [card]   (grid wraps to 1 column on phone) |
+----------------------------------------------------------+
```

### 3.3 Event details (`event.html?id=N`)
```
+----------------------------------------------------------+
| Top bar                                                  |
+----------------------------------------------------------+
| [Category]                         +-------------------+ |
| Event title                        | Book your place   | |
| Description text                   | Full name [____]  | |
| ------------------------------     | Email     [____]  | |
| Date:      ...                     | Student ID[____]  | |
| Time:      ...                     | Tickets   [1 ]    | |
| Location:  ...                     | [Confirm booking] | |
| Price:     ...                     +-------------------+ |
| Seats left: 29 / 30                                      |
| <- Back to events                                        |
+----------------------------------------------------------+
Right panel changes: "You are booked" (Confirmed, Cancel),
"Event full", or "Booking closed" for past events.
On phone the panel moves below the details.
```

### 3.4 My bookings (`bookings.html`)
```
+----------------------------------------------------------+
| My bookings                                              |
| +--------+-----------+-------+-----------+--------+      |
| | Event  | Date      | Venue | Status    | Action |      |
| +--------+-----------+-------+-----------+--------+      |
| | Title  | Tue 15 Dec| Hall  | Confirmed | Cancel |      |
| +--------+-----------+-------+-----------+--------+      |
| Empty state: "You have no bookings yet. Browse events."  |
+----------------------------------------------------------+
```

## 4. User flow
```mermaid
flowchart LR
  A[Home] --> B[Events]
  B --> C[Filter or search]
  C --> D[Event details]
  D --> E{Seats left?}
  E -- yes --> F[Fill form, Confirm]
  F --> G[Booking confirmed]
  G --> H[My bookings]
  H --> I[Cancel if needed]
  E -- no --> J[Event full message]
```

## 5. Responsive behaviour
| Width | Change |
|---|---|
| Wide (above 800px) | Event details in two columns; card grid fits as many 300px columns as possible |
| Medium (under 800px) | Details panel moves under the description |
| Phone (under 600px) | Smaller top bar and hero text, menu links closer together |

## 6. Accessibility checklist (tick after checking in the browser)
- [ ] Skip to main content link appears when pressing Tab
- [ ] Every form field has a visible label
- [ ] Focus outline (gold) is visible on links, buttons and fields
- [ ] Whole site can be used with the keyboard only
- [ ] Status is shown with words as well as colour (Confirmed, Full, Cancelled)
- [ ] Error and success messages are announced (`aria-live`)
- [ ] Text contrast is at least 4.5 to 1 (check with a contrast checker or Lighthouse)
- [ ] Layout works at phone width with no sideways scrolling

## 7. Screenshots to add (evidence)
Add the screenshots to a folder `docs/screenshots/` and link them here: Home, Events with a filter applied, Event details with the form, Booking confirmed, My bookings, and a phone-width view.
