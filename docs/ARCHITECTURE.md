# System Architecture and Navigation

**Author:** luckygurung963-tech (Lucky Gurung)
**Related issues:** #9 Design system architecture and navigation
**Status:** Draft prepared with AI assistance (Claude). The author must read it, check it against the code and make it their own before merging.

## 1. Overview
The site is a static web application: HTML pages, one CSS file and plain JavaScript. There is no server. The browser runs everything and keeps bookings in `localStorage`.

```mermaid
flowchart LR
  U[Student in browser] --> P[HTML pages]
  P --> S[Page scripts]
  S --> L[store.js: rules and helpers]
  L --> D[data.js: events]
  L --> LS[(localStorage: bookings and last user)]
```

## 2. Site map and navigation
Every page has the same top bar: **Home**, **Events**, **My bookings**.

```mermaid
flowchart TD
  H[index.html Home] --> E[events.html Events]
  H --> B[bookings.html My bookings]
  E --> D[event.html?id=N Event details and booking]
  H --> D
  D --> E
  D --> B
  B --> D
```

| Page | Purpose | Script | Key IDs |
|---|---|---|---|
| `index.html` | Welcome, next 3 events, how it works | `js/index.js` | `soon` |
| `events.html` | All events with search and filters | `js/events.js` | `q`, `cat`, `from`, `clear`, `count`, `list` |
| `event.html` | One event, booking form or booking status | `js/event.js` | `detail`, `msg`, `bookForm`, `cancelBtn` |
| `bookings.html` | The browser's bookings, cancel button | `js/bookings.js` | `rows`, `msg` |

Script load order on every page: `data.js`, then `store.js`, then the page script. Page scripts use functions from `store.js`, so the order matters.

## 3. Layers
| Layer | Files | Job |
|---|---|---|
| Presentation | `*.html`, `css/style.css` | Layout, colours, accessibility |
| Page logic | `js/index.js`, `events.js`, `event.js`, `bookings.js` | Read the page, call the rules, update the page |
| Business rules | `js/store.js` | Validation, seat counting, booking and cancelling |
| Data | `js/data.js`, `localStorage` | Sample events and saved bookings |

## 4. Data model
**Event** (in `data.js`): `id`, `title`, `category`, `venue`, `date`, `time`, `capacity`, `baseBooked`, `price`, `description`.
**Booking** (in `localStorage` key `ceb_bookings_v1`): `id`, `eventId`, `name`, `email`, `studentId`, `tickets`, `status` (`confirmed` or `cancelled`), `bookedAt`.
**Last user** (key `ceb_user_v1`): `name`, `email`, `studentId`, used to pre-fill the form.

Seats taken = `baseBooked` + tickets of confirmed bookings. Seats left = `capacity` minus seats taken, never below 0.

## 5. Booking rules (in `store.js`, function `bookEvent`)
| Rule | Message shown |
|---|---|
| Event exists | Event not found. |
| Name is 2 to 100 characters | Enter your full name (2 to 100 characters). |
| Email looks valid | Enter a valid email address. |
| Student ID is 5 to 12 letters or numbers | Enter a valid Student ID (5 to 12 letters or numbers). |
| Tickets between 1 and 4 | You can book between 1 and 4 tickets. |
| Event is not in the past | This event has already taken place. |
| No second booking with the same email | You have already booked this event with that email. |
| Seats are left | Sorry, this event is full. |
| Tickets do not exceed seats left | Only N seat(s) left. Choose fewer tickets. |

## 6. Booking sequence
```mermaid
sequenceDiagram
  actor S as Student
  participant F as event.html form
  participant J as event.js
  participant R as store.js
  participant L as localStorage
  S->>F: Fill in form, press Confirm booking
  F->>J: submit event
  J->>R: bookEvent(id, name, email, studentId, tickets)
  R->>R: Check every rule
  alt a rule fails
    R-->>J: ok false, error message
    J-->>S: Red error message
  else all rules pass
    R->>L: Save booking and last user
    R-->>J: ok true
    J-->>S: Booking confirmed, seats left updated
  end
```

## 7. Security, privacy and accessibility decisions
- **XSS:** all text from events and users is escaped with `esc()` before it is written into the page.
- **Privacy:** only name, email and Student ID are stored, only in the user's own browser. Nothing is sent anywhere.
- **Accessibility:** skip link, labelled inputs, visible focus outline, status messages in `aria-live` regions, status shown with text as well as colour.
- **Sustainability:** no images, frameworks or external requests, so pages are small and fast.

## 8. Limits and future architecture
Because data lives in each browser, two students cannot see each other's bookings and the seat count is not shared. A production version would use three tiers:

```mermaid
flowchart LR
  B[Browser] --> A[Server application]
  A --> DB[(Database)]
```

The booking rules in `store.js` would move to the server, and the database would enforce one booking per student per event and lock the seat count so two students cannot take the last seat. The earlier PHP and MySQL prototype in this project shows that design.
