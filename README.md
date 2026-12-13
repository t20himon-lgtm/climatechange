v<div align="center">

# ClimateSense Nepal

**Understand climate. Protect our future.**

A climate awareness hub for Nepal and the Himalaya, with curated research, an animated climate timeline and interactive quizzes.

![Status]([https://img.shields.io/badge/status-hackathon%20prototype-1f4560](https://climatechange.thapahimon98.workers.dev/#home))
![Made with](chat gpt claude)
![Dependencies](https://img.shields.io/badge/dependencies-0-3b7547)
![Node](https://img.shields.io/badge/node-LTS-2b5f9e)
![License](https://img.shields.io/badge/license-MIT-lightgrey)

[**Live demo**](#) · [**Demo video**](#) · [**Report an issue**](#contributing)

</div>

> Built for the **[tri hackathon]** vibe coding hackathon by **Team [team 40]**.

---

## Table of contents

1. [Overview](#overview)
2. [Highlights](#highlights)
3. [Screenshots](#screenshots)
4. [Features](#features)
5. [Content and quiz types](#content-and-quiz-types)
6. [Architecture and design decisions](#architecture-and-design-decisions)
7. [Getting started](#getting-started)
8. [Project structure](#project-structure)
9. [Security](#security)
10. [Accessibility](#accessibility)
11. [Data and sources](#data-and-sources)
12. [How we built it](#how-we-built-it)
13. [Known limitations](#known-limitations)
14. [Roadmap](#roadmap)
15. [Team](#team)
16. [Contributing](#contributing)
17. [License](#license)

---

## Overview

Nepal is among the countries most exposed to climate change, from melting Himalayan glaciers to shifting monsoons. Reliable information exists, but it is spread across dozens of reports and portals, and much of it is written for specialists. Students and everyday readers often do not know where to start or which sources to trust.

**ClimateSense Nepal** does not try to replace the experts. It makes their work easier to find and understand by combining three things in one place:

| Need | What we built |
| --- | --- |
| Find trustworthy information | A searchable, filterable hub of 26 hand-picked resources from organizations such as NASA, the IPCC, UNEP and ICIMOD |
| See the big picture | An animated chart of global warming from 1850 to 2100 across three emissions scenarios |
| Check what you learned | Quizzes that explain every answer and link to the source |

## Highlights

- **No framework, no build step, zero dependencies.** Clone it and run one command.
- **Every claim is traceable.** Each article and quiz answer links to its original source.
- **Polished motion that respects people.** Animations are tasteful and switch off for users who prefer reduced motion.
- **Hardened by default.** The server exposes only the files the site needs.

## Screenshots

> Add images to a `docs/` folder and update the paths below.

| Home | Articles |
| --- | --- |
| ![Home](docs/home.png) | ![Articles](docs/articles.png) |

| Climate timeline | Quiz |
| --- | --- |
| ![Timeline](docs/timeline.png) | ![Quiz](docs/quiz.png) |

## Features

### Article hub
- 26 curated resources from NASA, IPCC, UNEP, ICIMOD, World Bank, WMO, NOAA, UNDP, IEA, IRENA and more.
- Instant search by topic, title or organization.
- Category filters: Nepal, Research, Global, Environment and Solutions.
- Live result count and a clear empty state.

### Animated climate timeline
- Global warming compared with the 1850–1900 baseline, using IPCC and WMO figures.
- Covers the past, the present and three future scenarios: low, intermediate and very high emissions.
- Draws itself from left to right when scrolled into view, with a replay button.
- Hover a scenario to focus on it.

### Quizzes
- **Quick climate quiz:** 7 questions, shuffled on every attempt, with an explanation and source link after each answer.
- **Random quiz picker:** one click selects a surprise quiz from the quick quiz and 7 trusted external quizzes (NASA, US Department of Energy, American Museum of Natural History, Columbia Climate School and others).
- Each quiz type (Interactive, Collection, Kahoot!, Questions and answers) has its own animated icon.

### Interface
- Responsive layout from phones to desktops.
- Animated logo, hero and back-to-top button, ripple feedback on buttons and a click ring elsewhere.

## Content and quiz types

ClimateSense Nepal organizes everything by type, so visitors can quickly find the kind of resource or quiz they want.

### Article categories

Use the filter buttons to browse by category. Each category has its own color on the cards.

| Category | Articles | What you will find |
| --- | --- | --- |
| **Nepal** | 6 | Country climate data, Himalayan research, the National Adaptation Plan and glacial lake flood risk |
| **Research** | 5 | Scientific evidence, IPCC assessment reports, climate impacts and atmospheric CO₂ |
| **Global** | 5 | What climate change is, its causes, the Paris Agreement and future projections |
| **Environment** | 5 | Ocean acidification, forest loss, sustainable development and Himalayan water and ecosystems |
| **Solutions** | 5 | Adaptation, renewable energy growth, net zero pathways and practical climate solutions |

### Quiz types

The quiz section mixes formats so there is something for every kind of learner. Each type has its own icon, which animates on hover, and its own color.

| Type | Icon | Quizzes | What it is |
| --- | --- | --- | --- |
| **Quick quiz** | Mountain | 1 (7 questions) | Our own built-in quiz. Questions are shuffled every time, and each answer comes with an explanation and a source link. |
| **Interactive** | Lightning bolt | 4 | Quizzes you take online, in the browser, from NASA, NASA Climate Kids, the American Museum of Natural History and the US Department of Energy. |
| **Collection** | Stacked layers | 1 | A set of many quizzes on one page, such as NASA's Earth and climate quizzes. |
| **Kahoot!** | Four shapes | 1 | A game-style quiz played on the Kahoot! platform, from the Columbia Climate School. |
| **Questions and answers** | Document | 1 | Read-and-reflect questions with the answers at the bottom of the page. |

The **random quiz button** picks across all of these types, so visitors can be surprised with a format they might not have tried.

> **Adding a new type:** set `type` to any new name when you add an entry to `externalQuizzes`. It will show a default question-mark icon until you add a custom icon in `script.js`.

## Architecture and design decisions

```
Browser
  ├── index.html      structure and content
  ├── style.css       design tokens, layout, animation
  └── script.js       data, rendering, chart, quizzes
        ▲
        │  GET only, three whitelisted files
Node server (server.js)
```

| Decision | Reasoning |
| --- | --- |
| Plain HTML, CSS and JavaScript | Fast to load, easy to read and no tooling to break during a demo |
| Hand-built SVG chart | Full control over the animation, with no charting library to download |
| Data as plain JavaScript arrays | Adding an article or quiz is a one-object change |
| Delegated event listeners | Click effects work on cards and quiz buttons that are created dynamically |
| CSS variables for category colors | One source of truth for the visual system |
| Whitelist-based server | Nothing is exposed unless it is listed on purpose |

## Getting started

**Requirements:** [Node.js](https://nodejs.org/) (a current LTS version is recommended).

```bash
# 1. Clone the repository
git clone [repository-url]
cd climatesense-nepal

# 2. Start the site (no npm install needed)
npm start
```

Open **http://localhost:3000**.

To use a different port:

```bash
# macOS / Linux
PORT=8080 npm start

# Windows PowerShell
$env:PORT=8080; npm start
```

### Add your own content

- **An article:** add an object with `title`, `category`, `description`, `source` and `url` to the `articles` array in `script.js`.
- **An external quiz:** add an object to `externalQuizzes` with one of the existing types. It gets an icon and joins the random picker automatically.
- **A quick-quiz question:** add an object to `quizQuestions` with `question`, `options`, `answer` (index), `explanation`, `source` and `url`.

## Project structure

```
climatesense-nepal/
├── index.html      Page structure and content
├── style.css       Design system, layout and animations
├── script.js       Articles, chart, quizzes and interactions
├── server.js       Minimal, hardened Node server
├── package.json    Project metadata and start script
├── docs/           Screenshots for this README
└── README.md
```

## Security

The server serves only `index.html`, `style.css` and `script.js`. Everything else, including `server.js`, `package.json` and `.git/`, returns `404`. It also:

- accepts only `GET` and `HEAD` requests,
- handles malformed URLs without crashing,
- sets `X-Content-Type-Options`, `X-Frame-Options` and `Referrer-Policy` headers,
- opens all external links with `rel="noopener noreferrer"`,
- builds page content with `textContent` rather than raw HTML for data-driven elements.

## Accessibility

We built with accessibility in mind:

- Respects `prefers-reduced-motion`: all animation, including the chart, switches off.
- Visible focus outlines and full keyboard operation.
- Descriptive ARIA labels, including on the chart and external links.
- Live regions announce search results and the random quiz pick.
- Meaningful HTML structure with landmarks and a logical heading order.

We have not run a formal audit, and we welcome feedback.

## Data and sources

Every article and quiz answer links to its original publication. The climate timeline uses:

- [WMO, State of the Global Climate 2025](https://wmo.int/news/media-centre/wmo-confirms-2025-was-one-of-warmest-years-record)
- [IPCC Sixth Assessment Report](https://www.ipcc.ch/report/ar6/wg1/figures/summary-for-policymakers/figure-spm-8)

We link to organizations rather than copy their content. All resources remain the property of their publishers.

## How we built it

This project was built by **vibe coding**: describing what we wanted in plain language and iterating with AI coding assistants (**Claude** and **ChatGPT**) instead of writing every line by hand.

| The AI helped with | The team was responsible for |
| --- | --- |
| Generating and refining code, styling and animations | The idea, audience and feature set |
| Suggesting structure and fixing bugs | Choosing and verifying sources, so every link and figure is real |
| Producing documentation drafts | Reviewing, testing and deciding what ships |
| | Design direction: the mountain theme, colors and tone |

We are open about this because we think it is the right way to build with AI: the tools speed up the work, while people stay accountable for the result.

## Known limitations

- Content is in English only.
- External articles and quizzes belong to third-party sites and may move or change.
- The built-in quiz is short, at 7 questions.
- Timeline values are rounded period averages and projections, not forecasts for a specific year.
- No automated tests yet.

## Roadmap

- [ ] Nepali-language version of the site and quizzes
- [ ] Province-level climate data for Nepal
- [ ] More quiz questions and shareable scores
- [ ] More quiz types, such as true or false, picture quizzes and timed challenges
- [ ] Dark mode
- [ ] Offline support as a progressive web app
- [ ] Automated tests and a formal accessibility audit

## Team

| Name | Role |
| team 40 | |
| Drishya | [leader] |
| Aakhyan | [lecturer] |
| Himon | [coder] |
| Simanta | [researcher] |

## Contributing

Issues and pull requests are welcome.

1. Fork the repository and create a branch: `git checkout -b feature/your-idea`
2. Make your changes and test them locally with `npm start`.
3. Commit with a clear message and open a pull request describing what changed and why.

When you add content, please link to the original source and prefer organizations such as UN agencies, national agencies and peer-reviewed research.

## License

Released under the [MIT License](https://opensource.org/licenses/MIT).

## Acknowledgements

Thanks to NASA, the IPCC, WMO, UNEP, ICIMOD, the World Bank and every organization whose open climate work this project links to, and to the hackathon organizers and mentors.
