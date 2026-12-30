// pages/project4.js — Stock Tracker (also /projects/stock-tracker).
// PROJECT PLAN order: Context → Problem → Goal → Research → Decisions →
// Design → Development → Testing → Result → Hardest → Learned.
// Every old feature, decision and all 4 screenshots are kept.
import Image from "next/image";
import Link from "next/link";

import {
  BulletList,
  CaseHero,
  CasePage,
  CasePlan,
  Cards,
  DecisionCard,
  Facts,
  H3,
  P,
  Placeholder,
  Screens,
  TextPanel,
  Todo,
  caseStyles as styles,
} from "@/components/case";

const screens = [
  {
    src: "/project40.png",
    alt: "Stock Tracker: form for adding and removing screen protectors",
    caption:
      "Add or remove stock: brand, phone model, glass type, quantity and store in one form.",
  },
  {
    src: "/project41.png",
    alt: "Stock Tracker: stock search with filters and a results table",
    caption:
      "Search: filter by brand, model, glass type, availability and store.",
  },
  {
    src: "/project42.png",
    alt: "Stock Tracker: photo upload for a handwritten sales sheet",
    caption:
      "Sales report (in development): upload a photo of a handwritten sales sheet.",
  },
  {
    src: "/project43.png",
    alt: "Stock Tracker: editable sales table with Excel export",
    caption:
      "Sales report (in development): check the rows, then download an Excel file.",
  },
];

const snapshot = [
  { label: "Role", value: "Solo: design, frontend, PHP backend, database" },
  { label: "Timeline", value: <Placeholder>MONTHS</Placeholder> },
  { label: "Stack", value: "PHP, MySQL, JavaScript, Bootstrap, SheetJS, Claude API" },
  { label: "Status", value: "In daily use" },
];

// Стек указан один раз, в snapshot выше
const snapshotDetails = [
  {
    label: "Project type",
    value: "Full-stack inventory & sales management system",
  },
  {
    label: "Focus",
    value:
      "Duplicate-safe multi-store stock tracking, AI-assisted sales digitization (in progress)",
  },
];

const constraints = [
  {
    title: "Several users",
    text: "Multiple staff members add stock at the same time.",
  },
  {
    title: "Busy staff",
    text: <Placeholder>e.g. one screen, a few taps, no training</Placeholder>,
  },
  {
    title: "Budget",
    text: <Placeholder>e.g. free hosting and tools only</Placeholder>,
  },
];

const decisions = [
  {
    kind: "chose",
    chose: "MySQL",
    over: "flat files / localStorage",
    why: "several staff members add stock at the same time.",
    cost: "it needs a PHP + MySQL host and more setup.",
    result: "both stores update one database, from any device.",
  },
  {
    kind: "fixed",
    chose: "Duplicate stock entries",
    result: (
      <>
        solved with a unique key in the database. Details in{" "}
        <a href="#hardest">The hardest problem</a>.
      </>
    ),
  },
  {
    kind: "chose",
    chose: "AI-assisted sales entry",
    over: "manual retyping",
    why: "staff retype sales from handwritten sheets by hand.",
    cost: "AI can misread handwriting, so every low-confidence field is flagged for a human check.",
    result:
      "in development. Photo upload, the editable table and Excel export are built.",
  },
];

const features = [
  {
    title: "Duplicate-safe stock updates",
    text: "Adding an existing model to the same store increases its quantity instead of creating a new row.",
  },
  {
    title: "Two-store inventory tracking",
    text: "Stock is tracked separately for two store locations, with color-coded badges to tell them apart at a glance.",
  },
  {
    title: "Search and filtering",
    text: "Inventory can be searched and filtered by brand, model, type, and availability, with model suggestions pulled live from existing stock.",
  },
  {
    title: "AI-assisted sales digitization (in development)",
    text: "A photo of a handwritten sales sheet can be uploaded and processed to extract each row into an editable table, flagging low-confidence fields for review.",
  },
  {
    title: "Excel export",
    text: "Reviewed sales data can be exported to a formatted .xlsx file matching the store's existing paperwork, generated client-side.",
  },
  {
    title: "Live deployment",
    text: "The system runs on a live PHP and MySQL host and is used by store staff for day-to-day stock management.",
  },
];

const improvements = [
  "Finish and polish the AI-assisted sales digitization flow, including better handling of low-confidence fields.",
  "Add user roles for admin and staff accounts.",
  "Add edit/delete actions for existing inventory entries.",
  "Improve form validation and empty states.",
  "Add a simple reporting view for stock trends across both stores.",
];

