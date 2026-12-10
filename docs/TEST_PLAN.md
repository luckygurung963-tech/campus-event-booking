# Test Plan

**Author:** wanemraksha2-code
**Related issues:** Test website functionality and fix bugs
**Status:** Manual testing completed. The initial test plan was prepared with AI assistance (Claude). All 30 test cases were executed, and the observed results and screenshot evidence were recorded. 29 tests passed and one partially passed.

## 1. How to test
1. Open the site in VS Code with **Live Server** (`127.0.0.1:5500`), or open `index.html` directly.
2. To start clean, open browser dev tools, go to **Application, Local Storage** and clear the site's data. Live Server and a file opened directly keep **separate** data.
3. Run each test in order. Write **Pass** or **Fail** and add a screenshot name. If a test fails, open a GitHub issue with the test number, steps and a screenshot, and link it in the Notes column.

**Test data:** name `Test Student`, email `test@student.ac.uk`, Student ID `RAV12345`.
**Event data (dates are relative to today):** 10 events; "Intro to Git & GitHub Workshop" has 1 seat left; "Hackathon: Sustainable Campus" is full; 4 events are in the Social category.

## 2. Test cases
| ID | Area | Steps | Expected result | Result | Notes / screenshot |
|---|---|---|---|---|---|
| T1 | Home | Open the home page | Hero, 3 upcoming events (Freshers Welcome Social, Intro to Git & GitHub Workshop, Christmas Party & Winter Social), How it works | Pass | All required home page content displayed correctly. Evidence: T1_Home_Page.png, T1_How_It_Works.png |
| T2 | Navigation | Click Home, Events, My bookings in the top bar | Each page opens; current page underlined in gold | Pass | All three navigation links worked correctly and the active page was underlined in gold. Evidence: T2_Home.png, T2_Events.png, T2_My_Bookings.png |
| T3 | Cards | Look at any card | Category, title, date and time, venue, price (Free or £) and seats left shown | Pass | All required event card information displayed correctly. Evidence: T2_Events.png |
| T4 | Events | Open Events | "10 events found", cards in date order | Pass | All 10 events displayed in chronological order. Evidence: T4_Events_List_1.png, T4_Events_List_2.png |
| T5 | Search | Type `git` | 1 event found: Intro to Git & GitHub Workshop | Pass | Search returned the correct event. The grammar defect was fixed in events.js and successfully re-tested. Evidence: T5_Search_Git.png, T5_Grammar_Bug_Fixed.webp |
| T6 | Filter | Choose category Social | 4 events found | Pass | Category filter correctly displayed all four Social events and excluded other categories. Evidence: T6_Social_Filter.png |
| T7 | Search | Type `zzzz` | "No events match your search." | Pass | The correct message appeared and no event cards were displayed. Evidence: T7_No_Results.png |
| T8 | Filter | Set From date to 20 days from today | Only events on or after that date shown | Pass | Date filter correctly displayed five events on or after 30 December 2026. Evidence: T8_Date_Filter.png |
| T9 | Filter | Press Clear filters | Search, category and date reset; 10 events found | Pass | All three filters reset correctly and the complete list of 10 events was restored. Evidence: T9_Clear_Filters.png |
| T10 | Details | Click View details on any event | Title, description, date, time, location, price, seats left shown | Pass | All required event details were displayed correctly for Freshers Welcome Social. Evidence: T10_Event_Details.png |
| T11 | Validation | Leave Full name empty, press Confirm booking | Red message about full name; no booking | Pass | Empty name rejected with the message "Enter your full name (2 to 100 characters)." Seat availability remained unchanged. Evidence: T11_Empty_Name.png |
| T12 | Validation | Name `A` | Red message about name length | Pass | Single-character name rejected correctly. Validation message displayed and seat availability remained unchanged. Evidence: T12_Short_Name.png |
| T13 | Validation | Email `abc` | Red message "valid email" | Pass | Invalid email rejected correctly. Error message displayed and seat availability remained unchanged. Evidence: T13_Invalid_Email.png |
| T14 | Validation | Student ID `12` | Red message about Student ID | Pass | Short Student ID rejected correctly. Validation message displayed and seat availability remained unchanged. Evidence: T14_Invalid_Student_ID.png |
| T15 | Validation | Student ID `RAV-12345` (has a dash) | Red message about Student ID | Pass | Student ID containing a hyphen was rejected correctly. Validation message displayed and seat availability remained unchanged. Evidence: T15_Student_ID_Special_Character.png |
| T16 | Booking | Book Freshers Welcome Social with the test data, 1 ticket | Green "Booking confirmed. See you there!"; panel shows You are booked, Confirmed; seats left drops by 1 | Pass | Booking successfully confirmed using valid details. Available seats decreased from 120 to 119. Evidence: T16_Successful_Booking.png |
| T17 | Booking validation | Enter 5 tickets for Games Night using valid student details | Reject booking and display ticket limit error | Pass | System displayed "You can book between 1 and 4 tickets." Available seats remained at 30. Evidence: T17_Maximum_Ticket_Limit.png |
| T18 | Seat availability validation | Request 2 tickets when only 1 seat is available | Reject booking and display availability error | Pass | System displayed "Only 1 seat(s) left. Choose fewer tickets." Seat availability remained unchanged. Evidence: T18_Last_Seat_Validation.png |
| T19 | Last seat booking | Book 1 ticket for the Git & GitHub Workshop when only 1 seat remains | Booking confirmed and remaining seats reduced to 0 | Pass | Booking successfully confirmed and seat availability decreased from 1/30 to 0/30. Evidence: T19_Last_Seat_Booked.png |
| T20 | Duplicate booking | Book Games Night using test@student.ac.uk and reopen the same event | Prevent another booking | Pass | System displayed "You are booked" instead of the booking form. Available seats remained at 29/40. Evidence: T20_First_Booking.png, T20_Duplicate_Booking.png |
| T21 | Persistence | Reload the Games Night event page after a successful booking | Booking information remains saved and seat availability remains unchanged | Pass | After refreshing, the booking remained confirmed with 1 ticket and 29/40 seats available. Evidence: T21_Booking_Persistence.png |
| T22 | Cancel booking | Cancel the Games Night booking from the event details page | Display cancellation message, restore seat availability and show booking form | Pass | System displayed "Your booking has been cancelled." Available seats increased from 29/40 to 30/40 and the booking form reappeared. Evidence: T22_Cancel_Booking.png |
| T23 | My bookings | Open My bookings after making multiple bookings | Display event links, email, tickets, date, venue, status and cancellation buttons | Pass | All three booking records were displayed correctly, including two confirmed bookings and one cancelled booking. Cancel buttons appeared only for confirmed bookings. Evidence: T23_My_Bookings.png |
| T24 | Cancel from My bookings | Cancel the Git & GitHub Workshop booking from My bookings | Status changes to Cancelled and Cancel button disappears | Pass | System displayed "Booking cancelled." The workshop status changed to Cancelled and its Cancel button disappeared. Other bookings remained unchanged. Evidence: T24_Cancel_My_Bookings.png |
| T25 | Security (XSS) | Book an event using `<script>alert(1)</script>` as the full name | Script displayed as plain text without execution | Partial Pass | Booking successfully confirmed and no JavaScript alert appeared. Student name is not displayed in My bookings, so plain-text rendering could not be verified. Evidence: T25_Security_XSS.png, T25_Security_XSS_Result.png |
| T26 | Accessibility | Use only Tab, Shift+Tab and Enter | Skip link appears; every link, button and field is reachable; gold focus outline visible | Pass | Keyboard navigation worked correctly. The skip link and gold focus outline were visible, and interactive elements were accessible without using a mouse. Evidence: T26_Accessibility.png |
| T27 | Errors | Open `event.html?id=999` | "Event not found" with a link back | Pass | System correctly displayed "Event not found" and provided a Back to events link without crashing. Evidence: T27_Invalid_Event_ID.png |
| T28 | Responsive | Test the website at 375px mobile screen width | Layout stays readable; booking form appears below event details; no horizontal scrolling | Pass | Website adapted successfully to mobile screen size. Event details, input fields and booking button remained readable and accessible without horizontal scrolling. Evidence: T28_Responsive_Design.png, T28_Responsive_Booking_Form.png |
| T29 | Empty state | Clear local storage and open My bookings | Display an empty bookings message with a Browse events link | Pass | System displayed "You have no bookings yet. Browse events." after clearing local storage. Evidence: T29_Empty_State.png |
| T30 | Cross-browser testing | Repeat T1, T16 and T24 in Safari | Homepage, booking and cancellation work as expected | Pass | Homepage loaded correctly, booking was confirmed, available seats decreased from 120 to 119, and cancellation successfully changed the status to Cancelled. Evidence: T30_Safari_Homepage.png, T30_Safari_Booking.png, T30_Safari_Cancellation.png |

