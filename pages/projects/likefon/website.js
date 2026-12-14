// pages/projects/likefon/website.js — Likefon · 03 Code (/projects/likefon/website).
// How the website is BUILT. Audience, research and the business problem live
// in the UX case (/uiux/likefon-prototype), so problem / research / testing
// stay empty here and CasePlan skips them.
// All code below is copied unchanged from github.com/kyrlyama/likefon-website.
import Image from "next/image";
import Link from "next/link";

import {
  BulletList,
  CaseHero,
  CasePage,
  CasePlan,
  CodeSnippet,
  DecisionCard,
  DecisionTable,
  H3,
  ImagePlaceholder,
  P,
  Tag,
  caseStyles as styles,
} from "@/components/case";
import {
  LIKEFON_LIVE_URL,
  LIKEFON_REPO_URL,
  LIKEFON_SCREENSHOTS,
} from "@/data/likefon";

// Link to exact lines of a file in the website repo
const blob = (file, lines) => `${LIKEFON_REPO_URL}/blob/main/${file}#${lines}`;

const shot = (id) => LIKEFON_SCREENSHOTS.find((s) => s.id === id);

const snapshot = [
  { label: "Project type", value: "Commercial project · Likefon" },
  { label: "Role", value: "Solo: design and full-stack development" },
  { label: "Timeline", value: "Oct 2026 – present" },
  {
    label: "Stack",
    value:
      "Next.js 16, React 19, TypeScript, Tailwind CSS v4, next-intl, Vercel",
  },
  {
    label: "Status",
    value: "MVP live. Next: backend and an admin panel",
  },
];

const constraints = [
  "Staff can't update stock and prices every day.",
  "Three languages: English, Russian, Estonian.",
  "One person for design, frontend and backend.",
];

const siteShows = [
  "Categories",
  "Brands",
  "Services with prices",
  "Promotions",
  "Both stores: Call and Directions",
];

/* ---------- code snippets (unchanged from the repo) ---------- */

const CODE_SERVICES = `import { services, serviceGroupTitles } from "@/data/services";

export async function getServices(locale: Locale): Promise<Service[]> {
  return services.map((service) => localize(service, locale));
}`;

const CODE_ROUTING = `  locales: ["en", "ru", "et"],
  defaultLocale: "en",
  localePrefix: "always",
  localeCookie: {
    name: "NEXT_LOCALE",
    maxAge: 60 * 60 * 24 * 365,
  },`;

const CODE_METADATA = `    alternates: {
      canonical: getPathname({ locale, href }),
      languages: {
        ...languages,
        // Visitors whose language we don't have get the English page.
        "x-default": getPathname({ locale: routing.defaultLocale, href }),
      },`;

const CODE_STORECARD = `            // 2 cards per row on laptop (~560px each), full width on phone.
            sizes="(min-width: 768px) 560px, 100vw"`;

const CODE_PROMOTIONS = `  "use cache";
  cacheLife("hours");

  const today = todayInTallinn();
  return promotions
    .filter((promotion) => promotion.validUntil >= today)`;

const decisions = [
  {
    chose: "A data layer in lib/",
    over: "Importing data files in components",
    why: "Components never import from data/. They call async functions in lib/. In Phase 2 I replace what's inside these functions with Supabase queries, and no page has to change.",
    cost: "More files and an extra step for static data today. In return, the backend migration stays inside one folder.",
    revisit:
      "Phase 2 is done. If most lib/ functions only forward one query, the layer can get thinner.",
    code: CODE_SERVICES,
    file: "lib/services.ts",
    lines: "L8-L16",
  },
  {
    chose: "A language prefix in every URL",
    over: "One URL with the language in a cookie",
    why: "With a prefix, each language is a separate page that Google can index. A proxy picks the language from a cookie, then from the browser's Accept-Language header. The cookie keeps the choice for a year. I don't look up IP addresses, because a location doesn't tell you a language.",
    cost: 'URLs are longer, and "/" always redirects once. It touched every page, so I built it on a feature branch and merged it by PR.',
    code: CODE_ROUTING,
    file: "i18n/routing.ts",
    lines: "L6-L16",
  },
  {
    chose: "One metadata helper",
    over: "Hand-written metadata on each page",
    why: "lib/metadata.ts sets the title, description, canonical URL and hreflang alternates for every page in three languages, with x-default pointing to English. Without hreflang, Google can treat the versions as duplicates or show the wrong language. A new page gets correct SEO from one line.",
    cost: "Three sets of meta text to write and keep in sync. The site URL comes from an environment variable until the domain is ready.",
    code: CODE_METADATA,
    file: "lib/metadata.ts",
    lines: "L41-L47",
  },
  {
    chose: "Server Components by default",
    over: "Rendering on the client",
    why: 'Only six components use "use client": the mobile menu, the language switcher, the hero carousel, the search form and the expanding category cards. Older phones get less JavaScript. Images are WebP through next/image with correct sizes, and next/font loads Manrope without a layout shift.',
    cost: "I have to plan the server/client boundary, and props that cross it must be serialisable.",
    code: CODE_STORECARD,
    file: "components/StoreCard.tsx",
    lines: "L25-L26",
  },
];

