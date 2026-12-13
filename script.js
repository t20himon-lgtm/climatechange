
const articles = [

    {
        title: "Climate Change: Evidence",
        category: "Research",
        description: "Explore scientific evidence showing how Earth's climate is changing.",
        source: "NASA",
        url: "https://science.nasa.gov/climate-change/evidence/"
    },

    {
        title: "Climate Change in Nepal",
        category: "Nepal",
        description: "Discover climate risks, vulnerabilities and climate information about Nepal.",
        source: "World Bank",
        url: "https://climateknowledgeportal.worldbank.org/country/nepal"
    },

    {
        title: "What Is Climate Change?",
        category: "Global",
        description: "Understand the causes, consequences and global challenges of climate change.",
        source: "United Nations",
        url: "https://www.un.org/en/climatechange"
    },

    {
        title: "IPCC Assessment Reports",
        category: "Research",
        description: "Access international scientific assessments about climate change.",
        source: "IPCC",
        url: "https://www.ipcc.ch/reports/"
    },

    {
        title: "Climate Action",
        category: "Environment",
        description: "Explore global environmental challenges and climate action initiatives.",
        source: "UNEP",
        url: "https://www.unep.org/explore-topics/climate-action"
    },

    {
        title: "Himalayan Climate Research",
        category: "Nepal",
        description: "Discover research about Himalayan ecosystems, glaciers and mountain environments.",
        source: "ICIMOD",
        url: "https://www.icimod.org/"
    },

    {
        title: "Climate Adaptation",
        category: "Solutions",
        description: "Learn how communities can prepare for climate impacts and environmental risks.",
        source: "UNDP",
        url: "https://www.undp.org/climate-change/adaptation"
    },

    {
        title: "Causes of Climate Change",
        category: "Global",
        description: "Learn about greenhouse gases, human activities and the changing atmosphere.",
        source: "NASA",
        url: "https://science.nasa.gov/climate-change/causes/"
    },

    {
        title: "Climate Change Solutions",
        category: "Solutions",
        description: "Explore ways to reduce emissions and address climate change.",
        source: "Project Drawdown",
        url: "https://drawdown.org/"
    },

    {
        title: "Climate and Sustainable Development",
        category: "Environment",
        description: "Explore environmental sustainability and international development resources.",
        source: "World Bank",
        url: "https://www.worldbank.org/en/topic/climatechange"
    },

    {
        title: "Climate Change Impacts",
        category: "Research",
        description: "Understand climate impacts on ecosystems, people and natural resources.",
        source: "NASA",
        url: "https://science.nasa.gov/climate-change/effects/"
    },

    {
        title: "Climate Change Publications",
        category: "Nepal",
        description: "Explore Himalayan and regional climate knowledge and publications.",
        source: "ICIMOD",
        url: "https://lib.icimod.org/"
    }

];


// HTML elements

const articleGrid = document.getElementById("articleGrid");

const searchInput = document.getElementById("searchInput");

const articleCount = document.getElementById("articleCount");

const filterButtons = document.querySelectorAll(".filter-btn");


// Selected category

let selectedCategory = "All";


// Display articles

function displayArticles() {

    const searchText = searchInput.value.trim().toLowerCase();

    const filteredArticles = articles.filter(article => {

        const matchesSearch =
            article.title.toLowerCase().includes(searchText) ||
            article.description.toLowerCase().includes(searchText) ||
            article.source.toLowerCase().includes(searchText) ||
            article.category.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            article.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });


    // Clear old articles

    articleGrid.innerHTML = "";


    // Update count

    articleCount.textContent =
        `${filteredArticles.length} Articles`;


    // No results

    if (filteredArticles.length === 0) {

        const message = document.createElement("p");

        message.className = "empty-message";

        message.textContent =
            "No articles found. Try another search or category.";

        articleGrid.appendChild(message);

        return;

    }


    // Create article cards

    filteredArticles.forEach(article => {

        const card = document.createElement("article");

        card.className = "article-card";

        card.dataset.category = article.category;


        const category = document.createElement("span");

        category.className = "article-category";

        category.textContent = article.category;


        const title = document.createElement("h3");

        title.textContent = article.title;


        const description = document.createElement("p");

        description.textContent = article.description;


        const source = document.createElement("div");

        source.className = "article-source";

        source.textContent = `Source: ${article.source}`;


        const link = document.createElement("a");

        link.className = "article-link";

        link.href = article.url;

        link.target = "_blank";

        link.rel = "noopener noreferrer";

        link.textContent = "Read Article →";

        link.setAttribute("aria-label", `Read ${article.title} from ${article.source}`);


        card.append(
            category,
            title,
            description,
            source,
            link
        );


        articleGrid.appendChild(card);

    });

}


// Search functionality

searchInput.addEventListener("input", displayArticles);


// Category filtering

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => {

            btn.classList.remove("active");

        });


        button.classList.add("active");


        selectedCategory = button.dataset.category;


        displayArticles();

    });

});


// Initial display

displayArticles();


// ---------- Climate timeline chart ----------
// Warming in degrees C compared with 1850-1900.
// Sources: IPCC AR6 (period averages and projections) and WMO State of the Global Climate 2025.