## 3. Lighthouse check (optional but good evidence)
Run Lighthouse in Chrome dev tools on Home and Event details. Record Performance, Accessibility, Best Practices and SEO scores here: ______

## 4. Defect log
| Defect | Found in test | GitHub issue | Fixed by | Re-test result |
|---|---|---|---|---|
| Incorrect grammar: "1 events found" instead of "1 event found" | T5 | Pending | wanemraksha2-code (js/events.js) | Pass - corrected to "1 event found". Evidence: T5_Grammar_Bug_Fixed.webp |
**Testing limitation (T25):** No JavaScript alert appeared during the XSS test. However, safe plain-text rendering could not be verified because student names are not displayed on the My bookings page. Further security testing is required.
## 5. Summary

- Total tests executed: 30
- Tests passed: 29
- Tests partially passed: 1
- Tests failed: 0
- Full pass rate: 96.67%
- Defects identified: 1
- Defects fixed: 1
- Browsers tested: Google Chrome and Safari
- Testing date: 10 December 2026
- Tester: wanemraksha2-code

### Testing conclusion

Manual testing was conducted to evaluate the functionality, input validation, booking management, accessibility, responsive design, security and cross-browser compatibility of the Campus Event Booking system.

The main booking features worked as expected. The system rejected invalid inputs, prevented repeat bookings through the user interface, retained booking information after refreshing and restored seat availability after cancellation.

The tested core features worked consistently in Chrome and Safari. A minor grammar issue was identified in the search results and successfully resolved by updating the JavaScript logic to distinguish between singular and plural event counts.
Overall, the system performed well during testing. However, further security testing, full-event behaviour verification and minor user interface improvements are recommended.