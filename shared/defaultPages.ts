import type { PortfolioPages } from "./portfolio";

/**
 * Built-in wording for every page section, used as the fallback when the
 * database has no saved copy yet and as the initial seed. The owner can
 * edit all of it from the admin panel's "Pages text" tab.
 * In titles: a newline makes a line break, *asterisks* mark the italic word.
 */
export const defaultPages: PortfolioPages = {
  home: {
    heroMetaLine: "B.TECH CSE · FULL-STACK · AI",
    heroPrimaryLabel: "Explore my work",
    heroResumeLabel: "Download résumé",
    heroArtUrlLabel: "adepu-kumaraswamy.dev",
    heroArtLiveLabel: "LIVE BUILD",
    heroArtKicker: "BUILT FOR A REAL NEED",
    heroArtButtonLabel: "Open project",
    heroArtBottomLine: "IDEA → BUILD → USE",
    scrollCueLabel: "SCROLL TO EXPLORE",
    featuredKicker: "FEATURED PROJECTS",
    featuredTitle: "Ideas tested in\n*working software.*",
    featuredSeeAllLabel: "See all projects",
    introMoreLabel: "More about my journey",
    introSayHelloLabel: "Say hello",
    skillsKicker: "SKILLS IN PRACTICE",
    skillsTitle: "Tools I use to\n*build for the web.*",
    skillsExploreLabel: "Explore all skills",
    snapshotFullStoryLabel: "Full story",
    contactMeLabel: "Contact me",
    pathKicker: "HOW I APPROACH A BUILD",
    pathTitle: "Understand the need.\n*Make it useful.*",
    steps: [
      { label: "01", value: "Listen", note: "Find the real problem" },
      { label: "02", value: "Build", note: "Connect the right pieces" },
      { label: "03", value: "Improve", note: "Learn from using it" },
    ],
    featuredAside:
      "Interactive tools, useful data, and small web experiments. Every featured project has its own case study, live site where available, and source link.",
    featuredNoteBefore: "Plus a growing shelf of",
    featuredNoteLink: "mini React builds",
    featuredNoteAfter:
      "on the Works page — small experiments from my learning journey, each with its own live link.",
    introKicker: "HELLO, I’M ADEPU",
    introTitle: "The best ideas start with\n*a real need.*",
    introParagraphs: [
      "Monverse turns Pokémon data into something people can browse and discover; Discrete Math Playground gives students a way to interact with concepts instead of only reading about them.",
      "Those builds reflect what I enjoy most: taking a topic or task that can feel complicated and making the next step easier to understand.",
      "I look for projects with a clear use, then keep working until there’s something real to try—not just an idea on a screen.",
    ],
    bandKicker: "MY CURRENT CHAPTER",
    bandTitle: "Ideas are only the beginning.\n*I build the next step.*",
    bandText:
      "Alongside coursework, I look for chances to turn concepts into something people can click, test, or learn from.",
    bandFacts: [
      { label: "NOW", value: "B.Tech · CSE", note: "Pallavi Engineering College" },
      { label: "APPROACH", value: "Build with purpose", note: "Utility before novelty" },
      { label: "AIM", value: "Useful software", note: "For people and real tasks" },
    ],
    skillsAside:
      "A snapshot of the tools I use now and the areas I’m actively exploring.",
    principlesKicker: "HOW I LIKE TO WORK",
    principlesTitle: "A few things I bring\n*to every build.*",
    principlesIntro:
      "The choices behind a project matter as much as the finished screen.",
    principles: [
      { label: "01 / PURPOSE", title: "Start with the person using it.", text: "I want each feature to answer a need, not just add another button to the page." },
      { label: "02 / CRAFT", title: "Make the details make sense.", text: "Names, feedback, loading states, and small interactions all shape whether a tool feels understandable." },
      { label: "03 / CURIOSITY", title: "Try ideas beyond the familiar.", text: "Exploring AI is helping me ask where newer capabilities can solve an actual problem." },
      { label: "04 / FOLLOW-THROUGH", title: "Take an idea to a usable build.", text: "I enjoy connecting the parts until someone can try the result for themselves." },
    ],
    snapshotKicker: "BACKGROUND SNAPSHOT",
    snapshotTitle: "My path so far,\n*at a glance.*",
    snapshotCards: [
      { label: "EDUCATION", title: "B.Tech · Computer Science", text: "Pallavi Engineering College — currently studying. Diploma in CSE completed with CGPA 9.87, followed by SSC at CGPA 9.5." },
      { label: "TRAINING & COURSES", title: "Pixel Quest · Udemy · Cisco", text: "Industrial training at Pixel Quest, Python and Java developer courses on Udemy, and Networking Basics through Cisco Networking Academy." },
      { label: "PROJECT CONTRIBUTION", title: "TwinAI with ZAIVIS Systems", text: "Contributed to application features and AI-driven functionality for a preventive-health assistant — a project contribution, alongside my coursework and personal builds." },
    ],
    socialsKicker: "FIND ME ONLINE",
    socialsTitle: "Find me\n*around the web.*",
    socialsText: "Source code, professional updates, and the occasional post about what I’m learning next.",
    socials: {
      githubLabel: "Project source & experiments",
      linkedinLabel: "Professional profile",

    },
    ctaKicker: "OPEN TO THE NEXT CONVERSATION",
    ctaTitle: "Have a project\nin *mind?*",
    ctaText: "I’d be glad to hear from you — send a message and I’ll reply.",
  },
  works: {
    eyebrow: "THE PROJECT INDEX / FEATURED WORK & MINI BUILDS",
    title: "Projects built to\n*explore and solve.*",
    intro:
      "Start with the featured case studies — each opens a full project note with features, technologies, and skills. Then browse the mini builds below: small, deployed React exercises from my learning journey.",
    miniKicker: "MINI PROJECTS",
    miniTitle: "Small builds,\n*steady practice.*",
    miniAside:
      "Tiny React exercises I built while learning — one concept at a time, each deployed and ready to visit. New minis join this shelf as I learn.",
    endnoteText: "Want to see what I’m working toward beyond these projects?",
    ctaKicker: "SOMETHING IN MIND?",
    ctaTitle: "Let’s talk about\n*what comes next.*",
    introSideFeaturedLabel: "FEATURED",
    introSideMiniLabel: "+ MINI BUILDS BELOW",
    featuredCountLabel: "FEATURED PROJECTS",
    filterAllLabel: "All projects",
    filterInteractiveLabel: "Interactive",
    filterWebLabel: "Web apps",
    filterGamesLabel: "Games",
    readStoryLabel: "Read my story",
    contactMeLabel: "Contact me",
  },
  skills: {
    eyebrow: "MY TOOLKIT / SKILLS & FOUNDATIONS",
    title: "The tools behind\n*my experiments.*",
    intro:
      "A working inventory of languages, frameworks, and tools I’ve used in coursework and projects, plus the areas I’m adding to that toolkit.",
    toolkitKicker: "THE FULL TOOLKIT",
    toolkitTitle: "The tools behind\n*my projects.*",
    toolkitAside:
      "Each group connects to real project work — open any case study on the Works page to see these skills in action.",
    directionKicker: "THE LONG VIEW",
    directionTitle: "One day, I want to\n*shape the whole product.*",
    directionText:
      "Software architecture is my destination, not a skill claim today. I’m building toward it by understanding more of how applications are planned, built, and maintained.",
    ctaKicker: "PUT THESE SKILLS TO WORK",
    ctaTitle: "Have a role or project\nin *mind?*",
    ctaText: "Send me a note — I’d be glad to hear what you’re building.",
    skillsCountLabel: "SKILLS",
    groupsLabelPrefix: "ACROSS",
    groupsLabelSuffix: "GROUPS",
    toolkitSuffix: "/ TOOLKIT",
    directionLinkLabel: "Read how I got here",
    contactMeLabel: "Contact me",
  },
  about: {
    eyebrow: "BEHIND THE BUILDS",
    title: "Computer science, guided by\n*curiosity and purpose.*",
    intro:
      "I’m drawn to the gap between a technical idea and something useful in a person’s hands. That’s where I want my work to make a difference.",
    storyKicker: "WHAT DRAWS ME TO SOFTWARE",
    storyTitle: "I care about what a product\n*changes for someone.*",
    storyParagraphs: [
      "I like the moment a vague need becomes something concrete: a page that helps someone find an answer, a tool that makes a concept easier to explore, or a feature that removes an unnecessary step.",
      "At Pallavi Engineering College, I’m pursuing a B.Tech in CSE. Outside my coursework, I’m learning full-stack development and exploring AI—especially how it might help with practical tasks instead of being added for its own sake.",
      "My long-term goal is to become a software architect. I know I have plenty to learn; for now, I’m building a broader view of how technical choices affect the people and teams around an application.",
    ],
    directionKicker: "A GOAL FOR THE ROAD AHEAD",
    directionTitle: "From writing features\n*to shaping software.*",
    directionText:
      "I hope to take part in decisions that connect a product’s needs with the way it is built. I’m moving toward that responsibility one project and one layer of the stack at a time.",
    directionSteps: ["INTERFACES", "DATA", "SYSTEMS"],
    educationKicker: "STUDY & FOUNDATIONS",
    educationTitle: "Learning, *step by step.*",
    education: [
      { date: "2025 — PRESENT", name: "B.Tech · Computer Science and Engineering", place: "Pallavi Engineering College", note: "Currently studying" },
      { date: "2022 — 2025", name: "Diploma · Computer Science and Engineering", place: "Annamacharya Institute of Technology and Sciences", note: "CGPA 9.87" },
      { date: "2022", name: "SSC · Class X", place: "ZPHS Koyyalagudem", note: "CGPA 9.5" },
    ],
    skillsKicker: "TOOLS & PRACTICE",
    skillsTitle: "Tools I use\n*in my projects.*",
    skillsAside:
      "A mix of coursework, project practice, and topics I’m currently exploring.",
    skillsCaveat:
      "Current learning: full-stack development and AI. These are areas I’m developing, not claims of expert-level experience.",
    experienceKicker: "TRAINING & CONTRIBUTION",
    experienceTitle: "Learning through\n*study and practice.*",
    experience: [
      { label: "INDUSTRIAL TRAINING", title: "Pixel Quest", text: "Industrial training listed in my résumé.", linkLabel: "" },
      { label: "STUDENT ACHIEVEMENT", title: "1st place · ByteBattle at SPECTRA’26", text: "Placed first in ByteBattle, a competition organized at Pallavi Engineering College.", linkLabel: "See LinkedIn profile" },
      { label: "2026 · PROJECT CONTRIBUTION", title: "TwinAI · Preventive-health assistant", text: "Contributed to application features and AI-driven functionality for TwinAI with ZAIVIS Systems Pvt. Ltd. LinkedIn lists a Certificate of Contribution in November 2026. This is a project contribution, not an employment claim.", linkLabel: "See LinkedIn profile" },
    ],
    coursesKicker: "COURSES & CERTIFICATES",
    coursesTitle: "Foundations I’ve\n*been building.*",
    courses: [
      { title: "Python Developer course", provider: "Udemy · Instructor: Naveen Reddy" },
      { title: "Java Developer course", provider: "Udemy · Instructor: Naveen Reddy" },
      { title: "Networking Basics / Introduction to Packet Tracer", provider: "Cisco Networking Academy" },
      { title: "AI Fluency for Students", provider: "Anthropic · LinkedIn Learning" },
    ],
    bottomKicker: "KEEP IN TOUCH",
    bottomTitle: "Good conversations\nmake good *next steps.*",
    resumeLabel: "Download résumé",
    toolkitSuffix: "/ TOOLKIT",
    contactMeLabel: "Contact me",
  },
  contact: {
    eyebrow: "CONTACT",
    title: "Let’s make\nthe next step *count.*",
    intro: "If you’d like to talk about a role, a project, or how I’m growing as a developer, I’d be glad to hear from you.",
    primaryLabel: "THE BEST PLACE TO START",
    primaryTitle: "Send me\n*a note.*",
    bottomLabel: "WANT THE SHORT VERSION?",
    bottomText: "My résumé brings together my education, skills, training, and projects.",
    noteText: "For a project or role inquiry, email is the easiest way to reach me.",
    socialLabels: { linkedin: "Connect professionally", github: "Explore project source" },
    gmailButtonLabel: "Contact me on Gmail",
    copyEmailLabel: "Copy email address",
    copiedLabel: "Email copied",
    phoneLabel: "PHONE",
    basedInLabel: "BASED IN",
    resumeLabel: "Download résumé",
  },
  caseStudy: {
    demoUnavailable: "Live demo not linked for this build",
    metaCaseStudyValue: "Features · skills · next steps",
    railNote: "Details based on the public repository and available project documentation.",
    overviewKicker: "THE IDEA",
    overviewTitle: "What this project is.",
    featuresKicker: "IN THE BUILD",
    featuresTitle: "What it does.",
    skillsKicker: "TOOLS & PRACTICE",
    skillsTitle: "Skills in view.",
    skillsLead: "The parts of my toolkit this project puts into practice.",
    technologyTitle: "Technology used",
    nextKicker: "IF I TAKE THIS FURTHER",
    nextTitle: "A next direction.",
    allWorksLabel: "All works",
    projectNoteLabel: "PROJECT NOTE",
    visitLiveLabel: "Visit live site",
    viewSourceLabel: "View source on GitHub",
    askLabel: "Ask about this project",
    visualCaptionSuffix: "/ PROJECT NOTE",
    metaProjectTypeLabel: "PROJECT TYPE",
    metaTechnologyLabel: "TECHNOLOGY",
    metaCaseStudyLabel: "CASE STUDY",
    inThisNoteLabel: "IN THIS NOTE",
    railOverviewLabel: "Overview",
    railFeaturesLabel: "What it does",
    railSkillsLabel: "Skills in view",
    railNextLabel: "Next direction",
    previousLabel: "PREVIOUS NOTE",
    nextLabel: "NEXT NOTE",
    allProjectsLabel: "All projects",
  },
  notFound: {
    code: "404 / PAGE NOT FOUND",
    title: "This route\n*isn’t on the map.*",
    text: "The address may have changed. Head back to the start or browse the project index.",
    backHomeLabel: "Back home",
    browseWorksLabel: "Browse Works",
  },
  footer: {
    tagline: "Software with a reason to exist.",
    brandName: "ADEPU KUMARASWAMY",
    worksLabel: "Works",
    skillsLabel: "Skills",
    aboutLabel: "About",
    contactMeLabel: "Contact me",
  },
  navigation: {
    brandName: "ADEPU KUMARASWAMY",
    homeLabel: "Home",
    worksLabel: "Works",
    skillsLabel: "Skills",
    aboutLabel: "About",
    contactLabel: "Contact",
    skipLabel: "Skip to content",
  },
  projectCard: {
    liveSiteLabel: "Live site",
    readCaseStudyLabel: "Read case study",
    visitLiveSiteLabel: "Visit live site",
    sourceLabel: "Source",
  },
};

/** Deep-merges saved page text over the defaults so older saved content
 * (missing new fields) still renders completely without losing edits. */
export function mergePageDefaults(saved?: Partial<PortfolioPages> | null): PortfolioPages {
  const merge = (def: unknown, val: unknown): unknown => {
    if (Array.isArray(def)) {
      if (!Array.isArray(val)) return def;
      return val.map((item, i) => (item && typeof item === "object" && def[i] ? merge(def[i], item) : item));
    }
    if (def && typeof def === "object") {
      const out: Record<string, unknown> = {};
      const src = (val && typeof val === "object" ? val : {}) as Record<string, unknown>;
      for (const key of Object.keys(def as Record<string, unknown>)) {
        out[key] = merge((def as Record<string, unknown>)[key], src[key]);
      }
      return out;
    }
    return typeof val === "string" ? val : def;
  };
  return merge(defaultPages, saved ?? {}) as PortfolioPages;
}
