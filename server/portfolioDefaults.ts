import type { PortfolioContent } from "../shared/portfolio.js";
import { defaultPages } from "../shared/defaultPages.js";

/**
 * Built-in defaults for the portfolio content document.
 * Mirrors the content previously hard-coded in the client so the first
 * database seed — and any database outage fallback — matches the live site.
 */
export const defaultPortfolioContent: PortfolioContent = {
  profile: {
    name: "Adepu Kumaraswamy",
    roleLine: "B.Tech CSE student",
    heroLine1: "Software for *real needs.*",
    heroLine2: "Built with curiosity.",
    heroIntro:
      "I’m learning full-stack development and exploring AI, with a focus on practical software people can use.",
    location: "Hyderabad, India",
    email: "adepukumaraswamy22@gmail.com",
    phoneDisplay: "+91 62812 68102",
    phoneHref: "tel:+916281268102",
    github: "https://github.com/Kumaraswamy7",
    linkedin: "https://www.linkedin.com/in/adepu-kumaraswamy",

    resumeUrl: "/Adepu-Kumaraswamy-Resume.pdf",
  },
  projects: [
    {
      slug: "monverse",
      number: "01",
      title: "MONVERSE",
      tier: "featured",
      category: "interactive",
      categoryLabel: "Pokémon data explorer",
      summary:
        "A Pokémon explorer that turns PokéAPI data into a set of browsable, connected views—not an anime catalogue.",
      overview:
        "MONVERSE is a data-rich React application built around PokéAPI v2. Visitors can browse a Pokédex, open Pokémon details, and follow the data into related types, moves, abilities, and evolutions. The interface also keeps a small set of personal browsing state in the browser.",
      technologies: ["React 19", "JavaScript", "Tailwind CSS 4", "Vite", "PokéAPI v2"],
      features: [
        "Search and filter the Pokédex by name, number, type, and generation, then sort results or switch between grid and list layouts.",
        "Open species details for API-provided descriptions, stats, abilities, moves, forms, and evolution requirements.",
        "Browse related type, move, ability, and evolution pages through the app's routes.",
        "Save favourites and recent visits in local storage; the recent list is capped at eight entries.",
        "Use a shared API client with in-memory and size-limited local-storage caching, plus duplicate in-flight request sharing when no abort signal is used.",
      ],
      skills: ["React interface composition", "REST API integration", "Client-side caching", "Browser storage"],
      furtherDirection:
        "For another iteration, I would add explicit empty-content handling for API records without English flavor text and verify CORS behavior in the final hosting environment—both are noted as API caveats in the project README.",
      source: "https://github.com/Kumaraswamy7/MONVERSE",
      demo: "https://monverse-kumarswamy7.vercel.app/",
      artwork: "monverse",
    },
    {
      slug: "discrete-math-playground",
      number: "02",
      title: "Discrete Math Playground",
      tier: "featured",
      category: "interactive",
      categoryLabel: "Interactive learning tool",
      summary:
        "A hands-on learning space with interactive explorations across five areas of discrete mathematics.",
      overview:
        "The project organizes discrete mathematics into separate topic hubs rather than one long lesson. Small controls and visual demonstrations let visitors change values, compare outputs, and explore how ideas such as truth tables, set operations, counting, and graph structure behave.",
      technologies: ["React 19", "JavaScript", "JSX", "Vite", "Tailwind CSS"],
      features: [
        "Explore five hubs: logic, sets and relations, algebraic structures, combinatorics, and graph theory.",
        "Change truth values and logical connectives to see evaluated results update in the logic hub.",
        "Try set-notation examples and operations, with related sections for relations, functions, proofs, and quizzes.",
        "Use interactive combinatorics examples and a graph canvas where connecting or disconnecting edges updates node degrees.",
        "Choose cycle-graph and complete-graph presets, with additional sections for traversal, paths, spanning trees, and coloring.",
      ],
      skills: ["React component design", "Interactive state", "Visual explanation", "Mathematical problem solving"],
      furtherDirection:
        "A useful next step would be project-specific setup and learning documentation, plus targeted interaction tests. The repository's current README is still the generic Vite starter text.",
      source: "https://github.com/Kumaraswamy7/discrete-math-playground",
      demo: "https://discrete-math-playground.vercel.app/",
      artwork: "math",
    },
    {
      slug: "weather-monitoring",
      number: "03",
      title: "Weather Monitoring",
      tier: "featured",
      category: "web",
      categoryLabel: "API-connected web app",
      summary:
        "A browser-based flow for choosing a country and city, then requesting current weather conditions for that location.",
      overview:
        "This HTML, CSS, and JavaScript project connects location selection to weather data. The page loads country and city choices, updates a country flag as the selection changes, and submits the chosen location to a current-weather API.",
      technologies: ["HTML", "CSS", "JavaScript", "CountriesNow API", "WeatherAPI"],
      features: [
        "Load country and city options from the CountriesNow service, with India selected by default when it is available.",
        "Refresh the city choices and country flag when a visitor changes country.",
        "Request current conditions for the selected city and country through WeatherAPI.",
        "Display temperature, condition, wind, pressure, humidity, cloud percentage, and UV when present in the response.",
        "Show loading, invalid-selection, and request-failure messages in the interface.",
      ],
      skills: ["JavaScript DOM work", "API integration", "Asynchronous UI states", "Form and selection handling"],
      furtherDirection:
        "Before a production deployment, I would move provider credentials behind a server-side proxy, then add tests around failed and incomplete API responses.",
      source: "https://github.com/Kumaraswamy7/Check-Whether-Now",
      demo: "https://kumaraswamy7.github.io/Check-Whether-Now/",
      artwork: "weather",
    },
    {
      slug: "interactive-world-map",
      number: "04",
      title: "Interactive World Map",
      tier: "featured",
      category: "interactive",
      categoryLabel: "Map-based data exploration",
      summary:
        "A clickable world map that opens a country panel with basic and deeper reference information.",
      overview:
        "The page pairs an amCharts world map with a separate country-details panel. Selecting a country starts a lookup and fills the panel with country attributes assembled from public data sources, including a fallback dataset for country details.",
      technologies: ["HTML", "CSS", "JavaScript", "amCharts 4", "REST Countries", "World Bank API"],
      features: [
        "Render selectable country polygons on a Miller-projection world map.",
        "Open a country panel with Basic Info and Depth Info sections.",
        "Read country attributes from REST Countries, with a JSON dataset fallback when needed.",
        "Use World Bank data for population and Wikimedia Commons for coat-of-arms imagery.",
        "Build Google Maps and OpenStreetMap links from available coordinates.",
      ],
      skills: ["Interactive map integration", "Multi-source data handling", "DOM updates", "Fallback-oriented API work"],
      furtherDirection:
        "A next pass could make the data-source fallbacks more explicit to visitors and add focused checks for country lookups.",
      source: "https://github.com/Kumaraswamy7/Interactive_World_Map",
      demo: "https://kumaraswamy7.github.io/Interactive_World_Map/",
      artwork: "map",
    },
    {
      slug: "tic-tac-toe",
      number: "05",
      title: "Tic-Tac-Toe",
      tier: "featured",
      category: "game",
      categoryLabel: "Two-player browser game",
      summary:
        "A small two-player game with alternating turns, win detection, draw handling, and a fresh-game flow.",
      overview:
        "This compact browser game uses HTML, CSS, and JavaScript to create a 3×3 board and manage each move. The main logic checks the eight possible winning lines and identifies a draw when all squares are filled without a winner.",
      technologies: ["HTML", "CSS", "JavaScript", "DOM APIs"],
      features: [
        "Create the nine board cells in JavaScript and let two players take alternating turns.",
        "Check rows, columns, and diagonals for a three-in-a-row result.",
        "Detect a draw when the board is full without a winning line.",
        "Show an in-page outcome and stop further moves until a new game starts.",
        "Offer reset and new-game controls.",
      ],
      skills: ["JavaScript state and events", "Game rules", "DOM manipulation", "CSS layout"],
      furtherDirection:
        "I would extend this with keyboard-first board controls and small automated checks for win, draw, and reset states.",
      source: "https://github.com/Kumaraswamy7/Tic-Tac-Toe",
      artwork: "tic-tac-toe",
    },
    {
      slug: "food-cards",
      number: "06",
      title: "Food Cards",
      tier: "mini",
      category: "mini",
      categoryLabel: "Mini React build · Components",
      summary:
        "A small React practice build that renders food items as reusable cards.",
      overview:
        "Food Cards is one of the small React builds I made while learning components. It presents a set of food items as individual cards so the layout of each item can be reused and adjusted in one place.",
      technologies: ["React", "JavaScript", "CSS"],
      features: [
        "Render a collection of food items as repeated card components.",
        "Keep each item's presentation consistent through a shared card layout.",
        "Practise mapping data into a list of React components.",
      ],
      skills: ["React components", "Rendering lists", "CSS layout"],
      furtherDirection:
        "Next, I would connect this pattern to a small dataset with search and category filtering.",
      demo: "https://react-project1-foodcards.vercel.app/",
      artwork: "food-cards",
    },
    {
      slug: "react-props-practice",
      number: "07",
      title: "React Props Practice",
      tier: "mini",
      category: "mini",
      categoryLabel: "Mini React build · Props",
      summary:
        "A focused exercise on passing data into React components with props.",
      overview:
        "This mini build is a hands-on exercise in one core React idea: passing values into a component through props and letting the component decide how to display them.",
      technologies: ["React", "JavaScript", "JSX"],
      features: [
        "Pass data from a parent component into child components through props.",
        "Render the same component with different values to see the output change.",
        "Practise reading and using prop values inside JSX.",
      ],
      skills: ["Props and component data flow", "JSX rendering", "React fundamentals"],
      furtherDirection:
        "I would extend this exercise with default prop values and a small interactive control.",
      demo: "https://react-props-project1.vercel.app/",
      artwork: "props-practice",
    },
    {
      slug: "skill-cards",
      number: "08",
      title: "Skill Cards",
      tier: "mini",
      category: "mini",
      categoryLabel: "Mini React build · Data display",
      summary:
        "A card-based mini build for displaying a set of skills in a tidy grid.",
      overview:
        "Skill Cards displays a set of skills as individual cards. It is a small exercise in turning a list of items into a clean, scannable grid of components.",
      technologies: ["React", "JavaScript", "CSS"],
      features: [
        "Display a set of skills as repeated cards in a grid.",
        "Give every skill the same visual structure for easy scanning.",
        "Practise rendering lists of components from data.",
      ],
      skills: ["React components", "List rendering", "Grid layout"],
      furtherDirection:
        "A natural next step would be grouping the cards by category, like the skills section of this portfolio.",
      demo: "https://react-project2-skillscards.vercel.app/",
      artwork: "skill-cards",
    },
    {
      slug: "counter-karo",
      number: "09",
      title: "Counter Karo",
      tier: "mini",
      category: "mini",
      categoryLabel: "Mini React build · State",
      summary:
        "A simple counter that practises React state with increment and reset controls.",
      overview:
        "Counter Karo is a tiny state exercise: one number, controls to change it, and an immediate visual update whenever the value changes.",
      technologies: ["React", "JavaScript", "useState"],
      features: [
        "Increment the counter value with a button control.",
        "Reset the value back to its starting point.",
        "Update the displayed number immediately through React state.",
      ],
      skills: ["React state with useState", "Event handling", "Immediate UI updates"],
      furtherDirection:
        "I would add decrement and step controls, then persist the value so it survives a refresh.",
      demo: "https://counter-karo.vercel.app/",
      artwork: "counter-karo",
    },
  ],
  skillGroups: [
    {
      title: "Programming languages",
      focus: "Problem solving and core logic",
      items: ["Java", "Python", "C", "C++"],
    },
    {
      title: "Web foundations",
      focus: "Structure, styling, and behaviour",
      items: ["HTML", "CSS", "JavaScript"],
    },
    {
      title: "React & interface building",
      focus: "Components, props, and state",
      items: ["React", "JSX", "Components & props", "useState"],
    },
    {
      title: "Styling & responsive design",
      focus: "Layouts that work on every screen",
      items: ["Tailwind CSS", "Responsive layouts", "Flexbox & grid"],
    },
    {
      title: "APIs & data on the web",
      focus: "Connecting interfaces to live data",
      items: ["REST APIs", "Fetch & async states", "JSON data"],
    },
    {
      title: "Databases",
      focus: "Storing and querying structured data",
      items: ["MySQL"],
    },
    {
      title: "Tools & workflow",
      focus: "Building, saving, and sharing work",
      items: ["Git", "GitHub", "Vite"],
    },
    {
      title: "Current learning",
      focus: "Exploring through projects and coursework",
      items: ["Problem solving", "Artificial intelligence", "Full-stack development"],
    },
  ],
  pages: defaultPages,
};
