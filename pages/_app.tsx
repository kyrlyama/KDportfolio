// pages/_app.tsx
import { Roboto } from "next/font/google";
import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import Script from "next/script";
import { useEffect } from "react";

import type { NextPage } from "next";
import type { AppProps } from "next/app";

import "@/styles/globals.css";
import NavBar from "@/components/NavBar";

export type NextPageWithOptions<P = Record<string, unknown>, IP = P> = NextPage<
  P,
  IP
> & { noGradient?: boolean };

type AppPropsWithOptions = AppProps & {
  Component: NextPageWithOptions;
};

// One font for the whole site (see DESIGN-SYSTEM.md): Roboto.
// Variable font, so all weights 400–700 come from one file.
const roboto = Roboto({
  subsets: ["latin", "cyrillic"],
  display: "swap",
  variable: "--font-main",
});

const SITE_URL = "https://kdportfolio-ecru.vercel.app";
const DEFAULT_DESCRIPTION =
  "Kristina Dunajeva — Frontend Developer and UI/UX Designer. Portfolio of responsive websites, interfaces, Figma case studies, and practical web projects.";

const PAGE_META = {
  "/": {
    title: "Kristina Dunajeva — Frontend Developer & UI/UX Designer",
    description: DEFAULT_DESCRIPTION,
  },
  "/about": {
    title: "About — Kristina Dunajeva",
    description:
      "About Kristina Dunajeva, a Frontend Developer with UI/UX design skills and experience connecting design with implementation.",
  },
  "/projects": {
    title: "Projects — Kristina Dunajeva",
    description:
      "Selected web, UI/UX, Figma, Android, and visual design projects by Kristina Dunajeva.",
  },
  "/websites": {
    title: "Websites — Kristina Dunajeva",
    description:
      "Frontend website projects including Stock Tracker, CleanseTeam, and creative freelance sites.",
  },
  "/figma": {
    title: "Figma Projects — Kristina Dunajeva",
    description:
      "UI/UX and Figma case studies covering research, user flows, wireframes, visual design, and prototyping.",
  },
  "/android_studio": {
    title: "Android Projects — Kristina Dunajeva",
    description:
      "Android Studio projects built during web and mobile development studies.",
  },
  "/uiux": {
    title: "UI/UX Case Studies — Kristina Dunajeva",
    description:
      "UI/UX case studies covering research, information architecture, visual design, and practical implementation.",
  },
  "/illustrator": {
    title: "Visual Design — Kristina Dunajeva",
    description:
      "Visual design work including posters, branding materials, illustration, and digital compositions.",
  },
  "/contacts": {
    title: "Contact — Kristina Dunajeva",
    description:
      "Get in touch with Kristina Dunajeva about frontend, UI/UX, and hybrid design-development opportunities.",
  },
  "/projects/likefon": {
    title: "Likefon — Brand, UX and Website",
    description:
      "Likefon client project: brand refresh, UX case study and a Next.js website for a phone-accessories shop in Narva.",
  },
  "/projects/likefon/website": {
    title: "Likefon website · Code case study",
    description:
      "How the Likefon website is built: Next.js, TypeScript, Tailwind CSS and next-intl, a data layer ready for Supabase, and SEO in three languages.",
  },
  "/projects/stock-tracker": {
    title: "Stock Tracker — Kristina Dunajeva",
    description:
      "Frontend inventory management project built around a real store workflow.",
  },
  "/uiux/travel-app": {
    title: "Travel Planning App — UI/UX Case Study",
    description:
      "Research-driven Figma concept for planning trips with friends.",
  },
  "/uiux/shop-redesign": {
    title: "Like store Redesign — UI/UX Case Study",
    description:
      "Visual identity and in-store experience redesign for Likefon.",
  },
  "/uiux/cleaning-website": {
    title: "Cleaning Website — UI/UX Case Study",
    description:
      "UX/UI case study for a cleaning service website and booking flow.",
  },
  "/uiux/gift-helper": {
    title: "Gift Helper — UI/UX Case Study",
    description:
      "Figma case study for a calmer, more accessible gift selection experience.",
  },
  "/uiux/likefon-prototype": {
    title: "Likefon Website Prototype — UI/UX Case Study",
    description: "Commercial Figma prototype for the Likefon website redesign.",
  },
  "/android/translator": {
    title: "Translator — Android App",
    description:
      "Android translator app project built with Java and Material Design.",
  },
  "/android/calculator": {
    title: "Calculator — Android App",
    description:
      "Android calculator app project built with Kotlin and Material components.",
  },
  "/android/currency-converter": {
    title: "Currency Converter — Android App",
    description:
      "Android currency converter project with validation and locale-aware formatting.",
  },
  "/skills": {
    title: "Skills — Kristina Dunajeva",
    description:
      "Frontend, UI/UX and practical product-building skills: React, Next.js, Figma, and the tools behind them.",
  },
  "/project1": {
    title: "CleanseTeam — Website Case Study",
    description:
      "A cleaning service website with a booking flow, transparent pricing and a conversion-focused structure.",
  },
  "/project2": {
    title: "Space Website — Educational Planet Explorer",
    description:
      "An educational website about the Solar System with planet pages, tables, and an interactive quiz.",
  },
  "/project3": {
    title: "Music Portal — Artist Discovery Website",
    description:
      "A music discovery web application that helps users find musicians by year, genre, and region.",
  },
  "/project4": {
    title: "Stock Tracker — Screen Protector Inventory",
    description:
      "A full-stack inventory management system for tracking screen protector stock across two store locations.",
  },
  "/androidstudio1": {
    title: "Translator — Android Studio App",
    description:
      "Multilingual translator (RU/EN/EE/DE) with history, Material Design UI and simple cloud sync.",
  },
  "/androidstudio2": {
    title: "Calculator — Android Studio App",
    description:
      "Mobile calculator with basic operations, polished layout and a responsive keypad.",
  },
  "/androidstudio3": {
    title: "Currency Converter — Android Studio App",
    description:
      "Simple currency converter demonstrating input validation, formatting and instant conversion.",
  },
  "/figma1": {
    title: "Travel Planning App — Figma Case Study",
    description:
      "A prototype for an app that helps friends plan group trips: budgets, AI recommendations, swipe decisions.",
  },
  "/figma2": {
    title: "Gift Helper — Figma Case Study",
    description:
      "A mobile app that helps users find the perfect gift based on age, budget, hobbies and occasion.",
  },
  "/figma3": {
    title: "Likefon Marketing Website — Figma Case Study",
    description:
      "A Figma case study plan for a marketing website that improves Likefon's online visibility in Narva.",
  },
};

