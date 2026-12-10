# Campus Event Booking

A website where students browse, search and book campus events. Built with plain HTML, CSS and JavaScript for the Level 5 Software Engineering group project at Ravensbourne University London.

> This is a front-end prototype. Bookings are saved in your own browser (`localStorage`), so they are not shared between users. A server and database version is described as future work in `docs/ARCHITECTURE.md`.

## Features
- Home page with the next three upcoming events
- Events page with search, category filter and from-date filter
- Event details page with a booking form (name, university email, Student ID, tickets)
- Rules: valid input, no booking a full event, no double booking, seats left update
- My bookings page with cancellation
- Accessible and responsive design (skip link, labelled fields, visible focus, phone layout)

## How to run
No install, server or database is needed.
1. Download or clone the repository.
2. Open the folder in VS Code and install the **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server**.
   You can also double-click `index.html` to open it directly in a browser.

## Project structure
```
index.html        Home page
events.html       All events with filters
event.html        Event details and booking form
bookings.html     My bookings
css/style.css     Styles
js/data.js        Sample events
js/store.js       Booking rules, validation, storage
js/index.js, events.js, event.js, bookings.js   Page scripts
docs/             Project documents
```

## Documents
| File | Contents |
|---|---|
| `docs/PROJECT_OVERVIEW.md` | Problem, objectives, scope, team, risks |
| `docs/STAKEHOLDERS_AND_USERS.md` | Stakeholders, personas, user needs |
| `docs/REQUIREMENTS.md` | User stories, functional and non-functional requirements |
| `docs/ARCHITECTURE.md` | Structure, navigation, data model, booking rules, diagrams |
| `docs/UI_DESIGN_AND_WIREFRAMES.md` | Colours, components, wireframes, accessibility checklist |
| `docs/TEST_PLAN.md` | Test cases, results and defect log |
| `docs/AI_USE_LOG.md` | How we used AI tools and what we checked |

## Team
| Name | GitHub | Role |
|---|---|---|
| Lucky Gurung | [@luckygurung963-tech](https://github.com/luckygurung963-tech) | Back-end logic, architecture |
| Sujit | [@uparkoti-collab](https://github.com/uparkoti-collab) | Front end and UI design |
| Rakshya | [@wanemraksha2-code](https://github.com/wanemraksha2-code) | Testing and documentation |

## Way of working
- Agile: backlog and sprints on the GitHub Project board "campus events sprint board"
- One branch per task, pull request with a teammate review, then merge into `main`
- Every pull request links an issue with `Closes #number`

## Professional practice
- **Security:** user text is escaped before display (protects against XSS)
- **Privacy:** only name, email and Student ID are kept, only in the user's own browser
- **Accessibility:** keyboard use, labels, focus outline, status not shown by colour alone
- **Sustainability:** no images, frameworks or external requests, so pages are light
- **Responsible AI use:** recorded in `docs/AI_USE_LOG.md`

## Planned work
- Register and log in
- Organiser page to create and manage events
- A real server and database so bookings are shared
