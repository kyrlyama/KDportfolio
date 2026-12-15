// data/likefon.js — one place for Likefon website facts.
// LIKEFON_WEBSITE_IMAGE: shown on the Likefon hub hero and the Projects card.
// LIKEFON_LIVE_URL: the "Open live site" button on the 03 Code case study.
export const LIKEFON_WEBSITE_IMAGE = "/likefon/web3.png";
export const LIKEFON_WEBSITE_ALT = "Likefon website home page on a laptop";
// MVP on Vercel. Change it when the store gets its own domain.
export const LIKEFON_LIVE_URL = "https://likefon-website.vercel.app";

// Code repository of the website (the "03 Code" case study links here).
export const LIKEFON_REPO_URL = "https://github.com/kyrlyama/likefon-website";

// Screenshots for /projects/likefon/website.
// Images live in /public/likefon/. width/height = real pixel size of the file.
// If src is null, the page shows a placeholder with the caption text.
export const LIKEFON_SCREENSHOTS = [
  {
    id: "home",
    src: "/likefon/web3.png",
    width: 3772,
    height: 1960,
    alt: "Likefon home page with the promotion banner",
    caption: "MVP · Home page",
  },
  {
    id: "catalog",
    src: "/likefon/web32.png",
    width: 3767,
    height: 1975,
    alt: "Catalog page with category cards",
    caption: "MVP · Catalog",
  },
  {
    id: "services",
    src: "/likefon/web34.png",
    width: 3782,
    height: 1970,
    alt: "Services page with prices",
    caption: "MVP · Services",
  },
  {
    id: "contacts",
    src: "/likefon/web37.png",
    width: 3775,
    height: 1972,
    alt: "Contacts page with both store cards",
    caption: "MVP · Contacts",
  },
];