function getMeta(pathname: string) {
  return (
    PAGE_META[pathname as keyof typeof PAGE_META] ?? {
      title: "Kristina Dunajeva — Portfolio",
      description: DEFAULT_DESCRIPTION,
    }
  );
}

function Footer() {
  return (
    <footer className="siteFooter">
      <div>
        <strong>Kristina Dunajeva</strong>
        <span className="siteFooterRole">
          Product designer &amp; frontend developer
        </span>
      </div>
      <nav aria-label="Footer links">
        <a href="mailto:kdunaeva04@gmail.com">Email</a>
        <a
          href="https://www.linkedin.com/in/kristina-dunajeva-kd/"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
        <a href="https://github.com/kyrlyama" target="_blank" rel="noreferrer">
          GitHub
        </a>
        <Link href="/contacts">Contact</Link>
      </nav>
    </footer>
  );
}

export default function MyApp({ Component, pageProps }: AppPropsWithOptions) {
  const router = useRouter();
  const pathname = router.asPath.split("?")[0]?.split("#")[0] || "/";
  const meta = getMeta(pathname);
  const canonical = `${SITE_URL}${pathname === "/" ? "/" : pathname}`;

  function ScrollToTop() {
    const router = useRouter();
    useEffect(() => {
      const handle = () => window.scrollTo(0, 0);
      router.events.on("routeChangeComplete", handle);
      return () => router.events.off("routeChangeComplete", handle);
    }, [router.events]);
    return null;
  }

  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        <meta charSet="utf-8" />
        <title>{meta.title}</title>
        <meta name="description" content={meta.description} />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Kristina Dunajeva Portfolio" />
        <meta property="og:title" content={meta.title} />
        <meta property="og:description" content={meta.description} />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={`${SITE_URL}/og-cover.png`} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={meta.title} />
        <meta name="twitter:description" content={meta.description} />
        <meta name="twitter:image" content={`${SITE_URL}/og-cover.png`} />
      </Head>

      {process.env.NODE_ENV === "production" && (
        <Script
          src="https://va.vercel-scripts.com/v1/script.js"
          strategy="afterInteractive"
        />
      )}

      <div id="app-root" className={`${roboto.className} ${roboto.variable}`}>
        <a href="#main" className="skipLink">
          Skip to content
        </a>

        <main id="main" role="main" className="pageContainer">
          <Component {...pageProps} />
        </main>
        <NavBar />
        <ScrollToTop />

        <Footer />
      </div>
    </>
  );
}