export default function Project4() {
  const sections = {
    context: (
      <>
        <Cards
          items={snapshotDetails.map((d) => ({
            label: d.label,
            title: d.value,
          }))}
        />
        <H3>Constraints</H3>
        <Cards items={constraints} />
      </>
    ),

    problem: (
      <TextPanel>
        The two people who order stock had no quick way to see how many screen
        protectors were left for each phone model in each of the two stores.
        To find out, they had to message a staff member, who searched the
        shelves, counted and replied in a chat. Every order started with this
        back-and-forth.
      </TextPanel>
    ),

    goal: (
      <TextPanel>
        Replace the manual, paper-based process with a live, database-backed
        tool that store staff use every day.
      </TextPanel>
    ),

    research: (
      <Cards
        items={[
          {
            title: "What I built first",
            text: "A general tool that tracked phone cases in a JSON file. It didn't fit how the team works.",
          },
          {
            title: "What the owners told me",
            text: "Cases are chosen by look, so staff just send a photo from the other store. Screen protectors sell best, and for them only the exact quantity matters.",
          },
          {
            title: "Who it is for",
            text: "Mainly the two people who place orders. They need the counts at a glance, without asking staff every time.",
          },
        ]}
      />
    ),

    decisions: (
      <div className={styles.decisions}>
        {decisions.map((d) => (
          <DecisionCard key={d.chose} costLabel="Trade-off" {...d} />
        ))}
      </div>
    ),

    design: (
      <Todo>
        Screens / wireframes / layout decisions (e.g. color-coded store badges).
      </Todo>
    ),

    development: (
      <>
        <H3>Key features</H3>
        <Cards cols={2} items={features} />
        <H3>Screenshots</H3>
        <P>
          Main screens showing the stock management interface, the two-store
          view, and the inventory workflow.
        </P>
        <Screens images={screens} label="Stock Tracker screenshots" />
      </>
    ),

    testing: (
      <Cards
        cols={2}
        items={[
          {
            label: "Version 1",
            title: "General inventory tool",
            text: "Phone cases in a JSON file. The counts weren't what the team needed.",
          },
          {
            label: "Version 2",
            title: "Rebuilt around screen protectors",
            text: "Phone model, glass type, store and quantity in a MySQL database. Counts for both stores sit side by side.",
          },
        ]}
      />
    ),

    result: (
      <>
        <Facts
          items={[
            { label: "Phone models in the catalogue", value: "~120" },
            { label: "Glass types per model", value: "2–3" },
            { label: "Stores using it daily", value: "2" },
          ]}
        />
        <p>
          The system replaced manual stock tracking, and staff in both stores
          use it every day. Duplicate entries no longer distort the counts.
        </p>
        <p>
          The catalogue covers Samsung A and S series and iPhone 6 to 18, and it
          is still being filled in. AI-assisted sales entry is in development.
        </p>
      </>
    ),

    hardest: (
      <TextPanel>
        <P>
          Adding a model that was already in stock created a second row instead
          of increasing the quantity, so the counts the owners relied on were
          wrong. I fixed it in the database rather than in the code: a unique
          key on model, glass type and store, and an INSERT … ON DUPLICATE KEY
          UPDATE query that adds to the existing quantity. Now a duplicate
          cannot appear, whichever device or person adds the stock.
        </P>
      </TextPanel>
    ),

    learned: (
      <TextPanel>
        <P>What I&apos;d do next:</P>
        <BulletList items={improvements} />
      </TextPanel>
    ),
  };

  return (
    <CasePage>
      <CaseHero
        eyebrow="Commercial · Full-stack · Likefon"
        title="Stock Tracker: inventory for a screen-protector store"
        result="A full-stack web application for tracking screen protector stock across two store locations, replacing a manual, paper-based process with a live, database-backed tool used daily by staff."
        snapshot={snapshot}
        links={[
          {
            href: "https://github.com/kyrlyama/practice",
            label: "GitHub repository",
          },
        ]}
        media={
          <Image
            src="/project40.png"
            alt="Stock Tracker: form for adding and removing screen protectors"
            width={3837}
            height={1962}
            sizes="(max-width: 1240px) 100vw, 1240px"
            priority
          />
        }
      />
      <CasePlan
        sections={sections}
        after={
          <aside className={`surface ${styles.alsoFor}`}>
            <p>Also for Likefon: brand refresh, UX case study and website.</p>
            <Link href="/projects/likefon" className={`pill ${styles.btn}`}>
              See the Likefon project
            </Link>
          </aside>
        }
      />
    </CasePage>
  );
}
