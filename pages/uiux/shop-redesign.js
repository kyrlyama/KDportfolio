// pages/uiux/shop-redesign.js — Like store redesign.
// PROJECT PLAN order. Brand mockup is the hero, logo versions are in "Design",
// before/after photos are in "Result". No image is shown twice.
import Image from "next/image";
import Link from "next/link";

import {
  BulletList,
  CaseHero,
  CasePage,
  CasePlan,
  DecisionCard,
  Facts,
  Gallery,
  P,
  Placeholder,
  TextPanel,
  caseStyles as styles,
} from "@/components/case";

const snapshot = [
  { label: "Role", value: "Brand designer · Solo" },
  { label: "Timeline", value: <Placeholder>MONTHS</Placeholder> },
  { label: "Stack", value: "Affinity Designer" },
  { label: "Status", value: "Approved, used in both stores" },
];

const logoVersions = [
  {
    src: "/uiux/redesign/Logo_likefon_1.png",
    alt: "Like logo, version 1",
    title: "Version 1 (used in the stores)",
  },
  {
    src: "/uiux/redesign/Logo_likefon_2.png",
    alt: "Like logo, version 2",
    title: "Version 2",
  },
  {
    src: "/uiux/redesign/logo_likefon_3.png",
    alt: "Like logo, version 3",
    title: "Version 3",
  },
];

const outcome = [
  "A more readable mark increased clarity and category association.",
  "Testing at small sizes helped keep the logo scalable and consistent.",
  "Mockups validated how the identity performs in real retail contexts.",
];

export default function ShopRedesign() {
  const sections = {
    context: (
      <TextPanel>
        <BulletList
          items={[
            <>
              <strong>Store type:</strong> local retail shop.
            </>,
            <>
              <strong>What it sells:</strong> phone accessories and headsets.
            </>,
            <>
              <strong>Competitive context:</strong> strong competition with
              Click, Evelatus, and OnOff.
            </>,
          ]}
        />
        <P>
          Part of the <Link href="/projects/likefon">Likefon project</Link>:
          brand refresh → UX case study → website.
        </P>
      </TextPanel>
    ),

    problem: (
      <>
        <TextPanel>
          <P>
            <strong>UX / Visual audit.</strong> The original mark was too
            abstract and didn’t communicate the store’s category well. It also
            lost clarity at small sizes, reducing memorability and trust.
          </P>
        </TextPanel>
      </>
    ),

    goal: (
      <TextPanel>
        Create a clearer and more recognisable brand mark that is readable at
        distance, scalable for print and digital use, and visually connected to
        the store’s category.
      </TextPanel>
    ),

    research: (
      <TextPanel>
        <P>
          The refresh was based on competitor and customer research in a
          competitive mall environment (Click, Evelatus, OnOff).
        </P>
        <P>
          <Placeholder>
            What did you look at in competitors’ logos? What did customers say?
          </Placeholder>
        </P>
      </TextPanel>
    ),

    decisions: (
      <div className={styles.decisions}>
        <DecisionCard
          chose={<Placeholder>X</Placeholder>}
          over={<Placeholder>Y</Placeholder>}
          why={<Placeholder>why</Placeholder>}
          cost={<Placeholder>cost</Placeholder>}
        />
      </div>
    ),

    design: (
      <>
        <P>
          I drew three versions of the new mark, each at several sizes to check
          how it scales.
        </P>
        <Gallery cols={3} title="Logo versions" images={logoVersions} />
      </>
    ),

    testing: (
      <TextPanel>
        <P>
          I compared the mark at large and small sizes. In Version 1 the
          smallest size drops the phone icon and keeps only the word “Like”.
        </P>
        <P>
          <Placeholder>Why did Version 1 win?</Placeholder>
        </P>
      </TextPanel>
    ),

    result: (
      <>
        <div className={styles.compare}>
          <Gallery
            cols={1}
            images={[
              {
                src: "/uiux/redesign/beforeredesign.jpg",
                alt: "Before redesign",
                title: "Before",
                text: "Abstract mark with low association to the store’s products and weak scalability.",
              },
            ]}
          />
          <Gallery
            cols={1}
            images={[
              {
                src: "/uiux/redesign/like-store-final.png",
                alt: "Like store after redesign",
                title: "After",
                text: "The redesigned identity is now visible in the real retail environment and works clearly at storefront scale.",
              },
            ]}
          />
        </div>
        <Facts
          items={[
            { label: "Logo versions explored", value: "3" },
            { label: "Stores using the new identity", value: "2" },
          ]}
        />
        <p>Approved by management and used in both stores.</p>
      </>
    ),

    hardest: (
      <TextPanel>
        <P>
          <Placeholder>
            The hardest problem in this project and how you solved it.
          </Placeholder>
        </P>
      </TextPanel>
    ),

    learned: (
      <TextPanel>
        <BulletList items={outcome} />
        <P>
          <Placeholder>
            What I&apos;d improve: 1–2 things you would do differently now.
          </Placeholder>
        </P>
      </TextPanel>
    ),
  };

  return (
    <CasePage>
      <CaseHero
        back={{ href: "/projects/likefon", label: "Likefon project" }}
        eyebrow="Commercial · Visual identity update · Affinity Designer"
        title="Like store redesign"
        result="Refreshing a local phone accessories retailer’s identity to improve clarity, trust, and visibility in a competitive mall environment."
        snapshot={snapshot}
        links={[{ href: "/uiux", label: "Back to UI/UX" }]}
        media={
          <Image
            src="/uiux/redesign/like-brand-mockup.png"
            alt="New Like identity on business cards, a sticker, a bag and a T-shirt"
            width={1535}
            height={1024}
            sizes="(max-width: 1240px) 100vw, 1240px"
            priority
          />
        }
      />
      {/* когда впишешь «What I'd improve», убери titles: вернётся общий заголовок */}
      <CasePlan sections={sections} titles={{ learned: "What I learned" }} />
    </CasePage>
  );
}
