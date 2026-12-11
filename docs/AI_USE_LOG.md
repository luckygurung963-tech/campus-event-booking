# Responsible Use of AI Tools

**Status:** Team document. Each member adds their own rows.
The module asks for responsible use of AI tools, so this file records where AI helped, what we checked, and what we changed.

## Rules the team follows
1. AI output is a draft. A person reads it, tests it and edits it before it is committed.
2. We commit only work we understand and can explain in the presentation.
3. We do not paste personal data or passwords into AI tools.
4. AI-generated code is tested against the test plan before it is merged.
5. We record each use below.

## Log
| Date | Who | Tool | What it was used for | What I checked or changed |
|---|---|---|---|---|
| 2026-12-09 | Lucky | Claude | Explained the project steps and helped write the HTML, CSS and JavaScript for the site, step by step in VS Code | Typed and saved every file, ran it in Live Server, tested booking and cancelling, fixed the missing-file errors |
| 2026-12-09 | Lucky | Claude | Drafted `PROJECT_OVERVIEW.md` and `ARCHITECTURE.md` | Read both files, checked the booking rules against the code, fixed anything wrong. |
| 2026-12-09 | Sujit | Claude | Drafted `STAKEHOLDERS_AND_USERS.md` and `UI_DESIGN_AND_WIREFRAMES.md` |Read both files, edited them to match what our team discussed, and checked the wireframes against the real site. |

| 2026-12-09 | Raksha | Claude | Drafted `REQUIREMENTS.md`, `TEST_PLAN.md` and `README.md` | Manually executed all 30 test cases, recorded the results and collected screenshot evidence. |
| 2026-12-10 | Raksha | ChatGPT | Provided testing guidance, debugging support and GitHub instructions | Tested the website in Chrome and Safari, fixed the event count grammar bug in `js/events.js` and verified the fix through retesting. |


## Reflection (each person completes one paragraph)

### Lucky
- **What AI did well:** It explained each step simply and gave me the HTML, CSS and JavaScript one file at a time, so I could run the site in Live Server and see it work.
- **What it got wrong or what I had to fix:** The first PHP and MySQL version did not work on our XAMPP setup, so we switched to a static site. I also had to fix missing-file errors and a deleted store.js myself.
- **What I learned and could now do without AI:** I can now create a branch, commit, push and open a pull request without help, and I understand how the booking rules in store.js work.
- **Risks I noticed (accuracy, security, honesty about authorship):** AI code can look right but be wrong, so I tested it. I also have to be honest in the report about which parts AI helped draft and make sure I can explain all of it.

### Sujit
- What AI did well: gave me a first draft of the stakeholders, personas and wireframes quickly, so I had something to work from.
- What it got wrong or I had to fix: parts were generic, so I changed them to match our real users and what our team discussed.
- What I learned: how to use branches, commits and pull requests, and that AI output is only a draft until a person checks it.
- Risks: it can sound confident and still be wrong, so I check everything before it goes into the project.

### Raksha
- **What AI did well:** AI helped me understand the testing process, prepare test cases and troubleshoot problems step by step.
- **What it got wrong or what I had to fix:** I found an incorrect event count message displaying "1 events found". I corrected the JavaScript code and retested the website to confirm the fix.
- **What I learned:** I developed practical skills in functional testing, input validation, responsive testing, cross-browser testing and using GitHub for version control.
- **Risks:** AI-generated suggestions are not always accurate. I manually checked the results and recorded the XSS security test as partially passed because safe rendering could not be fully verified.
