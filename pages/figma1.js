// pages/figma1.js — Travel Planning App (also /uiux/travel-app).
// PROJECT PLAN: Hero → Context → Problem → Goal → Research → Decisions →
// Design → Testing → Result → Hardest problem → Learned.
// Development is skipped: this is a Figma-only project.
// Every image and text from the old page is kept (see REDESIGN-CHANGES.md).
import Image from "next/image";

import {
  BulletList,
  Callout,
  CaseHero,
  CasePage,
  CasePlan,
  Cards,
  DecisionCard,
  Facts,
  Gallery,
  H3,
  P,
  Placeholder,
  Screens,
  Steps,
  TextPanel,
  TokenGroups,
  TypeScale,
  caseStyles as styles,
} from "@/components/case";

const figmaPrototypeUrl =
  "https://www.figma.com/design/lSyW28vXTWfd7wGZ81aAnx/Diplom?node-id=0-1&m=dev&t=sgkhJ5frAjpAZyiN-1";

const finalScreens = [
  "/figma23.png",
  "/figma24.png",
  "/figma25.png",
  "/figma26.png",
  "/figma27.png",
  "/figma28.png",
  "/figma29.png",
].map((src, i) => ({ src, alt: `Travel app final screen ${i + 1}` }));

const snapshot = [
  { label: "Role", value: "UX/UI Designer" },
  { label: "Timeline", value: "4 months" },
  { label: "Stack", value: "Figma · Mobile app" },
  { label: "Status", value: "Interactive Figma prototype" },
];

const highlightMetrics = [
  { label: "Mobile screens", value: "27" },
  { label: "Survey participants", value: "48" },
  { label: "Usability tests", value: "6" },
  { label: "Personas", value: "4" },
  { label: "Components", value: "32" },
  { label: "Component sets", value: "9" },
  { label: "Instances", value: "99" },
];

const highlights = [
  <>
    <strong>27 mobile screens</strong> designed for a complete high-fidelity
    prototype.
  </>,
  <>
    <strong>48 survey participants</strong> and{" "}
    <strong>6 usability tests</strong> informed the UX direction.
  </>,
  <>
    <strong>32 reusable components</strong> and{" "}
    <strong>9 component sets</strong> supported interface consistency.
  </>,
  <>
    <strong>Group voting, favorites, chat and itinerary</strong> reduce planning
    friction.
  </>,
];

const responsibilities = [
  "UX research",
  "Personas",
  "Empathy map",
  "User scenarios",
  "User stories",
  "Low-fidelity wireframes",
  "UI design",
  "Interactive prototype",
  "Visual system",
];

const processSteps = [
  "Research",
  "Personas",
  "User stories",
  "Wireframes",
  "UI design",
  "Prototype",
];

const researchArtifacts = [
  <>
    <strong>Personas:</strong> key user segments, goals and constraints.
  </>,
  <>
    <strong>Empathy Map:</strong> emotions and pain points during group
    planning.
  </>,
  <>
    <strong>User Scenarios:</strong> journey from trip idea to final shared
    plan.
  </>,
  <>
    <strong>User Story:</strong> expectations aligned to real coordination
    needs.
  </>,
  <>
    <strong>Low-fidelity wireframes:</strong> layout, navigation and interaction
    structure.
  </>,
];

const personas = [1, 2, 3, 4].map((n) => ({
  src: `/figma1/persona${n}.png`,
  alt: `Persona ${n}`,
}));

const designDecisions = [
  [
    "Group voting",
    "Added collaborative decision-making instead of only saving places.",
    "Helps reduce conflict when several people choose activities together.",
  ],
  [
    "Swipe interaction",
    "Used a lightweight swipe flow for entertainment and places.",
    "Makes choosing activities feel faster and less overwhelming.",
  ],
  [
    "Shared itinerary",
    "Combined dates, transport, hotels and activities in one flow.",
    "Reduces switching between chats, notes and booking apps.",
  ],
  [
    "High contrast UI",
    "Used bold purple accents and clear visual hierarchy.",
    "Keeps the interface readable and energetic for a young digital audience.",
  ],
];

