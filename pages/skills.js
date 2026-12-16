// pages/skills.js
import Image from "next/image";

import styles from "@/styles/Skills.module.css";

export default function Skills() {
  const TOOLS = [
    { img: "/tools/figma.png", title: "Figma" },
    { img: "/tools/photoshop.png", title: "Photoshop" },
    { img: "/tools/illustrator.png", title: "Illustrator" },
    { img: "/tools/affinity.png", title: "Affinity" },
    { img: "/tools/vscode.png", title: "VS Code" },
    { img: "/tools/github.png", title: "Git & GitHub" },
    { img: "/tools/vercel.png", title: "Vercel" },
    { img: "/tools/touchdesigner.png", title: "TouchDesigner" },
    { img: "/tools/androidstudio.png", title: "Android Studio" },
  ];

  const LANGS = [
    { name: "Russian", level: "Native" },
    { name: "English", level: "B2" },
    { name: "Estonian", level: "A2" },
  ];

  const SOFT = [
    "Owning a project end to end, from brief to launch",
    "Explaining design and tech decisions to non-technical people",
    "Turning feedback from users and staff into changes",
    "Working independently and asking for input early",
    "Learning new tools fast",
    "Working in English, Russian and Estonian",
  ];

  const TECHNOLOGIES = [
    {
      lead: "Frontend & Web Development",
      text: "HTML5, CSS3 / SCSS, JavaScript (ES6+), TypeScript, React, Next.js (App Router, Server Components), Tailwind CSS, Bootstrap",
    },
    {
      lead: "Web quality",
      text: "Accessibility (WCAG 2.1 AA), multilingual sites (i18n, next-intl), SEO (metadata, hreflang, canonical URLs), performance (WebP images, next/font)",
    },
    {
      lead: "Backend & Databases",
      text: "Node.js, PHP, MySQL / SQL, REST APIs, JSON, Fetch API",
    },
    {
      lead: "AI & Data",
      text: "Claude API (vision) for reading handwritten sales sheets, Excel export with SheetJS",
    },
    {
      lead: "Design & Prototyping",
      text: "Figma, design tokens, Adobe Photoshop, Adobe Illustrator, Affinity, TouchDesigner",
    },
    {
      lead: "Version Control & Deployment",
      text: "Git, GitHub, Vercel, VS Code",
    },
    {
      lead: "Currently learning",
      text: "Supabase (Postgres, Row Level Security), automated tests with Vitest, web analytics and A/B testing",
    },
    {
      lead: "Mobile Development",
      text: "Android Studio, Java / Kotlin basics, calculator and translator app projects",
    },
  ];

  const APPROACHES = [
    "User Research: collecting insights through interviews, surveys, and observations.",
    "Personas & Empathy Maps: defining user needs, emotions, and motivations.",
    "Customer Journey Mapping: visualizing user flows and identifying pain points.",
    "Information Architecture: organizing content and navigation in a clear way.",
    "Wireframing & Prototyping: from low-fidelity sketches to high-fidelity interactive Figma prototypes.",
    "Usability Testing: validating ideas with users and iterating designs.",
    "Design Systems & UI Guidelines: ensuring consistency across the product.",
    "Accessibility: designing and building to WCAG 2.1 AA (contrast, touch targets, alt text, reduced motion).",
  ];

  const CORE = [
    {
      title: "Frontend development",
      text: "Building responsive, accessible and multilingual interfaces: pages, forms, filters, search and case layouts.",
      tags: ["TypeScript", "React", "Next.js", "Tailwind CSS", "WCAG AA"],
    },
    {
      title: "UI/UX design",
      text: "Creating user flows, wireframes, prototypes, design systems, and case-study presentations.",
      tags: ["Figma", "User flows", "Wireframes", "Prototypes"],
    },
    {
      title: "Data & logic",
      text: "Working with databases, APIs, filtering and validation; building a PHP and MySQL tool used daily by store staff.",
      tags: ["PHP", "MySQL", "REST APIs", "JSON"],
    },
  ];

  return (
    <main className={styles.skillsPage}>
      <div className={styles.wrap}>
        <section className={styles.hero}>
          <p className={styles.eyebrow}>Skills overview</p>
          <h1 className={styles.heroTitle}>
            Design engineering: UI/UX, frontend and practical product building
          </h1>
          <p className={styles.heroLead}>
            I combine frontend development with UI/UX thinking: building
            responsive interfaces, structuring content, prototyping user flows,
            and turning design ideas into working web pages.
          </p>
        </section>

        <section className={styles.coreGrid}>
          {CORE.map((item) => (
            <article key={item.title} className={styles.coreCard}>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
              <div className={styles.tagRow}>
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
        </section>

        <div className={styles.row}>
          <section className={styles.bigCard}>
            <div className={styles.cardHeader}>
              <h2 className={styles.title}>Tools & Software</h2>
              <span>{TOOLS.length} tools</span>
            </div>

            <div className={styles.grid2}>
              {TOOLS.map((t) => (
                <div key={t.title} className={styles.smallCard}>
                  <div className={styles.iconBox}>
                    <Image
                      src={t.img}
                      alt={`${t.title} icon`}
                      width={22}
                      height={22}
                    />
                  </div>
                  <div className={styles.smallText}>{t.title}</div>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.bigCard}>
            <div className={styles.cardHeader}>
              <h2 className={styles.title}>Languages</h2>
              <span>Communication</span>
            </div>

            <div className={styles.langList}>
              {LANGS.map((l) => (
                <div
                  key={l.name}
                  className={`${styles.smallCard} ${styles.singleCell}`}
                >
                  <div className={styles.langRow}>
                    <span className={styles.langName}>{l.name}</span>
                    <span className={styles.langSep}>·</span>
                    <span className={styles.langLevel}>{l.level}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.bigCard}>
            <div className={styles.cardHeader}>
              <h2 className={styles.title}>Soft Skills</h2>
              <span>Work style</span>
            </div>

            <div className={`${styles.grid2} ${styles.softGrid}`}>
              {SOFT.map((t) => (
                <div key={t} className={styles.softCard}>
                  <div className={styles.softText}>{t}</div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className={`${styles.bigCard} ${styles.fullWidth}`}>
          <div className={styles.cardHeader}>
            <h2 className={styles.title}>Technologies</h2>
            <span>Development stack</span>
          </div>

          <div className={styles.techGrid}>
            {TECHNOLOGIES.map((it) => (
              <article key={it.lead} className={styles.techCard}>
                <h3>{it.lead}</h3>
                <p>{it.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={`${styles.bigCard} ${styles.fullWidth}`}>
          <div className={styles.cardHeader}>
            <h2 className={styles.title}>Design Approaches</h2>
            <span>UX process</span>
          </div>

          <div className={styles.approachGrid}>
            {APPROACHES.map((txt) => (
              <article key={txt} className={styles.lineCard}>
                {highlightLead(txt)}
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

function highlightLead(str) {
  const [lead, rest] = str.split(": ");
  return (
    <>
      <span className={styles.lead}>{lead}</span>
      {rest ? <span className={styles.lineText}>: {rest}</span> : null}
    </>
  );
}
