export type ProjectCategory = "interactive" | "web" | "game" | "mini";
export type ProjectTier = "featured" | "mini";

export const ARTWORK_KEYS = [
  "monverse",
  "math",
  "weather",
  "map",
  "tic-tac-toe",
  "food-cards",
  "props-practice",
  "skill-cards",
  "counter-karo",
] as const;
export type ArtworkKey = (typeof ARTWORK_KEYS)[number];

export type PortfolioProject = {
  slug: string;
  number: string;
  title: string;
  tier: ProjectTier;
  category: ProjectCategory;
  categoryLabel: string;
  summary: string;
  overview: string;
  technologies: string[];
  features: string[];
  skills: string[];
  furtherDirection: string;
  source?: string;
  demo?: string;
  artwork: ArtworkKey;
  imageUrl?: string;
};

export type SkillGroup = {
  title: string;
  focus: string;
  items: string[];
};

export type PortfolioProfile = {
  name: string;
  roleLine: string;
  heroLine1: string;
  heroLine2: string;
  heroIntro: string;
  location: string;
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  github: string;
  linkedin: string;

  resumeUrl: string;
};

export type PortfolioContent = {
  profile: PortfolioProfile;
  projects: PortfolioProject[];
  skillGroups: SkillGroup[];
  pages: PortfolioPages;
};

export type FactItem = { label: string; value: string; note: string };
export type PrincipleItem = { label: string; title: string; text: string };
export type EducationItem = { date: string; name: string; place: string; note: string };
export type ExperienceItem = { label: string; title: string; text: string; linkLabel: string };
export type CourseItem = { title: string; provider: string };
export type SnapshotCard = { label: string; title: string; text: string };

/** All fixed page wording, editable from the admin panel's "Pages text" tab.
 *  In titles, a newline makes a line break and *asterisks* mark the italic word. */
export type PortfolioPages = {
  home: {
    heroMetaLine: string;
    heroPrimaryLabel: string;
    heroResumeLabel: string;
    heroArtUrlLabel: string;
    heroArtLiveLabel: string;
    heroArtKicker: string;
    heroArtButtonLabel: string;
    heroArtBottomLine: string;
    scrollCueLabel: string;
    featuredKicker: string;
    featuredTitle: string;
    featuredSeeAllLabel: string;
    introMoreLabel: string;
    introSayHelloLabel: string;
    skillsKicker: string;
    skillsTitle: string;
    skillsExploreLabel: string;
    snapshotFullStoryLabel: string;
    contactMeLabel: string;
    pathKicker: string;
    pathTitle: string;
    steps: FactItem[];
    featuredAside: string;
    featuredNoteBefore: string;
    featuredNoteLink: string;
    featuredNoteAfter: string;
    introKicker: string;
    introTitle: string;
    introParagraphs: string[];
    bandKicker: string;
    bandTitle: string;
    bandText: string;
    bandFacts: FactItem[];
    skillsAside: string;
    principlesKicker: string;
    principlesTitle: string;
    principlesIntro: string;
    principles: PrincipleItem[];
    snapshotKicker: string;
    snapshotTitle: string;
    snapshotCards: SnapshotCard[];
    socialsKicker: string;
    socialsTitle: string;
    socialsText: string;
    socials: { githubLabel: string; linkedinLabel: string };
    ctaKicker: string;
    ctaTitle: string;
    ctaText: string;
  };
  works: {
    eyebrow: string;
    title: string;
    intro: string;
    miniKicker: string;
    miniTitle: string;
    miniAside: string;
    endnoteText: string;
    ctaKicker: string;
    ctaTitle: string;
    introSideFeaturedLabel: string;
    introSideMiniLabel: string;
    featuredCountLabel: string;
    filterAllLabel: string;
    filterInteractiveLabel: string;
    filterWebLabel: string;
    filterGamesLabel: string;
    readStoryLabel: string;
    contactMeLabel: string;
  };
  skills: {
    eyebrow: string;
    title: string;
    intro: string;
    toolkitKicker: string;
    toolkitTitle: string;
    toolkitAside: string;
    directionKicker: string;
    directionTitle: string;
    directionText: string;
    ctaKicker: string;
    ctaTitle: string;
    ctaText: string;
    skillsCountLabel: string;
    groupsLabelPrefix: string;
    groupsLabelSuffix: string;
    toolkitSuffix: string;
    directionLinkLabel: string;
    contactMeLabel: string;
  };
  about: {
    eyebrow: string;
    title: string;
    intro: string;
    storyKicker: string;
    storyTitle: string;
    storyParagraphs: string[];
    directionKicker: string;
    directionTitle: string;
    directionText: string;
    directionSteps: string[];
    educationKicker: string;
    educationTitle: string;
    education: EducationItem[];
    skillsKicker: string;
    skillsTitle: string;
    skillsAside: string;
    skillsCaveat: string;
    experienceKicker: string;
    experienceTitle: string;
    experience: ExperienceItem[];
    coursesKicker: string;
    coursesTitle: string;
    courses: CourseItem[];
    bottomKicker: string;
    bottomTitle: string;
    resumeLabel: string;
    toolkitSuffix: string;
    contactMeLabel: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    intro: string;
    primaryLabel: string;
    primaryTitle: string;
    bottomLabel: string;
    bottomText: string;
    noteText: string;
    socialLabels: { linkedin: string; github: string };
    gmailButtonLabel: string;
    copyEmailLabel: string;
    copiedLabel: string;
    phoneLabel: string;
    basedInLabel: string;
    resumeLabel: string;
  };
  caseStudy: {
    demoUnavailable: string;
    metaCaseStudyValue: string;
    railNote: string;
    overviewKicker: string;
    overviewTitle: string;
    featuresKicker: string;
    featuresTitle: string;
    skillsKicker: string;
    skillsTitle: string;
    skillsLead: string;
    technologyTitle: string;
    nextKicker: string;
    nextTitle: string;
    allWorksLabel: string;
    projectNoteLabel: string;
    visitLiveLabel: string;
    viewSourceLabel: string;
    askLabel: string;
    visualCaptionSuffix: string;
    metaProjectTypeLabel: string;
    metaTechnologyLabel: string;
    metaCaseStudyLabel: string;
    inThisNoteLabel: string;
    railOverviewLabel: string;
    railFeaturesLabel: string;
    railSkillsLabel: string;
    railNextLabel: string;
    previousLabel: string;
    nextLabel: string;
    allProjectsLabel: string;
  };
  notFound: { code: string; title: string; text: string; backHomeLabel: string; browseWorksLabel: string };
  footer: { tagline: string; brandName: string; worksLabel: string; skillsLabel: string; aboutLabel: string; contactMeLabel: string };
  navigation: { brandName: string; homeLabel: string; worksLabel: string; skillsLabel: string; aboutLabel: string; contactLabel: string; skipLabel: string };
  projectCard: { liveSiteLabel: string; readCaseStudyLabel: string; visitLiveSiteLabel: string; sourceLabel: string };
};
