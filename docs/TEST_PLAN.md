# Test Plan

**Author:** wanemraksha2-code
**Related issues:** Test website functionality and fix bugs
**Status:** Draft prepared with AI assistance (Claude). The tester must run every test on the real site and fill in the results. Do not mark a test as Pass unless you did it.

## 1. How to test
1. Open the site in VS Code with **Live Server** (`127.0.0.1:5500`), or open `index.html` directly.
2. To start clean, open browser dev tools, go to **Application, Local Storage** and clear the site's data. Live Server and a file opened directly keep **separate** data.
3. Run each test in order. Write **Pass** or **Fail** and add a screenshot name. If a test fails, open a GitHub issue with the test number, steps and a screenshot, and link it in the Notes column.

**Test data:** name `Test Student`, email `test@student.ac.uk`, Student ID `RAV12345`.
**Event data (dates are relative to today):** 10 events; "Intro to Git & GitHub Workshop" has 1 seat left; "Hackathon: Sustainable Campus" is full; 4 events are in the Social category.

## 2. Test cases
| ID | Area | Steps | Expected result | Result | Notes / screenshot |
|---|---|---|---|---|---|
| T1 | Home | Open the home page | Hero, 3 upcoming events (Freshers Welcome Social, Intro to Git & GitHub Workshop, Christmas Party & Winter Social), How it works | | |
| T2 | Navigation | Click Home, Events, My bookings in the top bar | Each page opens; current page underlined in gold | | |
| T3 | Cards | Look at any card | Category, title, date and time, venue, price (Free or £) and seats left shown | | |
| T4 | Events | Open Events | "10 events found", cards in date order | | |
| T5 | Search | Type `git` | 1 event found: Intro to Git & GitHub Workshop | | |
| T6 | Filter | Choose category Social | 4 events found | | |
| T7 | Search | Type `zzzz` | "No events match your search." | | |
| T8 | Filter | Set From date to 20 days from today | Only events on or after that date shown | | |
| T9 | Filter | Press Clear filters | Search, category and date reset; 10 events found | | |
| T10 | Details | Click View details on any event | Title, description, date, time, location, price, seats left shown | | |
| T11 | Validation | Leave Full name empty, press Confirm booking | Red message about full name; no booking | | |
| T12 | Validation | Name `A` | Red message about name length | | |
| T13 | Validation | Email `abc` | Red message "valid email" | | |
| T14 | Validation | Student ID `12` | Red message about Student ID | | |
| T15 | Validation | Student ID `RAV-12345` (has a dash) | Red message about Student ID | | |
| T16 | Booking | Book Freshers Welcome Social with the test data, 1 ticket | Green "Booking confirmed. See you there!"; panel shows You are booked, Confirmed; seats left drops by 1 | | |
| T17 | Tickets | On Games Night, enter 5 tickets | Red message "between 1 and 4 tickets" | | |
| T18 | Last seat | Open Intro to Git & GitHub Workshop (1 seat left); enter 2 tickets | Red message "Only 1 seat(s) left" | | |
| T19 | Full | Book the Git workshop with 1 ticket, then open it again with a different email | Event shows full: "Event full / No seats left", no form | | |
| T20 | Duplicate | Book Games Night with test@student.ac.uk, then try again with the same email | Second booking refused: "already booked" | | |
| T21 | Persistence | Reload the page after a booking | Still shows You are booked; seats left unchanged | | |
| T22 | Cancel | On the event page press Cancel booking and confirm | "Your booking has been cancelled."; seats left rise again; form returns | | |
| T23 | My bookings | Open My bookings after two bookings | Both listed with event link, email, tickets, date, venue, status and Cancel button | | |
| T24 | Cancel | Press Cancel on My bookings and confirm | Status changes to Cancelled; button disappears | | |
| T25 | Security | Book with name `<script>alert(1)</script>` | Shown as plain text on My bookings; no popup | | |
| T26 | Accessibility | Use only Tab, Shift+Tab, Enter | Skip link appears; every link, button and field reachable; gold focus outline visible | | |
| T27 | Errors | Open `event.html?id=999` | "Event not found" with a link back | | |
| T28 | Responsive | Make the window phone width (about 375px) | Layout stays readable; details panel under the text; no sideways scrolling | | |
| T29 | Empty state | Clear local storage, open My bookings | "You have no bookings yet. Browse events." | | |
| T30 | Browsers | Repeat T1, T16 and T24 in a second browser | Same results | | |

## 3. Lighthouse check (optional but good evidence)
Run Lighthouse in Chrome dev tools on Home and Event details. Record Performance, Accessibility, Best Practices and SEO scores here: ______

## 4. Defect log
| Defect | Found in test | GitHub issue | Fixed by | Re-test result |
|---|---|---|---|---|
| | | | | |

## 5. Summary
Tests run: __  Passed: __  Failed: __  Defects fixed: __
Date and tester: __________
