# Functional and Non-Functional Requirements

**Author:** wanemraksha2-code
**Related issues:** Write functional and non-functional requirements
**Status:** Draft prepared with AI assistance (Claude). The author must read it, agree it with the team, and make it their own before merging. AI use is recorded in `docs/AI_USE_LOG.md`.

Priority uses MoSCoW: **M** must, **S** should, **C** could. Status shows what the current prototype does.

## 1. User stories
| ID | As a... | I want to... | So that... | Priority | Status |
|---|---|---|---|---|---|
| US1 | student | see upcoming events on the home page | I know what is on | M | Done |
| US2 | student | browse all events | I can pick one | M | Done |
| US3 | student | search and filter by category and date | I find events fast | S | Done |
| US4 | student | open an event page with full details | I can decide | M | Done |
| US5 | student | book places with my name, email, Student ID and tickets | my place is reserved | M | Done |
| US6 | student | be stopped from booking a full event | I am not misled | M | Done |
| US7 | student | see and cancel my bookings | I can change my plans and free the seat | M | Done |
| US8 | student | register and log in | I have my own account | S | Planned |
| US9 | organiser | create and manage events | students can find them | S | Planned |
| US10 | organiser | see who booked | I can run check-in | C | Future |
| US11 | any user | use the site with a keyboard, on a phone, with a screen reader | everyone can use it | S | Done (to verify) |

**Acceptance criteria example (US5):** Given an event with seats left, when I enter a valid name, email, Student ID and number of tickets and press Confirm booking, then I see "Booking confirmed. See you there!", the seats left drop by my tickets, and the booking appears on My bookings with status Confirmed.

## 2. Functional requirements
| ID | Requirement | Story | Test |
|---|---|---|---|
| FR1 | The home page shows the next 3 upcoming events. | US1 | T1 |
| FR2 | The events page lists all upcoming events in date order with the number found. | US2 | T4 |
| FR3 | Users can search by keyword in title, description or venue. | US3 | T5, T7 |
| FR4 | Users can filter by category and by a from-date, and clear the filters. | US3 | T6, T8, T9 |
| FR5 | Each event card shows category, title, date and time, venue, price (Free or £) and seats left. | US2 | T3 |
| FR6 | The event page shows description, date, time, location, price and seats left out of capacity. | US4 | T10 |
| FR7 | The booking form requires name (2 to 100 characters), a valid email, a Student ID (5 to 12 letters or numbers) and 1 to 4 tickets. | US5 | T11 to T15, T17 |
| FR8 | A booking is refused if the event is full or the tickets are more than the seats left. | US6 | T18, T19 |
| FR9 | A second booking for the same event with the same email is refused. | US5 | T20 |
| FR10 | A confirmed booking reduces seats left and is saved in the browser. | US5 | T16, T21 |
| FR11 | A user can cancel a booking; the seats are returned. | US7 | T22, T24 |
| FR12 | My bookings lists every booking with event, date, venue, status and a Cancel button for confirmed future bookings. | US7 | T23 |
| FR13 | An unknown event number shows "Event not found". | US4 | T27 |
| FR14 | (Planned) Users can register and log in. | US8 | |
| FR15 | (Planned) Organisers can create and cancel events. | US9 | |

## 3. Non-functional requirements
| ID | Area | Requirement | How we check |
|---|---|---|---|
| NFR1 | Security | All text from users and events is escaped before it is shown, so scripts cannot run (XSS). | T25 |
| NFR2 | Privacy | Only name, email and Student ID are stored, only in the user's own browser; nothing is sent to a server. | Code review of `store.js` |
| NFR3 | Accessibility | Skip link, labelled fields, visible focus, status shown with text as well as colour, `aria-live` messages. | T26, Lighthouse |
| NFR4 | Usability | Clear error messages; the form remembers the last name, email and Student ID. | T11 to T15 |
| NFR5 | Responsive design | Layout works from phone width to desktop with no sideways scrolling. | T28 |
| NFR6 | Performance | Pages are light (no images or frameworks) and load fast. | Lighthouse |
| NFR7 | Compatibility | Works in current Chrome, Brave, Edge, Firefox and Safari. | Manual check |
| NFR8 | Maintainability | Booking rules are in one file (`store.js`); pages use shared helpers; code is in Git with pull requests. | Code review |
| NFR9 | Sustainability | Small pages and no external requests reduce energy use. | Page size check |
| NFR10 | Reliability (limit) | Data lives in one browser, so bookings are not shared; a server version is future work. | Documented limit |

## 4. Assumptions and out of scope
- Students use their university email and Student ID.
- Out of scope: payments, email reminders, waiting lists, QR check-in, calendar sync.