const smallerCalls = [
  {
    decision: (
      <>
        Design tokens in Tailwind v4 <code>@theme</code>, three surface levels
      </>
    ),
    why: "Hierarchy without shadows. Solid blue only for Call and Directions, so users learn what to tap.",
    tradeoff: "Secondary actions look quieter, on purpose.",
  },
  {
    decision: (
      <>
        Search heading renders first, results stream in with{" "}
        <code>&lt;Suspense&gt;</code>
      </>
    ),
    why: (
      <>
        The page appears instantly. <code>?q=a&amp;q=b</code> is normalised to
        the first value.
      </>
    ),
    tradeoff: "Search covers category names only, in the current language.",
  },
  {
    decision: "No results never means a dead end",
    why: "The empty state offers a Call store button.",
    tradeoff: "One more component to maintain.",
  },
  {
    decision: "Call and Directions instead of a form (decided in the UX case)",
    why: (
      <>
        Built as <code>tel:</code> links, Google Maps links and a{" "}
        <code>&lt;dl&gt;</code> for opening hours.
      </>
    ),
    tradeoff: "No written requests after the store closes.",
  },
];

const a11yPerf = [
  "Touch targets of at least 44px, WCAG AA contrast",
  "tel: links and Google Maps links",
  "aria-hidden on decorative icons, alt text on photos, a fallback when a photo is missing",
  "Animations switched off with prefers-reduced-motion",
  "WebP images, next/font, server components by default",
];

const phase2 = [
  "Supabase tables for promotions and services. The data files already have the same shape.",
  "Row Level Security policies, before the admin panel, because a policy mistake is the main security risk.",
  "Admin login and protected /admin routes, so staff can update promotions and services themselves.",
  "Server Actions with Zod validation on the server, banner uploads.",
  "LocalBusiness JSON-LD and a Google Business Profile for both stores.",
  "Lighthouse audit and the store's own domain.",
];

const learned = [
  "No tests yet. Before the admin panel I'd add tests for the date filter and the language proxy, where a bug stays silent.",
  "The hourly cache is a guess. Refreshing on save would be more precise.",
  "Search only covers category names. If the catalogue grows, I'd move it to Postgres full-text search.",
];

/**
 * One screenshot. While src is null → placeholder with the caption text.
 * A real screenshot gets a <figure> with its caption ("MVP · Home page").
 * framed: false for the hero (CaseHero already draws the frame).
 */
function Screenshot({ item, framed = true, priority = false }) {
  if (!item.src) {
    const placeholder = <ImagePlaceholder>{item.caption}</ImagePlaceholder>;
    return framed ? (
      <div className={`surface ${styles.figure}`}>{placeholder}</div>
    ) : (
      placeholder
    );
  }

  return (
    <figure className={framed ? `surface ${styles.figure}` : styles.figure}>
      <Image
        src={item.src}
        alt={item.alt}
        width={item.width ?? 1600}
        height={item.height ?? 1000}
        sizes={
          framed
            ? "(max-width: 760px) 100vw, 900px"
            : "(max-width: 1240px) 100vw, 1240px"
        }
        className={styles.figureImg}
        priority={priority}
      />
      <figcaption>
        <span>{item.caption}</span>
      </figcaption>
    </figure>
  );
}