// Travel App design system — exactly the values from the live page.
const colorTokenGroups = [
  {
    title: "Primary",
    tokens: [
      {
        name: "Primary 600",
        value: "#8A2DCE",
        usage: "Main buttons, voting",
      },
      {
        name: "Primary 500",
        value: "#A84DE8",
        usage: "Hover, selection",
      },
      {
        name: "Primary 100",
        value: "#F1E1FE",
        usage: "Tags, soft backgrounds",
      },
    ],
  },
  {
    title: "Hover / Active",
    tokens: [
      {
        name: "Primary 700",
        value: "#7107BD",
        usage: "Pressed",
      },
      {
        name: "Primary 200",
        value: "#D194FC",
        usage: "Secondary hover, focus",
      },
    ],
  },
  {
    title: "Neutrals",
    tokens: [
      {
        name: "Neutral 900",
        value: "#111827",
        usage: "Main text, icons",
      },
      {
        name: "Neutral 700",
        value: "#374151",
        usage: "Secondary text",
      },
      {
        name: "Neutral 500",
        value: "#6B7280",
        usage: "Helper text",
      },
      {
        name: "Neutral 300",
        value: "#D1D5DB",
        usage: "Inactive elements",
      },
      {
        name: "Neutral 200",
        value: "#E5E7EB",
        usage: "Borders",
      },
      {
        name: "Neutral 100",
        value: "#F3F4F6",
        usage: "Cards",
      },
      {
        name: "Neutral 50",
        value: "#F9FAFB",
        usage: "Page background",
      },
    ],
  },
  {
    title: "Semantic",
    tokens: [
      {
        name: "Success",
        value: "#59B985",
        usage: "Confirmation",
      },
      {
        name: "Error",
        value: "#E1524C",
        usage: "Errors",
      },
      {
        name: "Warning",
        value: "#9500FF",
        usage: "Attention",
      },
    ],
  },
];

const typographyScale = [
  {
    label: "H1",
    size: 28,
    weight: 700,
    sample: "Headline",
    usage: "Screen titles",
  },
  {
    label: "H2",
    size: 20,
    weight: 700,
    sample: "Headline",
    usage: "Section titles",
  },
  {
    label: "Body",
    size: 16,
    weight: 400,
    sample: "Body text",
    usage: "Descriptions",
  },
  {
    label: "Caption",
    size: 12,
    weight: 400,
    sample: "Caption",
    usage: "Hints, tags",
  },
];

const designSystemCards = [
  {
    src: "/figma1/8pt.png",
    alt: "Travel app 8pt spacing grid Figma board",
    title: "01 · 8pt grid",
    text: "Spacing follows 8px steps, so cards and rows stay predictable.",
  },
  {
    src: "/figma1/components.png",
    alt: "Travel app reusable components Figma board",
    title: "02 · Reusable components",
    text: "Navigation bar, trip and activity cards, voting button, budget chip and inputs.",
  },
  {
    src: "/figma1/states.png",
    alt: "Travel app cards and component states Figma board",
    title: "03 · Interaction states",
    text: "Hover, active, disabled and focus states for buttons, cards and inputs.",
  },
];

const outcome = [
  "Designed a complete collaborative travel planning prototype.",
  "Created a structured UX process from research to high-fidelity UI.",
  "Validated core navigation through usability tests with 6 users.",
  "Built a reusable visual system with colors, typography and component logic.",
];

