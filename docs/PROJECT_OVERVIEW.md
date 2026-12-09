# Project Overview: Problem and Objectives

**Author:** luckygurung963-tech (Lucky Gurung)
**Related issues:** #1 Define project problem and objectives
**Status:** Draft prepared with AI assistance (Claude). The author must read it, correct it and make it their own before merging. AI use is recorded in `docs/AI_USE_LOG.md`.

## 1. The problem
Campus events are advertised in many places: posters, WhatsApp groups and social media. Students cannot see everything in one place. Organisers cannot easily tell how many people are coming, so events can overbook or run half empty.

## 2. The solution
**Campus Event Booking** is a website where students can:
- browse upcoming events,
- search and filter them,
- book a place with a name, university email, Student ID and number of tickets,
- see and cancel their bookings.

The current version is a front-end prototype built with HTML, CSS and JavaScript. Bookings are stored in the browser (`localStorage`). A later version would add a server and database (see `docs/ARCHITECTURE.md`).

## 3. Objectives (SMART)
| # | Objective | Measure | Deadline |
|---|---|---|---|
| O1 | Students can browse all upcoming events on one site | Home and Events pages list every upcoming event | Sprint 1 |
| O2 | Students can find events quickly | Search, category and date filters work; tested in the test plan | Sprint 2 |
| O3 | Students can book and cancel a place | Booking form validates input, stops overbooking and double booking; cancel frees the seat | Sprint 2 |
| O4 | The site is usable by everyone | Keyboard-only use, labelled fields, visible focus, readable on a phone | Sprint 3 |
| O5 | The team works professionally | GitHub branches, pull requests with review, issues on a project board, test evidence | Whole project |

## 4. Scope
**In scope (current prototype):** home page, events page with filters, event details page with booking form, My bookings page, input validation, capacity and duplicate-booking checks, cancel booking.
**Planned next:** register and log in (browser-based), organiser page to create events.
**Out of scope (future work):** real server and database, payments, email reminders, waiting lists, QR check-in.

## 5. Team and roles
| Person | GitHub | Main area |
|---|---|---|
| Lucky Gurung | luckygurung963-tech | Back-end logic (data and booking rules), architecture |
| Sujit | uparkoti-collab | Front end: design, pages, wireframes |
| Rakshya | wanemraksha2-code | Testing, requirements, documentation |

## 6. Constraints and risks
| Risk | Effect | Mitigation |
|---|---|---|
| Data is only in one browser | Bookings are not shared between users | State this as a prototype limit; describe the server version as future work |
| Team member unavailable | Work is delayed | Small issues, pull request reviews, shared board |
| Scope grows | Deadline missed | New ideas become issues and wait for sprint planning |
| Mistakes in AI-generated code or text | Bugs or wrong claims | Every AI output is read, tested and edited by a person |
