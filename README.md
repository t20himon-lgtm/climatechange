# ClimateSense Nepal

A small climate awareness and article hub for Nepal. Browse and search curated
climate resources from trusted organizations (NASA, IPCC, UNEP, ICIMOD, World Bank and more).

## Run locally

```bash
npm start
```

Then open http://localhost:3000 (set `PORT` to change it).

## Files

- `index.html`, `style.css` - the page and its styles
- `js/` - ES modules: `main.js` starts everything; `articles.js`, `chart.js`, `quiz.js` and
  `external-quizzes.js` hold the features; `utils.js` has shared helpers; `data/` holds the
  articles and quiz questions, so you can edit content without touching the logic
- `server.js` - minimal Node server (needs Node 18 or newer; serves only the site files)

The site uses ES modules, so open it through `npm start` (or any web server, such as GitHub Pages)
rather than double-clicking `index.html`.

## License

MIT

mainly with the help of ai with the help of claude chatgpt