export default function Figma1() {
  const sections = {
    context: (
      <>
        <TextPanel>
          <P>
            The project was created as a full UX/UI case study for a group
            travel planning product. The focus was not only on visual screens,
            but also on research, decision-making logic, reusable UI patterns
            and a clear mobile flow.
          </P>
          <BulletList items={highlights} />
        </TextPanel>
        <Facts items={highlightMetrics} />
        <H3>My responsibilities</H3>
        <Cards items={responsibilities.map((title) => ({ title }))} />
      </>
    ),

    problem: (
      <Callout title="Problem">
        Planning a trip with friends often requires switching between chats,
        booking apps, notes, maps and budget trackers. This creates confusion,
        duplicated decisions and conflicts inside the group.
      </Callout>
    ),

    goal: (
      <Cards
        cols={2}
        items={[
          {
            title: "Product goal",
            text: "Design one collaborative mobile experience where users can plan, vote, save ideas and manage trip details together.",
          },
          {
            title: "UX solution",
            text: "Combine itinerary, voting, destinations, activities, accommodation, transport and chat into one structured flow.",
          },
        ]}
      />
    ),

    research: (
      <>
        <TextPanel>
          <P>
            The process started with UX research to understand how groups plan
            trips, resolve disagreements and keep schedules clear. Insights were
            translated into personas, empathy map, user scenarios and user
            stories, then applied to navigation and mobile UI patterns.
          </P>
          <BulletList items={researchArtifacts} />
        </TextPanel>
        <Facts
          items={[
            { label: "Participants", value: "48" },
            { label: "Usability tests", value: "6" },
            { label: "Personas", value: "4" },
            { label: "Core artifacts", value: "5" },
          ]}
        />

        <Gallery
          title="4 Personas"
          text="Personas helped define priorities: quick coordination, clarity of responsibilities and reducing friction when planning with friends."
          images={personas}
        />

        <Gallery
          cols={1}
          title="Empathy Map"
          text="The empathy map captures what users think, feel and struggle with when planning trips together. It helped shape microcopy, reduce coordination friction and make the interface feel more supportive."
          images={[{ src: "/figma1/empathymap.png", alt: "Empathy Map" }]}
        />

        <H3>User Scenarios</H3>
        <P>
          Scenarios describe the flow from intent (“Let’s plan a trip”) to
          choosing destinations, agreeing on activities, splitting budget and
          confirming the final shared plan.
        </P>
        <Steps
          items={[
            "Trip idea",
            "Destination",
            "Budget",
            "Activities",
            "Voting",
            "Shared plan",
          ]}
        />
        <Gallery
          cols={1}
          images={[{ src: "/figma1/scenario.png", alt: "Scenario" }]}
        />

        <H3>User Story</H3>
        <P>
          User stories helped validate the feature set and keep the prototype
          aligned with real expectations for group coordination, decision making
          and clarity.
        </P>
        <Callout title="Why it matters">
          User stories translate research into product requirements. They helped
          connect user goals with concrete app features before moving into
          high-fidelity UI.
        </Callout>
        <Gallery
          cols={1}
          images={[{ src: "/figma1/userstory.png", alt: "User Story" }]}
        />
      </>
    ),

    decisions: (
      <>
        <P>
          The most important product decisions focused on reducing decision
          fatigue, making collaboration clearer and keeping the interface easy
          to scan on mobile.
        </P>
        <div className={styles.decisions}>
          {designDecisions.map(([area, decision, reason]) => (
            <DecisionCard
              key={area}
              chose={area}
              why={`${decision} ${reason}`}
              cost={<Placeholder>COST: what did this choice cost?</Placeholder>}
            />
          ))}
        </div>
      </>
    ),

    design: (
      <>
        <H3>Design process</H3>
        <Steps items={processSteps} />

        <Gallery
          cols={1}
          title="Low-fidelity prototype"
          text="Hand-drawn screens to explore layout, navigation and hierarchy before moving to Figma."
          images={[
            {
              src: "/figma1/prototype.png",
              alt: "Low-fidelity hand-drawn prototype",
            },
          ]}
        />

        <H3>Design system</H3>
        <P>
          Purple marks the main actions and voting. Neutrals keep content
          readable. Semantic colors show success and errors.
        </P>
        <TokenGroups groups={colorTokenGroups} />
        <TypeScale
          intro="Inter in four sizes, so titles, text and hints are easy to tell apart on mobile."
          items={typographyScale}
        />
        <Gallery cols={3} images={designSystemCards} />

        <H3>High-fidelity UI + prototype</H3>
        <P>
          The interactive prototype covers the shared planning flow: creating an
          itinerary, voting on activities and confirming the plan.
        </P>
        <Screens images={finalScreens} label="Travel app final screens" phone />
      </>
    ),

    testing: (
      <>
        <P>
          6 usability tests and the early low-fidelity wireframes were used to
          check the structure before visual styling.
        </P>
        <Cards
          cols={2}
          items={[
            {
              title: "Validated",
              text: "Navigation, hierarchy, core flow and screen structure.",
            },
            {
              title: "Result",
              text: "The final UI had a clearer structure before visual styling was applied.",
            },
          ]}
        />
        <TextPanel>
          <P>
            <Placeholder>
              What changed after the usability tests? One or two concrete
              changes (before → after).
            </Placeholder>
          </P>
        </TextPanel>
      </>
    ),

    result: (
      <>
        <Facts
          items={[
            { label: "Screens", value: "27" },
            { label: "Components", value: "32" },
            { label: "Research", value: "48 users" },
            { label: "Testing", value: "6 users" },
          ]}
        />
        <BulletList items={outcome} />
        <p>
          Final deliverable: interactive Figma prototype, UX research artifacts,
          low-fidelity wireframes and reusable visual system.
        </p>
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
        <P>
          <Placeholder>What you learned / what you would improve.</Placeholder>
        </P>
      </TextPanel>
    ),
  };

  return (
    <CasePage>
      <CaseHero
        back={{ href: "/figma", label: "Back to Figma projects" }}
        eyebrow="University · UX/UI Case Study · Mobile App"
        title="Collaborative Travel Planning App"
        result="A mobile prototype for planning trips with friends. The app helps users choose destinations, split budgets, vote on activities, organize schedules and keep the whole group aligned in one shared travel space."
        snapshot={snapshot}
        links={[{ href: figmaPrototypeUrl, label: "Open in Figma" }]}
        media={
          <Image
            src="/figma1/figma1.png"
            alt="Travel planning app high-fidelity UI preview"
            width={1067}
            height={805}
            sizes="(max-width: 1240px) 100vw, 1240px"
            priority
          />
        }
      />
      <CasePlan sections={sections} />
    </CasePage>
  );
}
