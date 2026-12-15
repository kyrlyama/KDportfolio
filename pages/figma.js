// pages/figma.js — list of Figma case studies (/figma).
// Linked from the "Figma" bubble on the home page, the Figma filter on
// /projects and the "Back to Figma projects" links in the cases.
// Same layout as /android_studio: one surface card per project.
import Link from "next/link";

import Carousel from "@/components/Carousel";
import { Tag, caseStyles as styles } from "@/components/case";

const cases = [
  {
    title: "Likefon website prototype",
    href: "/uiux/likefon-prototype",
    tags: [{ label: "Commercial project", tone: "accent" }, { label: "Website" }],
    text: "A researched, high-fidelity prototype for Likefon, a phone-accessories shop with two stores in Narva. It shows accessories, services and promotions, and turns online searches into store visits.",
    meta: "Figma · FigJam",
    images: ["/figma3/figma1.png"],
    aspect: "landscape",
  },
  {
    title: "Travel Planning App",
    href: "/uiux/travel-app",
    tags: [{ label: "Mobile app" }],
    text: "A prototype for an app that helps friends plan group trips: destination selection, a shared budget, AI recommendations and swipe-based voting for activities.",
    meta: "Figma · Interactive prototype",
    images: [
      "/figma23.png",
      "/figma24.png",
      "/figma25.png",
      "/figma26.png",
      "/figma27.png",
      "/figma28.png",
      "/figma29.png",
      "/figma22.png",
    ],
    aspect: "phone",
  },
  {
    title: "Gift Helper",
    href: "/uiux/gift-helper",
    tags: [{ label: "Mobile app" }],
    text: "A mobile app that helps people find a gift by age, budget, hobbies and occasion. It includes calendar reminders and a contact list for keeping ideas in one place.",
    meta: "Figma · Interactive prototype",
    images: [
      "/figma1.png",
      "/figma12.png",
      "/figma13.png",
      "/figma14.png",
      "/figma15.png",
      "/figma16.png",
      "/figma17.png",
    ],
    aspect: "phone",
  },
];

export default function Figma() {
  return (
    <div className={styles.page}>
      <Link href="/projects" className={styles.backLink}>
        All projects
      </Link>
      <header>
        <p className={styles.eyebrow}>UX/UI · Figma</p>
        <h1 className={styles.h1}>Figma projects</h1>
        <p className={styles.lead}>
          Three UX case studies, from research and user flows to interactive
          prototypes.
        </p>
      </header>

      <div className={styles.appList}>
        {cases.map((c) => (
          <article key={c.href} className={`surface ${styles.appCard}`}>
            <div className={styles.appMedia}>
              <Carousel
                images={c.images}
                alt={`${c.title} preview`}
                aspect={c.aspect}
              />
            </div>
            <div className={styles.appBody}>
              <div className={styles.tags}>
                {c.tags.map((t) => (
                  <Tag key={t.label} tone={t.tone}>
                    {t.label}
                  </Tag>
                ))}
              </div>
              <h2 className={styles.cardTitle}>{c.title}</h2>
              <p className={styles.cardText}>{c.text}</p>
              <p className={styles.cardMeta}>{c.meta}</p>
              <Link href={c.href} className={`pill ${styles.btn}`}>
                Open case study
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