export default function LikefonWebsite() {
  const sections = {
    context: (
      <>
        <H3>Engineering constraints</H3>
        <BulletList items={constraints} />
        <p className={`${styles.text} ${styles.spaceTop}`}>
          Audience, research and UX decisions are in the{" "}
          <Link href="/uiux/likefon-prototype">UX case study</Link>
        </p>
      </>
    ),

    goal: (
      <>
        <H3>Scope: a showroom website</H3>
        <P>
          The website shows what the store offers and sends people to the store.
          Products and prices are not online: keeping stock and prices correct
          every day is too much work for a small team.
        </P>
        <div className={`surface ${styles.scopeLists}`}>
          <p className={styles.miniLabel}>What the site shows</p>
          <ul>
            {siteShows.map((item) => (
              <li key={item} className="pill">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <P>
          This kept the data model to five simple content types. There is no
          payment flow, so there is no payment security risk. And all content is
          something the staff can actually keep up to date.
        </P>
      </>
    ),

    decisions: (
      <>
        <div className={styles.decisions}>
          {decisions.map((d) => (
            <DecisionCard
              key={d.file}
              kind="chose"
              chose={d.chose}
              over={d.over}
              why={d.why}
              cost={d.cost}
              costLabel="Trade-off"
              revisit={d.revisit}
            >
              <CodeSnippet
                code={d.code}
                file={d.file}
                href={blob(d.file, d.lines)}
              />
            </DecisionCard>
          ))}
        </div>

        <H3>Smaller calls</H3>
        <DecisionTable rows={smallerCalls} />
      </>
    ),

    design: (
      <>
        {/* one wide screenshot, then two side by side (not three equal cards) */}
        <div className={styles.galleryBlock}>
          <div className={`${styles.gallery} ${styles.cols1}`}>
            <Screenshot item={shot("catalog")} />
          </div>
        </div>
        <div className={styles.galleryBlock}>
          <div className={`${styles.gallery} ${styles.cols2}`}>
            <Screenshot item={shot("services")} />
            <Screenshot item={shot("contacts")} />
          </div>
        </div>
      </>
    ),

    development: (
      <>
        <H3>Architecture</H3>
        <figure className={styles.flow}>
          <div>
            <span className={styles.flowNode}>types/</span>
            <span data-arrow="" aria-hidden="true" />
            <span className={styles.flowNode}>data/ (TS files)</span>
            <span data-arrow="" aria-hidden="true" />
            <span className={styles.flowNode}>lib/</span>
            <span data-arrow="" aria-hidden="true" />
            <span className={styles.flowNode}>components</span>
            <span data-arrow="" aria-hidden="true" />
            <span className={styles.flowNode}>pages</span>
            <span data-arrow="planned" aria-hidden="true" />
            <span className={`${styles.flowNode} ${styles.flowPlanned}`}>
              <Tag>Planned</Tag>
              Phase 2: Supabase
            </span>
          </div>
          <figcaption>
            Components never import from data/. They call async functions in
            lib/, which return text already in the page&apos;s language. In
            Phase 2, only lib/ changes.
          </figcaption>
        </figure>

        <H3>Accessibility and performance</H3>
        <BulletList items={a11yPerf} />
      </>
    ),

    result: (
      <>
        <p className={styles.text}>
          The MVP is live: seven pages (Home, Catalog, Brands, Services,
          Promotions, Contacts, Search) in three languages, with the
          store&apos;s real services, prices and promotions. The content still
          lives in TypeScript files in data/, so every change needs me and a
          new deploy. Phase 2 fixes that, in this order:
        </p>
        <ol className={styles.list}>
          {phase2.map((step) => (
            <li key={step}>
              <Tag>Planned</Tag> {step}
            </li>
          ))}
        </ol>
      </>
    ),

    hardest: (
      <>
        <H3>Promotions that never expired</H3>
        <P>
          On a static page, new Date() runs once, at build time. So
          &quot;today&quot; was frozen, and a promotion that ended on Sunday
          would stay on the site until the next deploy. Expired prices on the
          homepage hurt the client&apos;s trust. I moved the date check into a
          cached function that compares against today in Europe/Tallinn and
          refreshes every hour. The cost is up to one hour of delay after an
          offer ends. In Phase 2, I&apos;ll refresh the cache when staff save a
          promotion instead of waiting for the timer.
        </P>
        <CodeSnippet
          code={CODE_PROMOTIONS}
          file="lib/promotions.ts"
          href={blob("lib/promotions.ts", "L19-L25")}
        />
      </>
    ),

    learned: <BulletList items={learned} />,
  };

  return (
    <CasePage>
      <CaseHero
        back={{ href: "/projects/likefon", label: "Back to Likefon" }}
        eyebrow="Commercial project · Likefon · 03 Code"
        title="Likefon website"
        result="A local website for a phone-accessories store with two locations in Narva. Its job is to turn a Google search into a call, a route or a visit."
        status={<Tag tone="progress">MVP live · Phase 2 planned</Tag>}
        snapshot={snapshot}
        links={[
          ...(LIKEFON_LIVE_URL
            ? [{ href: LIKEFON_LIVE_URL, label: "Open live site" }]
            : []),
          { href: LIKEFON_REPO_URL, label: "View code on GitHub" },
        ]}
        linksNote={LIKEFON_LIVE_URL ? undefined : "Live site after launch"}
        media={<Screenshot item={shot("home")} framed={false} priority />}
      />
      <CasePlan
        sections={sections}
        after={
          <nav
            aria-label="More from Likefon"
            className={`${styles.section} ${styles.btnRow}`}
          >
            <Link href="/projects/likefon" className={`pill ${styles.btn}`}>
              Back to Likefon
            </Link>
            <Link href="/uiux/shop-redesign" className={`pill ${styles.btn}`}>
              Brand refresh
            </Link>
            <Link
              href="/uiux/likefon-prototype"
              className={`pill ${styles.btn}`}
            >
              UX case study
            </Link>
          </nav>
        }
      />
    </CasePage>
  );
}
