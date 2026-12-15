<div align="center">

# ClimateSense Nepal

**Nepal's changing climate, in charts you can explore.**

Interactive data from Nepal's weather service and glacier surveys, the global warming picture,
26 trusted articles and quizzes that explain every answer.

![Dependencies](https://img.shields.io/badge/dependencies-0-3b7547)
![Node](https://img.shields.io/badge/node-LTS-2b5f9e)
![License](https://img.shields.io/badge/license-MIT-lightgrey)

[Quick start](#quick-start) · [What's inside](#whats-inside) · [Update the data](#update-the-data) · [Contribute](#contributing)

</div>

---

## Why this exists

Nepal is among the countries most exposed to climate change, from melting Himalayan glaciers to shifting monsoons. Good information exists, but it is scattered across reports and portals, and much of it is written for specialists.

ClimateSense Nepal gathers the key numbers in one place, draws them clearly, and links every figure back to its source.

## What's inside

The site has six sections, matching the navigation bar.

| Section | Link | What you get |
| --- | --- | --- |
| **Home** | `#home` | Introduction and entry points |
| **Nepal data** | `#nepal` | Nine interactive charts in four themes: Temperature, Rain and monsoon, Glaciers, Emissions and outlook |
| **Global** | `#global` | Warming from 1850 to 2100 under three emissions scenarios, plus atmospheric CO&#8322; at Mauna Loa |
| **Articles** | `#articles` | 26 hand-picked resources with instant search and category filters |
| **Quiz** | `#quiz` | A shuffled 7-question quiz with explanations and sources, plus 7 trusted external quizzes |
| **About** | `#about` | What the project is and who it is for |

Every Nepal chart has hover and tap tooltips, a **View the data** table and a source link.

> **Upgrading from an earlier version?** The `#timeline` anchor is now `#global`. Update any saved or shared links.

### Chart sources

| Theme | Chart | Source |
| --- | --- | --- |
| Temperature | Warming rate by region | Department of Hydrology and Meteorology (DHM), 1971&ndash;2014 trends |
| Temperature | Ten years with the warmest nights | DHM, *State of the Nepal Climate 2025* |
| Temperature | Projected warming to the 2090s | Studies cited in *Proceedings of IAHS* (2024) |
| Rain and monsoon | 2025 rainfall by month, % of normal | DHM, *State of the Nepal Climate 2025* |
| Rain and monsoon | Monsoon 2025 vs the normal season | DHM, *State of the Nepal Climate 2025* |
| Rain and monsoon | When Nepal's rain falls | MPRA working paper 98788 |
| Glaciers | Area, ice reserves and count, 1980&ndash;2010 | ICIMOD |
| Emissions | Emissions by sector | Nepal's Third National Communication |
| Emissions | CO&#8322; per person, Nepal and the world | Our World in Data (Global Carbon Budget) |
| Global | Atmospheric CO&#8322;, 1960&ndash;2024 | NOAA Global Monitoring Laboratory |
| Global | Warming, 1850&ndash;2100 | IPCC AR6 and WMO |

## Quick start

You need [Node.js](https://nodejs.org/) (a current LTS version). There is nothing to install.

```bash
git clone <your-repository-url>
cd climatesense-nepal
npm start
```

Open **http://localhost:3000**.

To use another port:

```bash
# macOS / Linux
PORT=8080 npm start

# Windows PowerShell
$env:PORT=8080; npm start
```

## Update the data

| To change | Edit |
| --- | --- |
| A chart number | The `DATA` block at the top of `charts.js`. The chart, tooltip and data table all update. |
| A chart's source | The `SOURCES` object in `charts.js`, next to the data |
| An article | Add an object with `title`, `category`, `description`, `source` and `url` to `articles` in `script.js` |
| An external quiz | Add an object to `externalQuizzes` in `script.js`. It joins the random picker automatically |
| A quick-quiz question | Add an object to `quizQuestions` with `question`, `options`, `answer` (index), `explanation`, `source` and `url` |

## Project structure

```
climatesense-nepal/
├── index.html      Page structure and content
├── style.css       Design system, layout, animation and chart styles
├── script.js       Articles, global warming chart, quizzes and interactions
├── charts.js       Nepal and CO2 charts, tabs and tooltips
├── server.js       Minimal, hardened Node server
├── package.json    Project metadata and start script
└── README.md
```

## How it's built

| Choice | Why |
| --- | --- |
| Plain HTML, CSS and JavaScript | Fast to load, easy to read, nothing to break |
| Hand-built SVG charts | Full control over animation and accessibility, no charting library to download |
| Chart data as plain, sourced arrays | Every number is easy to check and update |
| Honest axes | Bar charts start at zero; the warm-nights dot chart states where its axis starts |
| Whitelist-based server | Nothing is exposed unless it is listed on purpose |

**Security.** The server serves only `index.html`, `style.css`, `script.js` and `charts.js`; everything else, including `server.js`, `package.json` and `.git/`, returns `404`. It accepts only `GET` and `HEAD`, handles malformed URLs without crashing, and sets `X-Content-Type-Options`, `X-Frame-Options` and `Referrer-Policy` headers. External links use `rel="noopener noreferrer"` and tooltips are built with `textContent`, not raw HTML.

**Accessibility.** Animation switches off under `prefers-reduced-motion`. Every chart has a screen-reader description, and Nepal charts have data tables. Tabs follow the ARIA tab pattern with arrow, Home and End keys. Focus outlines are visible, everything works from the keyboard, and live regions announce search results and the random quiz pick. A formal audit has not been done yet.

## Data notes and limitations

- Charts show published figures, rounded as the source rounds them (for example, CO&#8322; to 0.1 ppm).
- The regional chart shows the rise in **maximum** temperature (DHM, 1971&ndash;2014). It is not the same measure as global mean warming, so don't compare the two directly.
- The projection chart combines studies with different baselines and model generations. Compare ranges, not exact values.
- Emissions sector shares differ between inventories, years and methods. The chart uses the Third National Communication; the government's 2021 long-term strategy gives a different 2019 split (54% energy, 46% other).
- World per-person CO&#8322; is approximate ("just under 5 tonnes" in the source).
- Seasonal rainfall shares come from a working paper, not an official DHM table. The winter share is the remainder.
- External articles and quizzes belong to third-party sites and may move or change.
- English only, and there are no automated tests yet.

## Roadmap

- [ ] Nepali-language version of the site and charts
- [ ] Province- and district-level climate data
- [ ] A long yearly Nepal temperature series, once openly licensed data is available
- [ ] Glacial lake outburst flood risk map
- [ ] More quiz questions and shareable scores
- [ ] Dark mode
- [ ] Offline support as a progressive web app
- [ ] Automated tests and a formal accessibility audit

## Contributing

Issues and pull requests are welcome. If you spot an error in the data, please open an issue with the correct figure and its source.

1. Fork the repository and create a branch: `git checkout -b feature/your-idea`
2. Make your changes and test them locally with `npm start`.
3. Commit with a clear message and open a pull request describing what changed and why.

When you add content or data, link to the original source and prefer national agencies, UN bodies and peer-reviewed research.

## AI assistance

Built with help from AI coding assistants (Claude and ChatGPT) for code, styling and documentation. People choose the sources, check every figure against its published source and decide what ships.

## License and thanks

Released under the [MIT License](https://opensource.org/licenses/MIT).

Thanks to Nepal's Department of Hydrology and Meteorology, ICIMOD, NOAA, NASA, the IPCC, WMO, UNEP, the World Bank, Our World in Data and every organization whose open climate work this project builds on or links to.
