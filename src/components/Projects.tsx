import { useState } from "react";
import { motion } from "framer-motion";
import { projects } from "@/data/projects";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type ProjectNote = {
  label: string;
  text: string;
};

const showcases = [
  {
    theme: "indigo",
    bg: "#5230FF",
    fg: "#FFFFFF",
    category: "AI / Legal Technology",
    value: "An AI legal-assistance workspace for claim suggestions, document drafting, and prior-art search.",
    visualLabel: "Workflow based on inspected LegAI source; not an application screenshot.",
    notes: [
      {
        label: "Problem",
        text: "The inspected application groups legal claim and defense suggestions, initial document drafting, and prior-art searches into one workspace.",
      },
      {
        label: "Solution",
        text: "A Next.js interface presents the three tasks as separate tabs and invokes server actions for their Genkit flows.",
      },
      {
        label: "Implemented capabilities",
        text: "Claim suggestions accept a fact pattern and selected jurisdiction; document drafting accepts a document description and jurisdiction; prior-art search accepts a patent description and returns a list of generated text results.",
      },
      {
        label: "Architecture",
        text: "The inspected source defines Zod schemas, React Hook Form UI, Next.js server actions, and Genkit using googleai/gemini-2.5-flash. The source does not show a citation auditor, evidence-locking, or an external patent-database integration. Firebase use was not found in the inspected source.",
      },
      {
        label: "Attribution, status and links",
        text: "Individual contribution, completion status, and a public repository or demo URL are not established by the inspected files.",
      },
    ],
  },
  {
    theme: "vermilion",
    bg: "#FF4D2D",
    fg: "#111111",
    category: "AI / Sentiment Analysis",
    value: "A sentiment-analysis project for social-media growth, as described in the portfolio record.",
    visualLabel: "Conceptual flow from the portfolio description; not an application screenshot.",
    notes: [
      {
        label: "Problem and intended solution",
        text: "The existing portfolio description frames the project around sentiment analysis for social-media growth. A more specific problem statement or implemented solution was not available in the inspected source.",
      },
      {
        label: "Capabilities and architecture",
        text: "The portfolio lists Python, NLP, React, and Analytics. No project implementation was located to verify input sources, sentiment classes, analytics features, datasets, model behavior, or live social-media integration.",
      },
      {
        label: "Attribution, status and links",
        text: "Individual contribution, completion status, repository, and demo links remain unverified.",
      },
    ],
  },
  {
    theme: "dark",
    bg: "#0F0F10",
    fg: "#FFFFFF",
    category: "Web / Interactive Experience",
    value: "A premium automotive experience, described in the portfolio record.",
    visualLabel: "Original automotive concept illustration; not a product screenshot.",
    notes: [
      {
        label: "Problem and intended solution",
        text: "The existing portfolio describes a premium automotive showcase on AWS. No implementation source or genuine project screenshots were found in the inspected project locations.",
      },
      {
        label: "Capabilities and architecture",
        text: "React, AWS, Framer Motion, and Three.js are listed in the portfolio. Specific interactive features, deployment architecture, and client or commercial use could not be verified.",
      },
      {
        label: "Attribution, status and links",
        text: "Individual contribution, completion status, repository, and demo links remain unverified.",
      },
    ],
  },
  {
    theme: "light",
    bg: "#F5F5F2",
    fg: "#111111",
    category: "Generative AI",
    value: "Generative-AI storyboarding; association with the nearby local source is unconfirmed.",
    visualLabel: "Schema visualization from a separate local StoryBuilder app; entry match unverified.",
    notes: [
      {
        label: "Problem and intended solution",
        text: "The portfolio describes a generative-AI storyboard application. A local project named Buzz.Studio contains a storyboard-planning flow, but its relationship to this portfolio entry has not been confirmed.",
      },
      {
        label: "Capabilities found in the local StoryBuilder source",
        text: "The flow accepts a story, clip count, scene-continuity setting, and clip duration. Its structured output includes a title, character descriptions, scene numbers, durations, prompts, and optional video URLs. The UI also contains a sequential video-generation step.",
      },
      {
        label: "Architecture",
        text: "The separate local source uses a Next.js/React UI, Genkit, Gemini 2.5 Flash, and a robust generation helper. The portfolio also lists Python, but its use in this local implementation was not verified.",
      },
      {
        label: "Attribution, status and links",
        text: "The match between this source and the portfolio entry, individual contribution, completion status, and public repository or demo links remain unverified.",
      },
    ],
  },
] as const;

