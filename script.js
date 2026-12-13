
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
