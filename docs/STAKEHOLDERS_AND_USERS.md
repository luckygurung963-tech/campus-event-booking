# Stakeholders and Target Users

**Author:** uparkoti-collab
**Related issues:** #6 / #18 Identify stakeholders and target users
**Status:** Draft prepared with AI assistance (Claude). The author must read it, change it to match what the team really discussed, and make it their own before merging. AI use is recorded in `docs/AI_USE_LOG.md`.

## 1. Stakeholders
| Stakeholder | Interest | Influence | What they need from the site |
|---|---|---|---|
| Students | Find and book events | High | Clear event list, quick booking, easy cancelling |
| Event organisers (societies, careers, sports) | Fill events without overbooking | High | Capacity limits, knowing who is coming |
| Students' Union / university | Safe, well-attended events | Medium | Accurate numbers, safe handling of student data |
| Module tutors and markers | Assess the project | High | Working artefact, professional GitHub practice, report |
| Project team (Lucky, Sujit, Rakshya) | Deliver a good project | High | Clear roles, a shared board, working code |

## 2. Target users
**Primary:** university students aged 18 and over, using a phone or a laptop, who want to find things to do on campus.
**Secondary:** event organisers who need to see how full their events are (planned for a later version).

## 3. Personas
### Aisha, first-year student
- Wants to meet people and does not know what is on.
- Uses her phone between lectures.
- **Needs:** a short list she can filter by category, and a booking form that takes under a minute.
- **Frustration:** finding events in many WhatsApp groups.

### Marcus, final-year student
- Has little free time and wants the careers fair and workshops.
- **Needs:** to filter by date, see seats left, and cancel quickly if his timetable changes.
- **Frustration:** turning up and finding the event full.

### Priya, society organiser (future user)
- Runs the South Asian Society and the Diwali event.
- **Needs:** a capacity limit and a list of who booked.
- **Frustration:** counting sign-ups by hand.

## 4. User needs mapped to features
| Need | Feature in the site | Page |
|---|---|---|
| See what is on | Event cards with date, venue, price, seats left | Home, Events |
| Find the right event | Search, category filter, from-date filter | Events |
| Know the details | Description, time, location, price | Event details |
| Reserve a place | Booking form with name, email, Student ID, tickets | Event details |
| Avoid full events | Seats left, "Event full" state | Cards, details |
| Change my mind | Cancel booking | Event details, My bookings |
| Remember what I booked | List of bookings with status | My bookings |

## 5. Accessibility and inclusion needs
- Keyboard-only users and screen reader users: skip link, labelled fields, clear headings.
- Low-vision users: strong contrast, large text, visible focus outline.
- Students on slow phones or data: light pages with no images or frameworks.
- Students from many cultures: the event list includes Christmas and Diwali events and a Cultural Night.