function drawClimateChart() {

    const host = document.getElementById("climateChart");

    if (!host) return;

    const W = 900, H = 440;
    const m = { top: 26, right: 200, bottom: 46, left: 58 };
    const x0 = 1850, x1 = 2100, yMax = 6;

    const X = year => m.left + (year - x0) / (x1 - x0) * (W - m.left - m.right);
    const Y = temp => H - m.bottom - temp / yMax * (H - m.top - m.bottom);
    const points = list => list.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(" ");

    // Observed: 1850-1900 average (0 by definition), 1995-2014, 2011-2020, then 2024 and 2025
    const observed = [[1875, 0], [2004.5, 0.85], [2015.5, 1.09], [2024, 1.55], [2025, 1.44]];

    // Projections: best estimates for 2021-2040, 2041-2060 and 2081-2100, with the 2081-2100 very likely range
    const scenarios = [
        { cls: "high", name: "Very high emissions", id: "SSP5-8.5", pts: [[2030, 1.6], [2050, 2.4], [2090, 4.4]], range: [3.3, 5.7] },
        { cls: "mid", name: "Intermediate emissions", id: "SSP2-4.5", pts: [[2030, 1.5], [2050, 2.0], [2090, 2.7]], range: [2.1, 3.5] },
        { cls: "low", name: "Low emissions", id: "SSP1-2.6", pts: [[2030, 1.5], [2050, 1.7], [2090, 1.8]], range: [1.3, 2.4] }
    ];

    const plotW = W - m.left - m.right;
    const plotH = H - m.top - m.bottom;

    let svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart of global warming compared with 1850 to 1900. Observed: 1.09 degrees in 2011 to 2020 and 1.44 degrees in 2025. Projected by 2081 to 2100: 1.8 degrees with low emissions, 2.7 with intermediate emissions and 4.4 with very high emissions.">`;

    // Future background, grid and axes
    svg += `<rect class="chart-future" x="${X(2026)}" y="${m.top}" width="${W - m.right - X(2026)}" height="${plotH}"/>`;

    for (let t = 0; t <= yMax; t++) {
        svg += `<line class="chart-grid" x1="${m.left}" x2="${W - m.right}" y1="${Y(t)}" y2="${Y(t)}"/>`;
        svg += `<text class="chart-text" x="${m.left - 10}" y="${Y(t) + 4}" text-anchor="end">${t === 0 ? "0" : "+" + t}</text>`;
    }

    for (let yr = 1850; yr <= 2100; yr += 50) {
        svg += `<text class="chart-text" x="${X(yr)}" y="${H - m.bottom + 24}" text-anchor="middle">${yr}</text>`;
    }

    svg += `<text class="chart-text" transform="rotate(-90)" x="${-(m.top + plotH / 2)}" y="16" text-anchor="middle">Warming compared with 1850\u20131900 (\u00B0C)</text>`;

    // Reference lines
    svg += `<line class="chart-ref" x1="${m.left}" x2="${W - m.right}" y1="${Y(1.5)}" y2="${Y(1.5)}"/>`;
    svg += `<text class="chart-text" x="${m.left + 8}" y="${Y(1.5) - 6}">1.5 \u00B0C Paris Agreement goal</text>`;
    svg += `<line class="chart-ref" x1="${m.left}" x2="${W - m.right}" y1="${Y(2)}" y2="${Y(2)}"/>`;
    svg += `<text class="chart-text" x="${m.left + 8}" y="${Y(2) - 6}">2 \u00B0C</text>`;

    // Past / now / future
    svg += `<line class="chart-now" x1="${X(2026)}" x2="${X(2026)}" y1="${m.top}" y2="${H - m.bottom}"/>`;
    svg += `<text class="chart-head" x="${m.left + 8}" y="${m.top + 18}">Past</text>`;
    svg += `<text class="chart-head" x="${X(2026) - 8}" y="${m.top + 18}" text-anchor="end">Now</text>`;
    svg += `<text class="chart-head" x="${X(2026) + 8}" y="${m.top + 18}">Future</text>`;

    // Future scenarios
    scenarios.forEach(s => {
        const best = s.pts[s.pts.length - 1][1];
        svg += `<g class="scn ${s.cls}">`;
        svg += `<line class="scn-range" x1="${X(2090)}" x2="${X(2090)}" y1="${Y(s.range[0])}" y2="${Y(s.range[1])}"/>`;
        svg += `<polyline class="scn-line" points="${points([[2025, 1.44]].concat(s.pts))}"/>`;
        svg += `<text class="scn-name" x="${X(2090) + 18}" y="${Y(best) - 1}">${s.name}</text>`;
        svg += `<text class="scn-detail" x="${X(2090) + 18}" y="${Y(best) + 15}">${best} \u00B0C (${s.range[0]}\u2013${s.range[1]})</text>`;
        svg += `</g>`;
    });

    // Observed
    svg += `<polyline class="chart-past" points="${points(observed)}"/>`;

    observed.forEach((p, i) => {
        const big = i === observed.length - 1;
        svg += `<circle class="chart-dot" cx="${X(p[0])}" cy="${Y(p[1])}" r="${big ? 6 : 4}"/>`;
    });

    svg += `<text class="chart-head" x="${X(1950)}" y="${Y(0.95)}">Observed</text>`;
    svg += `<text class="chart-text" x="${X(1875) + 8}" y="${Y(0) - 22}">1850\u20131900 = 0</text>`;
    svg += `<line class="chart-leader" x1="${X(2025)}" x2="${X(2025)}" y1="${Y(2.55)}" y2="${Y(1.44) - 10}"/>`;
    svg += `<text class="chart-head" x="${X(2025) - 6}" y="${Y(2.55) - 6}" text-anchor="end">2025: +1.44 \u00B0C</text>`;

    svg += `</svg>`;

    host.innerHTML = svg;
}

drawClimateChart();
