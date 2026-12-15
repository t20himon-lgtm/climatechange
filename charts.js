/* =====================================================================
   ClimateSense Nepal - data charts
   Hand-built SVG, no libraries. Every figure below comes from a published
   source that is linked under the chart it feeds. Edit the DATA block to
   update a chart; the drawing code does not need to change.
   ===================================================================== */

(function () {

    "use strict";

    // ---------- DATA ----------

    const SOURCES = {
        dhm25: {
            label: "Department of Hydrology and Meteorology, State of the Nepal Climate 2025",
            url: "https://dhm.gov.np/uploads/dhm/climateService/1777360855_cde386661a4216e39437.pdf"
        },
        dhm17: {
            label: "DHM trend analysis 1971\u20132014, as reported by The Kathmandu Post",
            url: "https://kathmandupost.com/national/2017/08/27/average-annual-temp-rose-by-0056-degree-celcius-in-the-past-4-decades"
        },
        projections: {
            label: "Hydrology study in Proceedings of IAHS (2024), citing Pradhananga & Nepal (2020) and Bhatt (2017)",
            url: "https://piahs.copernicus.org/articles/387/87/2024"
        },
        rainShare: {
            label: "Seasonal rainfall shares of Nepal (MPRA working paper 98788)",
            url: "https://mpra.ub.uni-muenchen.de/98788/1/MPRA_paper_98788.pdf"
        },
        icimod: {
            label: "ICIMOD glacier data explorer",
            url: "https://rds.icimod.org/DataExplorer/data/5cbed5a7c02054293044eb20"
        },
        icimodReport: {
            label: "ICIMOD report summary (NASA Landsat)",
            url: "https://landsat.gsfc.nasa.gov/article/glacier-monitoring-in-nepal-to-help-locals"
        },
        tnc: {
            label: "Nepal's Third National Communication inventory, as summarised in a 2024 peer-reviewed paper",
            url: "https://research.usq.edu.au/download/72d0c3bbbf575d9cdb257918aff849caf5880794f438502a7dc040d94598b8fb/1099023/1-s2.0-S2590051X24000352-main.pdf"
        },
        owidNepal: {
            label: "Our World in Data, CO\u2082 profile of Nepal (Global Carbon Budget)",
            url: "https://ourworldindata.org/profile/co2/nepal"
        },
        owidWorld: {
            label: "Our World in Data, CO\u2082 emissions per capita",
            url: "https://ourworldindata.org/grapher/per-capita-co2-vs-average"
        },
        lts: {
            label: "Nepal's Long-term Strategy for Net-zero Emissions (2021)",
            url: "https://unfccc.int/sites/default/files/resource/NepalLTLEDS.pdf"
        },
        ndc3: {
            label: "UNDP Climate Promise: Nepal",
            url: "https://climatepromise.undp.org/index%2Ephp/what-we-do/where-we-work/nepal"
        }
    };

    const COLORS = {
        red: "#b71f3a",
        blue: "#2b5f9e",
        teal: "#1b7373",
        amber: "#c07a12",
        grey: "#8aa4b5",
        ink: "#0e2233"
    };

    // Maximum temperature trend, degrees C per year, 1971-2014 (DHM, 2017). Shown per decade.
    const WARMING_PER_YEAR = [
        { label: "Parsa (lowest district)", perYear: 0.017, color: COLORS.grey },
        { label: "Tarai plains", perYear: 0.021, color: COLORS.grey },
        { label: "All of Nepal", perYear: 0.056, color: COLORS.ink, strong: true },
        { label: "High Himalaya", perYear: 0.086, color: COLORS.red },
        { label: "Manang (highest district)", perYear: 0.092, color: COLORS.red }
    ];

    // Ten years with the warmest average nights (all-Nepal annual mean minimum temperature, 1981-2025).
    const WARM_NIGHTS = [
        [2025, 15.64], [2022, 15.62], [2024, 15.61], [2021, 15.58], [2023, 15.51],
        [1999, 15.38], [1998, 15.37], [2010, 15.32], [2006, 15.27], [1996, 15.24]
    ];

    // Projected rise in annual mean temperature, degrees C.
    const PROJECTIONS = [
        { title: "2016\u20132045", sub: "Pradhananga & Nepal (2020)", lo: 0.9, hi: 1.1, color: COLORS.teal },
        { title: "2036\u20132065", sub: "Pradhananga & Nepal (2020)", lo: 1.3, hi: 1.8, color: COLORS.teal },
        { title: "2060s", sub: "Bhatt (2017), model range", lo: 1.3, hi: 3.8, color: COLORS.red },
        { title: "2090s", sub: "Bhatt (2017), model range", lo: 1.8, hi: 5.8, color: COLORS.red }
    ];

    // 2025 rainfall as a percentage of the 1991-2020 normal, all-Nepal average (DHM).
    const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const RAIN_2025 = [11.6, 24.9, 69.9, 131.2, 125.7, 91.7, 65.5, 96.6, 122.3, 299.7, 311.3, 0];

    // Share of annual rain by season. Winter is the remainder after the other three.
    const RAIN_SHARE = [
        { label: "Monsoon (Jun\u2013Sep)", value: 79.58, color: COLORS.blue },
        { label: "Pre-monsoon (Mar\u2013May)", value: 12.68, color: COLORS.teal },
        { label: "Post-monsoon (Oct\u2013Nov)", value: 4.25, color: COLORS.amber },
        { label: "Winter (Dec\u2013Feb)", value: 3.49, color: COLORS.grey }
    ];

    // Glaciers of Nepal (ICIMOD, Landsat-based inventory).
    const GLACIERS = {
        years: [1980, 1990, 2000, 2010],
        area: [5168.6, 4506.4, 4210.9, 3902],
        ice: [441.3, 369.6, 343.0, 312],
        count: [3430, 3656, 3765, 3808]
    };

    const GLACIER_METRICS = {
        area: { name: "Glacier area", unit: "km\u00B2", color: COLORS.teal, max: 6000, step: 2000, note: "Total area covered by glaciers" },
        ice: { name: "Estimated ice reserves", unit: "km\u00B3", color: COLORS.blue, max: 500, step: 100, note: "Estimated volume of ice, in cubic kilometres" },
        count: { name: "Number of glaciers", unit: "", color: COLORS.amber, max: 4000, step: 1000, note: "More glaciers, but smaller: melting splits big glaciers into fragments" }
    };

    // Share of Nepal's net greenhouse gas emissions by sector (Third National Communication).
    const EMISSION_SECTORS = [
        { label: "Energy", value: 53, color: COLORS.red },
        { label: "Agriculture, forestry and land use", value: 43, color: COLORS.teal },
        { label: "Waste and industry", value: 4, color: COLORS.grey }
    ];

    // Carbon dioxide at Mauna Loa, yearly averages rounded to 0.1 ppm (NOAA GML).
    const CO2_PPM = [[1960, 316.9], [1970, 325.7], [1980, 338.8], [1990, 354.4], [2000, 369.7], [2010, 389.9], [2020, 414.2], [2024, 424.6]];
    const CO2_PREINDUSTRIAL = 280;

    // ---------- Small helpers ----------

    const esc = value => String(value)
        .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

    const fixed = (n, digits) => Number(n).toFixed(digits === undefined ? 1 : digits);
    const grouped = n => Number(n).toLocaleString("en-US", { maximumFractionDigits: 1 });
    const signed = n => (n > 0 ? "+" : "\u2212") + fixed(Math.abs(n), 1) + "%";
    const MINUS = "\u2212";

    const tip = (title, detail) => `data-tip="${esc(title)}" data-tip2="${esc(detail)}"`;

    // ---------- Chart builders (each returns an SVG string) ----------

    function horizontalBars(o) {

        const W = 560, rowH = 42, top = 8, left = o.left, right = 66, bottom = 40;
        const H = top + o.rows.length * rowH + bottom;
        const X = v => left + v / o.max * (W - left - right);

        let s = `<svg class="dc-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.aria)}">`;

        o.ticks.forEach(t => {
            s += `<line class="chart-grid" x1="${X(t)}" x2="${X(t)}" y1="${top}" y2="${H - bottom}"/>`;
            s += `<text class="chart-text" x="${X(t)}" y="${H - bottom + 18}" text-anchor="middle">${o.fmt(t)}</text>`;
        });

        s += `<text class="chart-text" x="${(left + W - right) / 2}" y="${H - 4}" text-anchor="middle">${esc(o.axis)}</text>`;

        o.rows.forEach((r, i) => {
            const y = top + i * rowH, cy = y + rowH / 2;
            s += `<text class="dc-label${r.strong ? " strong" : ""}" x="${left - 10}" y="${cy + 4}" text-anchor="end">${esc(r.label)}</text>`;
            s += `<rect class="dc-bar dc-grow-x" style="--i:${i}" x="${left}" y="${y + 7}" width="${(X(r.value) - left).toFixed(1)}" height="${rowH - 14}" rx="3" fill="${r.color}" ${tip(r.label, r.tip)}/>`;
            s += `<text class="dc-value" x="${(X(r.value) + 8).toFixed(1)}" y="${cy + 4}">${esc(r.text)}</text>`;
        });

        return s + "</svg>";
    }

    function warmingBars() {

        const rows = WARMING_PER_YEAR.map(d => {
            const decade = d.perYear * 10;
            return {
                label: d.label, value: decade, color: d.color, strong: d.strong,
                text: "+" + fixed(decade, 2),
                tip: `+${fixed(d.perYear, 3)} \u00B0C per year, about +${fixed(decade, 2)} \u00B0C per decade`
            };
        });

        return horizontalBars({
            rows, max: 1, ticks: [0, 0.2, 0.4, 0.6, 0.8, 1], fmt: t => fixed(t, 1), left: 184,
            axis: "Rise in maximum temperature (\u00B0C per decade)",
            aria: "Bar chart of the rise in maximum temperature in Nepal per decade, 1971 to 2014: 0.17 in Parsa, 0.21 in the Tarai, 0.56 across Nepal, 0.86 in the High Himalaya and 0.92 in Manang."
        });
    }

    function warmNightsDots() {

        const W = 560, rowH = 31, top = 8, left = 96, right = 70, bottom = 44;
        const lo = 15.2, hi = 15.7;
        const H = top + WARM_NIGHTS.length * rowH + bottom;
        const X = v => left + (v - lo) / (hi - lo) * (W - left - right);

        let s = `<svg class="dc-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Dot chart of the ten years with the warmest average nights in Nepal since 1981. The five warmest are 2025, 2022, 2024, 2021 and 2023.">`;

        for (let t = 15.2; t <= 15.7001; t += 0.1) {
            s += `<line class="chart-grid" x1="${X(t)}" x2="${X(t)}" y1="${top}" y2="${H - bottom}"/>`;
            s += `<text class="chart-text" x="${X(t)}" y="${H - bottom + 18}" text-anchor="middle">${fixed(t, 1)}</text>`;
        }

        s += `<text class="chart-text" x="${(left + W - right) / 2}" y="${H - 4}" text-anchor="middle">Average nightly low (\u00B0C). Axis starts at 15.2</text>`;

        WARM_NIGHTS.forEach((d, i) => {
            const cy = top + i * rowH + rowH / 2;
            const recent = d[0] >= 2021;
            const color = recent ? COLORS.red : COLORS.grey;
            s += `<text class="dc-label${recent ? " strong" : ""}" x="${left - 12}" y="${cy + 4}" text-anchor="end">${i + 1}. ${d[0]}</text>`;
            s += `<line class="dc-stem dc-fade" style="--i:${i}" x1="${left}" x2="${X(d[1]).toFixed(1)}" y1="${cy}" y2="${cy}" stroke="${color}"/>`;
            s += `<circle class="dc-dot dc-fade" style="--i:${i}" cx="${X(d[1]).toFixed(1)}" cy="${cy}" r="7" fill="${color}" ${tip(String(d[0]), `${fixed(d[1], 2)} \u00B0C average night, rank ${i + 1} since 1981`)}/>`;
            s += `<text class="dc-value" x="${(X(d[1]) + 14).toFixed(1)}" y="${cy + 4}">${fixed(d[1], 2)}</text>`;
        });

        return s + "</svg>";
    }

    function projectionRanges() {

        const W = 560, rowH = 54, top = 8, left = 200, right = 84, bottom = 44;
        const H = top + PROJECTIONS.length * rowH + bottom;
        const X = v => left + v / 6 * (W - left - right);

        let s = `<svg class="dc-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Range chart of projected warming in Nepal. 0.9 to 1.1 degrees for 2016 to 2045, 1.3 to 1.8 for 2036 to 2065, 1.3 to 3.8 by the 2060s and 1.8 to 5.8 by the 2090s.">`;

        for (let t = 0; t <= 6; t++) {
            s += `<line class="chart-grid" x1="${X(t)}" x2="${X(t)}" y1="${top}" y2="${H - bottom}"/>`;
            s += `<text class="chart-text" x="${X(t)}" y="${H - bottom + 18}" text-anchor="middle">+${t}</text>`;
        }

        s += `<text class="chart-text" x="${(left + W - right) / 2}" y="${H - 4}" text-anchor="middle">Projected rise in yearly mean temperature (\u00B0C)</text>`;

        PROJECTIONS.forEach((d, i) => {
            const y = top + i * rowH, cy = y + rowH / 2;
            s += `<text class="dc-label strong" x="${left - 12}" y="${cy - 2}" text-anchor="end">${esc(d.title)}</text>`;
            s += `<text class="dc-sub" x="${left - 12}" y="${cy + 14}" text-anchor="end">${esc(d.sub)}</text>`;
            s += `<rect class="dc-bar dc-grow-x" style="--i:${i}" x="${X(d.lo).toFixed(1)}" y="${y + 13}" width="${(X(d.hi) - X(d.lo)).toFixed(1)}" height="${rowH - 26}" rx="4" fill="${d.color}" ${tip(d.title, `+${d.lo} to +${d.hi} \u00B0C (${d.sub})`)}/>`;
            s += `<text class="dc-value" x="${(X(d.hi) + 8).toFixed(1)}" y="${cy + 4}">${d.lo}\u2013${d.hi}</text>`;
        });

        return s + "</svg>";
    }

    function rainByMonth() {

        const W = 600, H = 310, m = { t: 26, r: 16, b: 36, l: 48 };
        const yMax = 350;
        const plotW = W - m.l - m.r;
        const Y = v => H - m.b - v / yMax * (H - m.t - m.b);
        const slot = plotW / 12, barW = slot * 0.62;

        let s = `<svg class="dc-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Bar chart of Nepal's 2025 rainfall by month as a percentage of normal. Wet months: April 131 percent, May 126, September 122, October 300 and November 311. Very dry: January 12, February 25, March 70, July 66 and December 0.">`;

        [0, 100, 200, 300].forEach(t => {
            s += `<line class="chart-grid" x1="${m.l}" x2="${W - m.r}" y1="${Y(t)}" y2="${Y(t)}"/>`;
            s += `<text class="chart-text" x="${m.l - 8}" y="${Y(t) + 4}" text-anchor="end">${t}%</text>`;
        });

        RAIN_2025.forEach((v, i) => {
            const x = m.l + i * slot + (slot - barW) / 2;
            const color = v >= 110 ? COLORS.blue : v <= 90 ? COLORS.amber : COLORS.grey;
            const kind = v >= 110 ? "wetter than normal" : v <= 90 ? "drier than normal" : "near normal";
            const h = Math.max(0, Y(0) - Y(v));
            s += `<rect class="dc-bar dc-grow-y" style="--i:${i}" x="${x.toFixed(1)}" y="${Y(v).toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="3" fill="${color}" ${tip(MONTHS[i] + " 2025", `${fixed(v, 1)}% of normal rainfall (${kind})`)}/>`;
            s += `<text class="dc-value dc-fade" style="--i:${i}" x="${(x + barW / 2).toFixed(1)}" y="${(Y(v) - 6).toFixed(1)}" text-anchor="middle">${Math.round(v)}%</text>`;
            s += `<text class="chart-text" x="${(x + barW / 2).toFixed(1)}" y="${H - m.b + 18}" text-anchor="middle">${MONTHS[i]}</text>`;
        });

        s += `<line class="chart-ref" x1="${m.l}" x2="${W - m.r}" y1="${Y(100)}" y2="${Y(100)}"/>`;
        s += `<text class="chart-head" x="${m.l + 6}" y="${Y(100) - 6}">Normal = 100%</text>`;

        return s + "</svg>";
    }

    function monsoonCalendar() {

        const W = 560, H = 190, left = 170, right = 20;
        const doy = (month, day) => Math.round((Date.UTC(2025, month - 1, day) - Date.UTC(2025, 0, 1)) / 864e5);
        const start = doy(5, 15), end = doy(10, 20);
        const X = d => left + (d - start) / (end - start) * (W - left - right);

        const rows = [
            { title: "Normal season", dates: "13 Jun to 2 Oct", from: doy(6, 13), to: doy(10, 2), days: 112, color: COLORS.grey },
            { title: "Monsoon 2025", dates: "29 May to 10 Oct", from: doy(5, 29), to: doy(10, 10), days: 135, color: COLORS.blue }
        ];

        let s = `<svg class="dc-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Monsoon calendar. The normal season runs 13 June to 2 October, 112 days. In 2025 it ran 29 May to 10 October, 135 days, which is 23 days longer.">`;

        [["Jun", 6], ["Jul", 7], ["Aug", 8], ["Sep", 9], ["Oct", 10]].forEach(([name, month]) => {
            const x = X(doy(month, 1));
            s += `<line class="chart-grid" x1="${x}" x2="${x}" y1="14" y2="${H - 46}"/>`;
            s += `<text class="chart-text" x="${x}" y="${H - 28}" text-anchor="middle">1 ${name}</text>`;
        });

        rows.forEach((r, i) => {
            const y = 26 + i * 62;
            s += `<text class="dc-label strong" x="${left - 12}" y="${y + 18}" text-anchor="end">${r.title}</text>`;
            s += `<text class="dc-sub" x="${left - 12}" y="${y + 35}" text-anchor="end">${r.dates}</text>`;
            s += `<rect class="dc-bar dc-grow-x" style="--i:${i * 2}" x="${X(r.from).toFixed(1)}" y="${y}" width="${(X(r.to) - X(r.from)).toFixed(1)}" height="40" rx="5" fill="${r.color}" ${tip(r.title, `${r.dates}, ${r.days} days`)}/>`;
            s += `<text class="dc-inbar dc-fade" style="--i:${i * 2 + 2}" x="${((X(r.from) + X(r.to)) / 2).toFixed(1)}" y="${y + 25}" text-anchor="middle">${r.days} days</text>`;
        });

        s += `<text class="chart-text" x="${(left + W - right) / 2}" y="${H - 6}" text-anchor="middle">Onset is recorded in eastern Nepal</text>`;

        return s + "</svg>";
    }

    function donut(o) {

        const W = 560, H = 250, cx = 120, cy = 125, r = 80, sw = 36;
        const C = 2 * Math.PI * r;
        const total = o.segs.reduce((a, d) => a + d.value, 0);
        let acc = 0;

        let s = `<svg class="dc-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.aria)}">`;
        s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#e6eef3" stroke-width="${sw}"/>`;

        o.segs.forEach((d, i) => {
            const len = Math.max(0, d.value / total * C - 2);
            s += `<circle class="dc-seg" style="--len:${len.toFixed(2)};--c:${C.toFixed(2)};--off:${(-acc / total * C).toFixed(2)};--i:${i}" cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${d.color}" stroke-width="${sw}" transform="rotate(-90 ${cx} ${cy})" ${tip(d.label, `${fixed(d.value / total * 100, d.value < 10 ? 1 : 0)}% of the total`)}/>`;
            acc += d.value;
        });

        s += `<text class="dc-big" x="${cx}" y="${cy + 6}" text-anchor="middle">${esc(o.centerBig)}</text>`;
        s += `<text class="dc-sub" x="${cx}" y="${cy + 26}" text-anchor="middle">${esc(o.centerSmall)}</text>`;

        const lx = 250, rowH = 46;
        const y0 = cy - (o.segs.length * rowH) / 2 + 6;

        o.segs.forEach((d, i) => {
            const y = y0 + i * rowH;
            s += `<rect x="${lx}" y="${y}" width="14" height="14" rx="3" fill="${d.color}"/>`;
            s += `<text class="dc-label strong" x="${lx + 24}" y="${y + 12}">${esc(d.label)}</text>`;
            s += `<text class="dc-sub" x="${lx + 24}" y="${y + 30}">${esc(o.legendText(d, total))}</text>`;
        });

        return s + "</svg>";
    }

    function rainShareDonut() {
        return donut({
            segs: RAIN_SHARE, centerBig: "\u224880%", centerSmall: "monsoon",
            legendText: d => fixed(d.value, 1) + "% of yearly rain",
            aria: "Donut chart of when Nepal's rain falls: about 80 percent in the monsoon, 13 percent pre-monsoon, 4 percent post-monsoon and 3 percent in winter."
        });
    }

    function emissionsDonut() {
        return donut({
            segs: EMISSION_SECTORS, centerBig: "53%", centerSmall: "from energy",
            legendText: d => d.value + "% of net emissions",
            aria: "Donut chart of Nepal's net greenhouse gas emissions by sector: 53 percent energy, 43 percent agriculture, forestry and land use, and 4 percent waste and industry."
        });
    }

    function perPersonBars() {
        return horizontalBars({
            rows: [
                { label: "Nepal (2024)", value: 0.63, color: COLORS.teal, strong: true, text: "0.63 t", tip: "0.63 tonnes of CO\u2082 per person" },
                { label: "World average", value: 4.7, color: COLORS.grey, text: "\u22484.7 t", tip: "Just under 5 tonnes of CO\u2082 per person" }
            ],
            max: 5, ticks: [0, 1, 2, 3, 4, 5], fmt: t => String(t), left: 130,
            axis: "Tonnes of CO\u2082 per person per year",
            aria: "Bar chart of CO2 emissions per person: Nepal 0.63 tonnes in 2024, the world average about 4.7 tonnes."
        });
    }

    function glacierSvg(key) {

        const metric = GLACIER_METRICS[key], values = GLACIERS[key];
        const W = 560, H = 300, m = { t: 28, r: 16, b: 38, l: 58 };
        const plotW = W - m.l - m.r;
        const Y = v => H - m.b - v / metric.max * (H - m.t - m.b);
        const slot = plotW / values.length, barW = slot * 0.56;

        let s = `<svg class="dc-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(`${metric.name} of Nepal's glaciers: ${GLACIERS.years.map((y, i) => `${grouped(values[i])} in ${y}`).join(", ")}.`)}">`;

        for (let t = 0; t <= metric.max; t += metric.step) {
            s += `<line class="chart-grid" x1="${m.l}" x2="${W - m.r}" y1="${Y(t)}" y2="${Y(t)}"/>`;
            s += `<text class="chart-text" x="${m.l - 8}" y="${Y(t) + 4}" text-anchor="end">${grouped(t)}</text>`;
        }

        if (metric.unit) s += `<text class="chart-text" x="${m.l}" y="14">${esc(metric.unit)}</text>`;

        values.forEach((v, i) => {
            const x = m.l + i * slot + (slot - barW) / 2;
            s += `<rect class="dc-bar dc-grow-y" style="--i:${i}" x="${x.toFixed(1)}" y="${Y(v).toFixed(1)}" width="${barW.toFixed(1)}" height="${(Y(0) - Y(v)).toFixed(1)}" rx="3" fill="${metric.color}" ${tip(String(GLACIERS.years[i]), `${grouped(v)} ${metric.unit}`.trim())}/>`;
            s += `<text class="dc-value dc-fade" style="--i:${i}" x="${(x + barW / 2).toFixed(1)}" y="${(Y(v) - 7).toFixed(1)}" text-anchor="middle">${grouped(v)}</text>`;
            s += `<text class="chart-text" x="${(x + barW / 2).toFixed(1)}" y="${H - m.b + 20}" text-anchor="middle">${GLACIERS.years[i]}</text>`;
        });

        return s + "</svg>";
    }

    function glacierDelta(key) {
        const values = GLACIERS[key], metric = GLACIER_METRICS[key];
        const change = (values[values.length - 1] / values[0] - 1) * 100;
        return `<p class="dc-delta"><strong class="${change < 0 ? "down" : "up"}">${signed(change)}</strong> between 1980 and 2010. ${esc(metric.note)}.</p>`;
    }

    function co2Line() {

        const W = 900, H = 400, m = { t: 30, r: 40, b: 46, l: 62 };
        const x0 = 1955, x1 = 2030, y0 = 260, y1 = 440;
        const X = yr => m.l + (yr - x0) / (x1 - x0) * (W - m.l - m.r);
        const Y = ppm => H - m.b - (ppm - y0) / (y1 - y0) * (H - m.t - m.b);

        let s = `<svg class="dc-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Line chart of atmospheric carbon dioxide at Mauna Loa, rising from about 317 parts per million in 1960 to 425 in 2024, compared with about 280 before the Industrial Revolution.">`;

        for (let t = 280; t <= 440; t += 40) {
            s += `<line class="chart-grid" x1="${m.l}" x2="${W - m.r}" y1="${Y(t)}" y2="${Y(t)}"/>`;
            s += `<text class="chart-text" x="${m.l - 10}" y="${Y(t) + 4}" text-anchor="end">${t}</text>`;
        }

        for (let yr = 1960; yr <= 2020; yr += 10) {
            s += `<text class="chart-text" x="${X(yr)}" y="${H - m.b + 24}" text-anchor="middle">${yr}</text>`;
        }

        s += `<text class="chart-text" transform="rotate(-90)" x="${-(m.t + (H - m.t - m.b) / 2)}" y="16" text-anchor="middle">CO\u2082 in the air (ppm)</text>`;

        // Added CO2: the area between the pre-industrial level and the measured curve
        const top = CO2_PPM.map(p => `${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`);
        const last = CO2_PPM[CO2_PPM.length - 1], first = CO2_PPM[0];
        s += `<polygon class="dc-area dc-fade" points="${top.join(" ")} ${X(last[0]).toFixed(1)},${Y(CO2_PREINDUSTRIAL)} ${X(first[0]).toFixed(1)},${Y(CO2_PREINDUSTRIAL)}"/>`;

        s += `<line class="chart-ref" x1="${m.l}" x2="${W - m.r}" y1="${Y(CO2_PREINDUSTRIAL)}" y2="${Y(CO2_PREINDUSTRIAL)}"/>`;
        s += `<text class="chart-text" x="${X(1962)}" y="${Y(CO2_PREINDUSTRIAL) - 8}">About 280 ppm before the Industrial Revolution</text>`;

        s += `<polyline class="dc-line dc-draw" pathLength="1" points="${top.join(" ")}"/>`;

        CO2_PPM.forEach((p, i) => {
            const big = i === CO2_PPM.length - 1;
            s += `<circle class="dc-dot dc-fade" style="--i:${i}" cx="${X(p[0]).toFixed(1)}" cy="${Y(p[1]).toFixed(1)}" r="${big ? 7 : 5}" fill="${COLORS.red}" ${tip(String(p[0]), `${fixed(p[1], 1)} ppm (${signed((p[1] / CO2_PREINDUSTRIAL - 1) * 100)} vs 280)`)}/>`;
        });

        s += `<text class="chart-head" x="${X(2024) - 12}" y="${Y(last[1]) - 14}" text-anchor="end">2024: ${fixed(last[1], 1)} ppm</text>`;
        s += `<text class="dc-sub dc-fade" x="${X(1990)}" y="${Y(300)}" text-anchor="middle">+${Math.round(last[1] - CO2_PREINDUSTRIAL)} ppm added since pre-industrial times</text>`;

        return s + "</svg>";
    }

    // ---------- Cards and panels (HTML strings) ----------

    function dataTable(table) {
        if (!table) return "";
        const head = table.head.map(h => `<th scope="col">${esc(h)}</th>`).join("");
        const rows = table.rows.map(r =>
            "<tr>" + r.map((cell, i) => i === 0 ? `<th scope="row">${esc(cell)}</th>` : `<td>${esc(cell)}</td>`).join("") + "</tr>"
        ).join("");
        return `<details class="dc-data"><summary>View the data</summary><div class="dc-table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div></details>`;
    }

    function sourceLinks(keys) {
        return keys.map(k => `<a href="${esc(SOURCES[k].url)}" target="_blank" rel="noopener noreferrer">${esc(SOURCES[k].label)}</a>`).join("; ");
    }

    function card(o) {
        return `<figure class="dc-card dc-anim${o.wide ? " dc-wide" : ""}" id="${o.id}">
            <h3 class="dc-title">${esc(o.title)}</h3>
            <p class="dc-lede">${esc(o.lede)}</p>
            ${o.controls || ""}
            <div class="dc-plot" id="${o.id}Plot">${o.svg}${o.after || ""}</div>
            ${o.legend || ""}
            <figcaption>${o.note ? `<span>${esc(o.note)}</span> ` : ""}<span class="dc-src">Source: ${sourceLinks(o.sources)}.</span></figcaption>
            ${dataTable(o.table)}
        </figure>`;
    }

    function facts(o) {
        return `<aside class="dc-card dc-facts${o.wide ? " dc-wide" : ""}" aria-label="${esc(o.title)}">
            <h3 class="dc-title">${esc(o.title)}</h3>
            <ul>${o.items.map(i => `<li>${i}</li>`).join("")}</ul>
            <p class="dc-src">Source: ${sourceLinks(o.sources)}.</p>
        </aside>`;
    }

    const legendRow = items => `<ul class="dc-legend">${items.map(i => `<li><span style="background:${i[0]}"></span>${esc(i[1])}</li>`).join("")}</ul>`;

    function glacierToggle() {
        return `<div class="dc-toggle" role="group" aria-label="Choose a glacier measure">` +
            Object.keys(GLACIER_METRICS).map((k, i) =>
                `<button type="button" data-glacier="${k}" aria-pressed="${i === 0}">${esc(GLACIER_METRICS[k].name)}</button>`
            ).join("") + `</div>`;
    }

    const TABS = [
        { id: "temp", label: "Temperature" },
        { id: "rain", label: "Rain and monsoon" },
        { id: "ice", label: "Glaciers" },
        { id: "emissions", label: "Emissions and outlook" }
    ];

    function panelCards() {

        return {

            temp: [
                card({
                    id: "chartWarming",
                    title: "The mountains are warming fastest",
                    lede: "Rise in annual maximum temperature per decade, 1971\u20132014.",
                    svg: warmingBars(),
                    note: "The trend is steepest in the High Himalaya and lowest on the southern plains.",
                    sources: ["dhm17"],
                    table: {
                        head: ["Place", "\u00B0C per year", "\u00B0C per decade"],
                        rows: WARMING_PER_YEAR.map(d => [d.label, fixed(d.perYear, 3), fixed(d.perYear * 10, 2)])
                    }
                }),
                card({
                    id: "chartNights",
                    title: "Nights are the warmest on record",
                    lede: "The five years with the warmest average nights are 2021 to 2025.",
                    svg: warmNightsDots(),
                    note: "All-Nepal annual average minimum temperature, 1981\u20132025.",
                    sources: ["dhm25"],
                    table: {
                        head: ["Rank", "Year", "Average night low (\u00B0C)"],
                        rows: WARM_NIGHTS.map((d, i) => [String(i + 1), String(d[0]), fixed(d[1], 2)])
                    }
                }),
                card({
                    id: "chartProjections",
                    title: "How much more could Nepal warm?",
                    lede: "Projected rise in yearly mean temperature. The range shows how much depends on future emissions.",
                    wide: true,
                    svg: projectionRanges(),
                    legend: legendRow([[COLORS.teal, "Near-term projections"], [COLORS.red, "Long-term range of climate models"]]),
                    note: "The studies use different baselines and model generations, so compare the ranges, not exact values.",
                    sources: ["projections"],
                    table: {
                        head: ["Period", "Low (\u00B0C)", "High (\u00B0C)", "Study"],
                        rows: PROJECTIONS.map(d => [d.title, String(d.lo), String(d.hi), d.sub])
                    }
                })
            ],

            rain: [
                card({
                    id: "chartRain",
                    title: "2025: a year of extremes in the rain",
                    lede: "Monthly rainfall as a percentage of normal (1991\u20132020). Bars above the line are wetter than normal.",
                    wide: true,
                    svg: rainByMonth(),
                    legend: legendRow([[COLORS.blue, "Wetter than normal (above 110%)"], [COLORS.grey, "Near normal"], [COLORS.amber, "Drier than normal (below 90%)"]]),
                    note: "The year as a whole was near normal, but it arrived as very dry months followed by extreme downpours.",
                    sources: ["dhm25"],
                    table: {
                        head: ["Month", "Rainfall, % of normal"],
                        rows: MONTHS.map((m, i) => [m + " 2025", fixed(RAIN_2025[i], 1)])
                    }
                }),
                card({
                    id: "chartMonsoon",
                    title: "A monsoon that ran 23 days long",
                    lede: "It arrived 15 days early and left 8 days late.",
                    svg: monsoonCalendar(),
                    sources: ["dhm25"],
                    table: {
                        head: ["Season", "Onset", "Withdrawal", "Days"],
                        rows: [["Normal", "13 Jun", "2 Oct", "112"], ["2025", "29 May", "10 Oct", "135"]]
                    }
                }),
                card({
                    id: "chartRainShare",
                    title: "Nepal lives by the monsoon",
                    lede: "About four-fifths of a year's rain falls from June to September.",
                    svg: rainShareDonut(),
                    note: "Winter is the remainder after the other three seasons.",
                    sources: ["rainShare"],
                    table: {
                        head: ["Season", "Share of yearly rain (%)"],
                        rows: RAIN_SHARE.map(d => [d.label, fixed(d.value, 1)])
                    }
                }),
                facts({
                    id: "factsRain",
                    title: "Nepal's weather in 2025",
                    wide: true,
                    items: [
                        "<strong>22 days</strong> above 40 \u00B0C, mostly across the southern plains between April and June.",
                        "Winter rain was only <strong>20.6%</strong> of normal, the third dry winter in a row.",
                        "On 5 October, Birganj recorded <strong>294.5 mm</strong> in a single day. Landslides and floods in that spell killed dozens of people."
                    ],
                    sources: ["dhm25"]
                })
            ],

            ice: [
                card({
                    id: "chartGlaciers",
                    title: "Nepal's glaciers are shrinking",
                    lede: "Satellite surveys of every glacier in Nepal, decade by decade.",
                    controls: glacierToggle(),
                    svg: glacierSvg("area"),
                    after: glacierDelta("area"),
                    sources: ["icimod", "icimodReport"],
                    table: {
                        head: ["Year", "Glaciers", "Area (km\u00B2)", "Ice reserves (km\u00B3)"],
                        rows: GLACIERS.years.map((y, i) => [String(y), grouped(GLACIERS.count[i]), grouped(GLACIERS.area[i]), grouped(GLACIERS.ice[i])])
                    }
                }),
                facts({
                    id: "factsIce",
                    title: "Why it matters",
                    items: [
                        "In 2010 Nepal had <strong>3,808 glaciers</strong> covering 3,902 km\u00B2, holding an estimated 312 km\u00B3 of ice.",
                        "About <strong>90%</strong> of the glacier area lies between 4,500 and 6,500 metres.",
                        "Loss was fastest from 1980 to 1990, almost <strong>twice</strong> the pace of each later decade.",
                        "The largest, Ngojumba in the Dudh Koshi basin, covers <strong>79 km\u00B2</strong>.",
                        "Meltwater fills growing glacial lakes, which raises the risk of outburst floods downstream."
                    ],
                    sources: ["icimodReport"]
                })
            ],

            emissions: [
                card({
                    id: "chartSectors",
                    title: "Where Nepal's emissions come from",
                    lede: "Share of net greenhouse gas emissions by sector.",
                    svg: emissionsDonut(),
                    note: "Inventories differ by year and method. The government's 2021 strategy puts 2019 net CO\u2082 at 54% energy and 46% other.",
                    sources: ["tnc"],
                    table: {
                        head: ["Sector", "Share (%)"],
                        rows: EMISSION_SECTORS.map(d => [d.label, String(d.value)])
                    }
                }),
                card({
                    id: "chartPerPerson",
                    title: "A very small footprint",
                    lede: "Fossil CO\u2082 per person. Nepal also produced only about 0.05% of the world's CO\u2082 in 2024.",
                    svg: perPersonBars(),
                    note: "Small emitter, big exposure: Nepal contributes little to warming yet feels its effects strongly.",
                    sources: ["owidNepal", "owidWorld"],
                    table: {
                        head: ["Place", "Tonnes of CO\u2082 per person"],
                        rows: [["Nepal (2024)", "0.63"], ["World average (about)", "4.7"]]
                    }
                }),
                facts({
                    id: "factsNetZero",
                    title: "Nepal's climate pledges",
                    wide: true,
                    items: [
                        "<strong>Net zero by 2045</strong>: the goal set in Nepal's Long-term Strategy for Net-zero Emissions (2021).",
                        "Nepal's third national climate plan aims to cut emissions <strong>17.12% by 2030</strong> and <strong>26.79% by 2035</strong> compared with business as usual.",
                        "Nepal's government says that, with clean-energy trade, it could reach net zero sooner than 2045."
                    ],
                    sources: ["lts", "ndc3"]
                })
            ]
        };
    }

    function nepalTabsHtml() {
        return TABS.map((t, i) =>
            `<button type="button" class="dc-tab" role="tab" id="tab-${t.id}" data-tab="${t.id}" aria-controls="panel-${t.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${esc(t.label)}</button>`
        ).join("");
    }

    function nepalPanelsHtml() {
        const cards = panelCards();
        return TABS.map((t, i) =>
            `<div class="dc-panel" role="tabpanel" id="panel-${t.id}" aria-labelledby="tab-${t.id}"${i === 0 ? "" : " hidden"}><div class="dc-grid">${cards[t.id].join("")}</div></div>`
        ).join("");
    }

    // ---------- Browser behaviour ----------

    function initTabs(tabs, panels) {

        const buttons = Array.from(tabs.querySelectorAll(".dc-tab"));

        function select(button, focus) {

            buttons.forEach(b => {
                const on = b === button;
                b.setAttribute("aria-selected", String(on));
                b.tabIndex = on ? 0 : -1;
                const panel = document.getElementById("panel-" + b.dataset.tab);
                panel.hidden = !on;
                // Hidden charts reset, so they animate again when you come back to them
                if (!on) panel.querySelectorAll(".dc-anim").forEach(c => c.classList.remove("in"));
            });

            if (focus) button.focus();
        }

        buttons.forEach((b, i) => {
            b.addEventListener("click", () => select(b, false));
            b.addEventListener("keydown", event => {
                let target = null;
                if (event.key === "ArrowRight") target = buttons[(i + 1) % buttons.length];
                if (event.key === "ArrowLeft") target = buttons[(i - 1 + buttons.length) % buttons.length];
                if (event.key === "Home") target = buttons[0];
                if (event.key === "End") target = buttons[buttons.length - 1];
                if (target) { event.preventDefault(); select(target, true); }
            });
        });
    }

    function initGlacierToggle() {

        const host = document.getElementById("chartGlaciersPlot");
        const buttons = document.querySelectorAll("[data-glacier]");

        if (!host || !buttons.length) return;

        buttons.forEach(button => {
            button.addEventListener("click", () => {
                buttons.forEach(b => b.setAttribute("aria-pressed", String(b === button)));
                const key = button.dataset.glacier;
                const card = document.getElementById("chartGlaciers");
                host.innerHTML = glacierSvg(key) + glacierDelta(key);
                // Replay the bars growing
                card.classList.remove("in");
                void card.offsetWidth;
                card.classList.add("in");
            });
        });
    }

    function initReveal() {

        const targets = document.querySelectorAll(".dc-anim");

        if (!("IntersectionObserver" in window)) {
            targets.forEach(t => t.classList.add("in"));
            return;
        }

        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) entry.target.classList.add("in");
            });
        }, { threshold: 0.25 });

        targets.forEach(t => observer.observe(t));
    }

    function initTooltips() {

        const box = document.createElement("div");
        box.className = "dc-tip";
        box.setAttribute("role", "tooltip");
        box.hidden = true;
        document.body.appendChild(box);

        let current = null;

        function place(x, y) {
            const pad = 14, w = box.offsetWidth, h = box.offsetHeight;
            let left = x + pad, top = y - h - pad;
            if (left + w > window.innerWidth - 8) left = x - w - pad;
            if (left < 8) left = 8;
            if (top < 8) top = y + pad;
            box.style.left = left + "px";
            box.style.top = top + "px";
        }

        function show(el, x, y) {
            const title = document.createElement("strong");
            const detail = document.createElement("span");
            title.textContent = el.getAttribute("data-tip");
            detail.textContent = el.getAttribute("data-tip2") || "";
            box.replaceChildren(title, detail);
            box.hidden = false;
            place(x, y);
        }

        function hide() { box.hidden = true; current = null; }

        document.addEventListener("pointerover", event => {
            const el = event.target.closest && event.target.closest("[data-tip]");
            if (el) { current = el; show(el, event.clientX, event.clientY); }
        });

        document.addEventListener("pointermove", event => {
            if (current && !box.hidden) place(event.clientX, event.clientY);
        });

        document.addEventListener("pointerout", event => {
            if (current && !(event.relatedTarget && current.contains(event.relatedTarget))) hide();
        });

        window.addEventListener("scroll", hide, { passive: true });
    }

    function init() {

        const tabs = document.getElementById("nepalTabs");
        const panels = document.getElementById("nepalPanels");

        if (tabs && panels) {
            tabs.innerHTML = nepalTabsHtml();
            panels.insertAdjacentHTML("beforeend", nepalPanelsHtml());
            initTabs(tabs, panels);
            initGlacierToggle();
        }

        const co2 = document.getElementById("co2Chart");
        if (co2) co2.innerHTML = co2Line();

        initReveal();
        initTooltips();
    }

    if (typeof document !== "undefined") {
        if (document.readyState === "loading") {
            document.addEventListener("DOMContentLoaded", init);
        } else {
            init();
        }
    }

    // Lets the chart builders be tested in Node without a browser
    if (typeof module !== "undefined" && module.exports) {
        module.exports = { nepalTabsHtml, nepalPanelsHtml, co2Line, glacierSvg, glacierDelta };
    }

})();