function ConceptNode({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="min-w-0 border border-current/45 p-4 md:p-5">
      <p className="editorial-kicker text-xs opacity-70">{title}</p>
      <p className="mt-2 text-base md:text-lg font-semibold leading-snug">{detail}</p>
    </div>
  );
}

function LegalWorkflow() {
  return (
    <div className="grid gap-4 md:grid-cols-[0.8fr_auto_1.2fr] md:items-center">
      <div className="space-y-3">
        <p className="editorial-kicker mb-4">Inputs</p>
        <ConceptNode title="Claims" detail="Fact pattern + jurisdiction" />
        <ConceptNode title="Drafting" detail="Document description + jurisdiction" />
        <ConceptNode title="Prior art" detail="Patent description" />
      </div>
      <span className="hidden md:block text-3xl" aria-hidden="true">→</span>
      <div className="space-y-3">
        <p className="editorial-kicker mb-4">Separate AI workflows</p>
        <ConceptNode title="01" detail="Potential claims or defenses" />
        <ConceptNode title="02" detail="Initial document draft" />
        <ConceptNode title="03" detail="Generated prior-art list" />
      </div>
    </div>
  );
}

function SentinelConcept() {
  return (
    <div className="flex flex-col justify-center">
      <p className="editorial-kicker mb-8">Project brief / concept, not a verified UI</p>
      <div className="grid gap-4 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-center">
        <ConceptNode title="Source brief" detail="Social-media context" />
        <span className="text-3xl text-center" aria-hidden="true">→</span>
        <ConceptNode title="Project subject" detail="Sentiment analysis" />
        <span className="text-3xl text-center" aria-hidden="true">→</span>
        <ConceptNode title="Intended use" detail="Social-media growth" />
      </div>
      <p className="mt-6 text-sm opacity-75">
        No sentiment labels, sample scores, or live data are represented.
      </p>
    </div>
  );
}

function AutomotiveConcept() {
  return (
    <div className="flex min-h-[320px] flex-col justify-between border-y border-current/40 py-6 md:min-h-[440px] md:py-10">
      <div className="flex items-start justify-between gap-6">
        <p className="editorial-kicker">Automotive / concept study</p>
        <p className="serif-italic text-sm">No brand or client implied</p>
      </div>
      <svg
        viewBox="0 0 760 300"
        role="img"
        aria-label="Original line illustration of an unbranded sports car"
        className="h-auto w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M75 199h62l55-70c19-24 47-38 78-38h187c34 0 61 12 86 37l54 54 68 17c15 4 25 17 25 32v20H66v-27c0-14 3-25 9-25Z" stroke="currentColor" strokeWidth="3" />
        <path d="m219 123-48 61h199v-80h-100c-20 0-38 7-51 19Zm165-19v80h195l-45-47c-19-20-42-33-71-33H384Z" stroke="currentColor" strokeWidth="2" />
        <path d="M72 207h51m516 0h62M66 233h111m406 0h130" stroke="currentColor" strokeWidth="2" />
        <circle cx="221" cy="234" r="39" fill="#0F0F10" stroke="currentColor" strokeWidth="3" />
        <circle cx="221" cy="234" r="16" stroke="currentColor" strokeWidth="2" />
        <circle cx="549" cy="234" r="39" fill="#0F0F10" stroke="currentColor" strokeWidth="3" />
        <circle cx="549" cy="234" r="16" stroke="currentColor" strokeWidth="2" />
        <path d="M95 192h49m490-4 38 11" stroke="currentColor" strokeWidth="4" />
      </svg>
      <p className="text-sm opacity-75">Original concept artwork; no vehicle manufacturer or deployed product is represented.</p>
    </div>
  );
}

