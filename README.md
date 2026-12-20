<p align="center"><img src="assets/banner.svg" alt="BriefReady" width="100%"></p>

<p align="center">
  <img alt="license" src="https://img.shields.io/badge/license-MIT-1f3a5f">
  <img alt="runs in browser" src="https://img.shields.io/badge/runs-100%25%20in%20your%20browser-14795a">
  <img alt="dependencies" src="https://img.shields.io/badge/dependencies-none-14795a">
  <img alt="tests" src="https://img.shields.io/badge/tests-21%20passing-14795a">
</p>

<h3 align="center">Paste a vague client request. See what it actually says.</h3>

<p align="center">
  <a href="https://YOUR-USERNAME.github.io/briefready/"><b>Live demo</b></a> ·
  <a href="#how-it-works">How it works</a> ·
  <a href="#run-it-locally">Run locally</a> ·
  <a href="#responsible-design">Responsible design</a>
</p>

---

## The problem

Project requests arrive as one-line chats or emails: *"Build a modern website quickly."*
How many pages? What must it do? Who writes the content? What does "quickly" mean? Builders usually fill these gaps with **assumptions**, and the client and builder end up expecting different results.

## The idea

BriefReady separates **what the client actually said** from **what you would have to guess**.

| Status | Meaning | Example |
|---|---|---|
| 🟢 **Confirmed** | Stated in the request, with the exact quote shown | “by 20 March” |
| 🟡 **Unclear** | Mentioned, but too vague to build or quote from | “modern”, “asap”, “budget is tight” |
| 🔴 **Missing** | Not mentioned at all | number of pages, definition of done |

## Features

- **Highlighted original text.** Confirmed and Unclear phrases are marked in place; tap one to jump to its review.
- **12 decisions checked:** pages, features, content and assets, deadline, budget, look and feel, platform, audience, definition of done, revisions, hosting, payment.
- **Vague-word detection** with a specific follow-up question for each ("modern", "quickly", "some", "etc.", "like Uber").
- **Prioritised client questions** (High / Medium / Low) and a one-click *copy message to client*.
- **Answer-back loop.** Type the client’s reply under a question and the brief updates, labelled *(client answer)*.
- **Editable draft brief and deliverables checklist.** Unresolved fields say *To be confirmed*, never a guess. Copy or download as Markdown.
- **Provenance check.** The app verifies every quote appears word for word in the request.
- **Readiness score.** Weighted by how costly each decision is to get wrong.
- **Private by design.** No server, no accounts, no network calls for analysis.

## How it works

```mermaid
flowchart LR
  A[Pasted request] --> B[Pattern + lexicon rules]
  B --> C{Per decision}
  C -->|quote found| D[Confirmed]
  C -->|vague wording| E[Unclear]
  C -->|nothing found| F[Missing]
  D & E & F --> G[Highlights + review]
  E & F --> H[Prioritised questions]
  H -->|client answers| I[Brief updates]
  D --> I
  I --> J[Editable brief + checklist]
```

The engine is deliberately **rule-based**: the same input always gives the same output, it works offline, and it cannot invent facts. Anything that cannot be tied to a quote is shown as Unclear or Missing.

## Run it locally

No build step and no dependencies.

```bash
git clone https://github.com/YOUR-USERNAME/briefready.git
cd briefready
npm start          # or: python3 -m http.server 8000
# open http://localhost:8000
```

Or simply open `index.html` in a browser.

## Tests

```bash
npm test
```

21 dependency-free checks cover a vague one-liner, a detailed request and a messy chat, plus safety properties (every quote exists verbatim in the input; HTML is escaped).

## Project structure

```
briefready/
├── index.html          # page structure
├── style.css           # light and dark themes
├── app.js              # analysis engine + UI
├── assets/             # banner and favicon
├── tests/run.js        # test suite
└── .github/workflows/  # CI tests and GitHub Pages deploy
```

## Responsible design

- **No assumptions presented as facts.** Confirmed items carry a verified quote.
- **Privacy.** Requests may contain client names and prices. Everything runs locally in the browser.
- **Human in control.** The brief is a draft; every field is editable and nothing is sent automatically.
- **Accessible.** Status uses words as well as colour, keyboard focus is visible, controls are labelled, and it works on phones.

## Known limitations

- Pattern matching can miss unusual phrasing; it errs toward *Unclear* rather than guessing.
- English only for now.
- It detects what a request says, not whether the plan is good.

## Roadmap

- [ ] Larger labelled test set with measured accuracy
- [ ] Informal and mixed-language requests (for example Hinglish)
- [ ] Client-friendly answer sheet that can be sent as a file
- [ ] Optional AI-assisted extraction, gated by the same quote check

## Development notes

Parts of the planning and code drafting were AI-assisted and reviewed by the author. No third-party libraries are used; fonts load from Google Fonts.

## Licence

[MIT](LICENSE) © 2026 Rugved Ramesh Bhandare
