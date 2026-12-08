// data/likefon.js — one place for Likefon website facts.
// When the website is ready:
//  1. put a screenshot in /public/likefon/ (e.g. website-home.png)
//  2. write its path below → the Likefon hub hero AND the Projects card show it
//  3. write the live address in LIVE_URL → the "Website" card becomes a link
export const LIKEFON_WEBSITE_IMAGE = null; // e.g. "/likefon/website-home.png"
export const LIKEFON_WEBSITE_ALT = "Likefon website on desktop and phone";
export const LIKEFON_LIVE_URL = null; // e.g. "https://likefon.ee"

// Code repository of the website (the "03 Code" case study links here).
export const LIKEFON_REPO_URL = "https://github.com/kyrlyama/likefon-website";

// Screenshots for /projects/likefon/website.
// Add images to /public/likefon/ and write the path in src.
// While src is null, the page shows a placeholder with the caption text.
export const LIKEFON_SCREENSHOTS = [
  {
    id: "home",
    src: "/likefon/web3.png",
    alt: "Likefon home page on a phone and a laptop",
    caption: "Phase 1 · mock data. Home page",
  },
  {
    id: "catalog",
    src: "/likefon/web32.png",
    alt: "Catalog page with category cards",
    caption: "Phase 1 · mock data. Catalog",
  },
  {
    id: "services",
    src: "/likefon/web34.png",
    alt: "Services page with prices",
    caption: "Phase 1 · mock data. Services",
  },
  {
    id: "contacts",
    src: "/likefon/web37.png",
    alt: "Contacts page with both store cards",
    caption: "Phase 1 · mock data. Contacts",
  },
];