function StoryboardConcept() {
  return (
    <div>
      <p className="editorial-kicker mb-6">Narrative → structured scene plan</p>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="border border-current/40 p-4">
          <p className="editorial-kicker text-xs opacity-70">Input</p>
          <p className="mt-3 text-xl font-semibold">Story</p>
          <div className="mt-5 h-16 border-l-2 border-current/60 pl-3 text-sm opacity-75">
            Narrative supplied by the user
          </div>
        </div>
        <div className="border border-current/40 p-4">
          <p className="editorial-kicker text-xs opacity-70">Structured output</p>
          <p className="mt-3 text-xl font-semibold">Character guide</p>
          <p className="mt-2 text-sm opacity-75">Names + descriptions</p>
          <div className="mt-5 border-t border-current/35 pt-3 text-sm">Scene number / duration / prompt</div>
        </div>
        <div className="border border-current/40 p-4">
          <p className="editorial-kicker text-xs opacity-70">Optional next step</p>
          <p className="mt-3 text-xl font-semibold">Video rendering</p>
          <p className="mt-2 text-sm opacity-75">Generated from scene prompts in the separate local app.</p>
        </div>
      </div>
      <p className="mt-5 text-sm opacity-75">Schema-based illustration, not generated story content.</p>
    </div>
  );
}

function ProjectVisual({ id }: { id: number }) {
  const content = [
    <LegalWorkflow key="legal" />,
    <SentinelConcept key="sentinel" />,
    <AutomotiveConcept key="automotive" />,
    <StoryboardConcept key="storyboard" />,
  ][id - 1];

  return (
    <div className="flex min-h-[320px] flex-col justify-center md:min-h-[440px]">
      <p className="editorial-kicker mb-6 text-xs opacity-70">{showcases[id - 1].visualLabel}</p>
      {content}
    </div>
  );
}

export default function Projects() {
  const prefersReducedMotion = useReducedMotion();
  const [expandedNotes, setExpandedNotes] = useState<Record<number, boolean>>({});

  const openNotes = (id: number) => {
    setExpandedNotes((current) => ({ ...current, [id]: true }));
    document.getElementById(`project-notes-${id}`)?.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <section id="projects" data-nav-theme="indigo">
      {projects.map((project) => {
        const style = showcases[project.id - 1];
        const details = expandedNotes[project.id] ?? false;

        return (
          <article
            key={project.id}
            data-nav-theme={style.theme}
            className="min-h-[100svh]"
            style={{ backgroundColor: style.bg, color: style.fg }}
          >
            <div className="editorial-container flex min-h-[100svh] flex-col justify-center py-24">
              <div className="grid items-center gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                >
                  <p className="editorial-kicker mb-5">
                    0{project.id} / <span className="serif-italic normal-case tracking-normal">{style.category}</span>
                  </p>
                  <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-semibold leading-[1.08] tracking-[-0.025em]">
                    {project.title}
                  </h2>
                  <p className="mt-5 max-w-[42ch] text-lg leading-[1.65]">{style.value}</p>
                  <button
                    type="button"
                    aria-controls={`project-notes-${project.id}`}
                    aria-expanded={details}
                    onClick={() => openNotes(project.id)}
                    className="serif-italic mt-7 underline underline-offset-[5px] decoration-[1.5px]"
                  >
                    Read implementation notes
                  </button>
                </motion.div>

                <ProjectVisual id={project.id} />
              </div>

              <div className="mt-10 grid gap-3 border-t border-current/30 pt-5 md:grid-cols-[0.7fr_1.3fr]">
                <p className="editorial-kicker text-xs opacity-70">Portfolio-listed stack</p>
                <p className="text-sm md:text-right">{project.tech.join(" / ")}</p>
              </div>
            </div>

            <div className="editorial-container pb-16">
              <details
                id={`project-notes-${project.id}`}
                open={details}
                onToggle={(event) => {
                  const isOpen = event.currentTarget.open;
                  setExpandedNotes((current) => current[project.id] === isOpen
                    ? current
                    : { ...current, [project.id]: isOpen });
                }}
                className="border-t border-current/40"
              >
                <summary className="serif-italic cursor-pointer py-5 text-lg underline underline-offset-[5px]">
                  Project evidence &amp; implementation notes
                </summary>
                <dl className="grid gap-x-12 md:grid-cols-2">
                  {style.notes.map((note: ProjectNote) => (
                    <div key={note.label} className="border-t border-current/25 py-5">
                      <dt className="editorial-kicker text-xs opacity-70">{note.label}</dt>
                      <dd className="mt-3 max-w-[65ch] text-base leading-[1.65]">{note.text}</dd>
                    </div>
                  ))}
                </dl>
              </details>
            </div>
          </article>
        );
      })}
    </section>
  );
}
