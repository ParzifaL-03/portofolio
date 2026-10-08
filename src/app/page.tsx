import Image from "next/image";

const skills = [
  "REACT / NEXT.JS",
  "TYPESCRIPT",
  "TAILWIND",
  "NESTJS / NODE.JS",
  "POSTGRESQL",
  "MONGODB",
  "REACT NATIVE / EXPO",
  "REDIS / S3",
  "DOCKER / AWS",
  "ELECTRON / VITE",
];

type Project = {
  index: string;
  title: string;
  type: string;
  href?: string;
  description: string;
  tags: string[];
  tone: string;
  preview?: { src: string; alt: string; width: number; height: number };
};

const projects: Project[] = [
  {
    index: "01",
    title: "TEAMTRICS - AI-POWERED TEAM PLATFORM",
    type: "LIVE PRODUCT",
    href: "https://teamtrics.com/",
    description:
      "AI-powered remote-work platform for time tracking, task management, employee requests, onboarding, and team insights across web and mobile.",
    tags: ["NEXT.JS", "NESTJS", "REACT NATIVE"],
    tone: "bg-coral",
    preview: {
      src: "/teamtrics-preview.png",
      alt: "Teamtrics dashboard preview",
      width: 592,
      height: 364,
    },
  },
  {
    index: "02",
    title: "BERKAT - COOPERATIVE OPERATIONS",
    type: "INTERNAL DESKTOP APP",
    description:
      "Desktop application for KSP Berkat covering member management, savings, loans, and cashier operations. Work includes cash denomination and reconciliation workflows, alongside tools for legacy data migration and financial audits.",
    tags: ["REACT", "TYPESCRIPT", "ELECTRON", "VITE"],
    tone: "bg-mint",
    preview: {
      src: "/berkat-preview.png",
      alt: "KSP Berkat desktop dashboard with branch, member, savings, and loan summaries",
      width: 1919,
      height: 1199,
    },
  },
  {
    index: "03",
    title: "NE UPDATES - PROJECT COLLABORATION",
    type: "GOOGLE PLAY",
    href: "https://play.google.com/store/apps/details?id=com.neupdates&hl=id",
    description:
      "Mobile collaboration platform for freelancers, clients, and project teams to manage updates, access, communication, and progress in one place.",
    tags: ["REACT NATIVE", "EXPO", "REAL-TIME"],
    tone: "bg-cyan",
  },
  {
    index: "04",
    title: "REVELLE - SHOE LAUNDRY POS",
    type: "WEBSITE / PLAY STORE",
    href: "https://www.revelle.id/",
    description:
      "Backend development for a shoe-laundry POS covering customers, invoices, payments, reports, and operational workflows.",
    tags: ["NESTJS", "POSTGRESQL", "TYPESCRIPT"],
    tone: "bg-sun",
  },
];

const experiences = [
  {
    period: "2023-2026",
    company: "ATECH SOLUTION LIMITED",
    href: "https://atech.software/",
    role: "FULL STACK WEB DEVELOPER",
    description:
      "Built Teamtrics across Next.js, NestJS, and React Native; delivered employee, leave, payroll, onboarding, and invitation workflows.",
    location: "REMOTE / ASIA-PACIFIC",
    tone: "bg-white",
  },
  {
    period: "2023-PRESENT",
    company: "PINISI DEV",
    href: "https://www.pinisidev.web.id/",
    role: "FULL STACK DEVELOPER",
    description:
      "Delivered web solutions with React, Next.js, Node.js, and backend services while collaborating with local product teams.",
    location: "REMOTE / ASIA-PACIFIC",
    tone: "bg-sun",
  },
  {
    period: "2023",
    company: "GEMINI TECHNOLOGY",
    role: "FRONTEND DEVELOPER",
    description:
      "Developed a crypto wallet browser extension using React, TypeScript, Vite, and the Polkadot.js Web3 API.",
    location: "REMOTE / ASIA-PACIFIC",
    tone: "bg-mint",
  },
];

function Chip({ children, className = "bg-white" }: { children: string; className?: string }) {
  return (
    <span
      className={`${className} inline-flex shrink-0 items-center rounded-full border-2 border-ink px-2.5 py-1.5 font-mono text-[12px] font-bold leading-4 tracking-[0.04em] text-ink md:text-md md:leading-5`}
    >
      {children}
    </span>
  );
}

function BrutalButton({
  children,
  href,
  variant = "primary",
  isNewPage = false,
}: {
  children: string;
  href: string;
  variant?: "primary" | "secondary";
  isNewPage?: boolean;
}) {
  return (
    <a
      href={href}
      className={`brutal-shadow inline-flex min-h-12 items-center justify-center rounded-md border-3 border-ink px-4 py-3 font-mono text-md font-bold leading-5 tracking-[0.04em] text-ink transition-transform hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-ink/20 ${
        variant === "primary" ? "bg-coral" : "bg-white"
      }`}
      target={isNewPage ? "_blank" : "_self"}
      rel={isNewPage ? "noopener noreferrer" : undefined}
    >
      {children}
    </a>
  );
}

function SectionEyebrow({ children }: { children: string }) {
  return (
    <p className="font-mono text-md font-bold leading-5 tracking-[0.04em] text-ink">{children}</p>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      className={`brutal-shadow min-w-0 rounded-md border-4 border-ink p-4 text-ink md:p-6 ${project.tone}`}
    >
      <div className="mb-5 flex items-center justify-between gap-4 font-mono text-md font-bold leading-5 tracking-[0.04em]">
        <span>{project.index}</span>
        {project.href ? (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-right hover:underline"
          >
            {project.type} -&gt;
          </a>
        ) : (
          <span className="text-right">{project.type}</span>
        )}
      </div>

      {project.preview ? (
        <div className="mb-5 overflow-hidden rounded border-3 border-ink bg-white">
          <Image
            src={project.preview.src}
            alt={project.preview.alt}
            width={project.preview.width}
            height={project.preview.height}
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="h-auto w-full"
          />
        </div>
      ) : null}

      <h3 className="font-sans text-[22px] font-bold leading-8 text-ink md:text-[26px]">
        {project.href ? (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            {project.title}
          </a>
        ) : (
          project.title
        )}
      </h3>
      <p className="mt-3 text-base leading-7 md:text-lg">{project.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <Chip key={tag}>{tag}</Chip>
        ))}
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <header className="relative flex h-19 items-center justify-between bg-paper px-5 md:h-24 md:px-12">
        <a
          href="#top"
          className="brutal-shadow-md rounded-md border-3 border-ink bg-coral px-3 py-2 font-sans text-lg font-bold leading-8 md:px-3.5 md:py-3.5 md:text-[26px]"
        >
          PARZIFAL.DEV
        </a>
        <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex">
          {["WORK", "ABOUT", "CONTACT"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="rounded-full border-2 border-ink bg-white px-4 py-2 font-mono text-md font-bold leading-5 tracking-[0.04em] hover:bg-sun"
            >
              {item}
            </a>
          ))}
        </nav>
        <details className="group md:hidden">
          <summary className="cursor-pointer list-none rounded-md border-2 border-ink bg-white px-3 py-2 font-mono text-xs font-bold leading-4">
            MENU
          </summary>
          <nav
            aria-label="Mobile navigation"
            className="brutal-shadow absolute top-full right-5 z-10 grid min-w-40 gap-2 rounded-md border-3 border-ink bg-white p-3"
          >
            {["WORK", "ABOUT", "CONTACT"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="rounded px-3 py-2 font-mono text-sm font-bold hover:bg-sun"
              >
                {item}
              </a>
            ))}
          </nav>
        </details>
      </header>

      <section
        id="top"
        className="grid min-h-141.5 items-center gap-10 px-5 py-11 md:px-12 md:py-17.5 lg:min-h-180 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] xl:gap-15 xl:px-16"
      >
        <div className="max-w-190">
          <Chip className="bg-sun">AVAILABLE FOR REMOTE OPPORTUNITIES</Chip>
          <h1 className="mt-6 text-[clamp(2rem,6vw,5rem)] font-bold leading-[1.05] tracking-normal">
            FULL STACK
            <br />
            DEVELOPER.
          </h1>
          <p className="mt-6 max-w-175 text-base leading-7 md:text-lg">
            I build thoughtful web and mobile products with React, Next.js, NestJS, and React Native
            - from clean interfaces to reliable backend systems.
          </p>
          <div className="mt-6 flex flex-wrap gap-4">
            <BrutalButton href="#work">VIEW SELECTED WORK -&gt;</BrutalButton>
            <BrutalButton href="/cv.pdf" variant="secondary" isNewPage>
              DOWNLOAD CV
            </BrutalButton>
          </div>
          <p className="mt-6 font-mono text-xs font-bold leading-5 tracking-[0.04em] md:text-md">
            BASED IN SOUTH SULAWESI, INDONESIA - WORKING REMOTELY
          </p>
        </div>

        <aside className="brutal-shadow min-w-0 rounded-md border-4 border-ink bg-cyan p-4.5 md:p-7.5">
          <div className="flex h-12 items-center justify-between bg-ink px-4 font-mono text-xs font-bold tracking-[0.04em] text-white md:text-md">
            <span>~/faris/portfolio</span>
            <span className="text-mint">ONLINE</span>
          </div>
          <div className="mt-5 rounded-md border-3 border-ink bg-white p-5 font-mono md:mt-5.5">
            <p className="text-md font-bold tracking-[0.04em] text-coral">&gt; role</p>
            <p className="mt-2 font-sans text-[24px] font-bold leading-8">Full Stack Developer</p>
            <p className="mt-3 text-md font-bold tracking-[0.04em] text-violet">&gt; stack</p>
            <p className="mt-2 font-sans text-lg leading-7">TypeScript / React / NestJS</p>
            <p className="mt-3 text-md font-bold tracking-[0.04em] text-mint">&gt; approach</p>
            <p className="mt-2 font-sans text-lg leading-7">Build clearly. Ship reliably.</p>
          </div>
          <div className="mt-5.5 flex flex-wrap gap-2.5">
            <Chip className="bg-sun">NEXT.JS</Chip>
            <Chip className="bg-coral">NESTJS</Chip>
            <Chip className="bg-violet">REACT NATIVE</Chip>
          </div>
        </aside>
      </section>

      <section id="about" className="bg-mint px-5 py-11 md:px-16 md:py-16">
        <SectionEyebrow>01 / ABOUT &amp; SKILLS</SectionEyebrow>
        <h2 className="mt-8 max-w-300 text-[35px] font-bold leading-8.75 md:text-5xl md:leading-13.5">
          PRODUCT-MINDED ENGINEERING.
        </h2>
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="brutal-shadow rounded-md border-4 border-ink bg-white p-4.5 md:p-7.5">
            <h3 className="text-[24px] font-bold leading-8 md:text-[26px]">
              From interface details to system architecture
            </h3>
            <p className="mt-5 text-base leading-7 md:text-lg">
              I&apos;m Muhammad Faris Alghozi, a full stack developer with experience building
              remote products across HR technology, web3, and business systems. I care about clear
              UX, maintainable TypeScript, and turning real operational needs into software people
              can depend on.
            </p>
            <p className="mt-5 font-mono text-xs font-bold leading-5 tracking-[0.04em] md:text-md">
              3+ YEARS EXPERIENCE - REMOTE COLLABORATION - END-TO-END DELIVERY
            </p>
          </div>
          <div className="brutal-shadow rounded-md border-4 border-ink bg-sun p-4.5 md:p-7.5">
            <h3 className="text-[24px] font-bold leading-8 md:text-[26px]">CORE TOOLKIT</h3>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {skills.map((skill) => (
                <Chip key={skill}>{skill}</Chip>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="bg-white px-5 py-11 md:px-16 md:py-16">
        <SectionEyebrow>02 / SELECTED WORK</SectionEyebrow>
        <div className="mt-8 flex items-start justify-between gap-6">
          <h2 className="max-w-245 text-[35px] font-bold leading-8.75 md:text-5xl md:leading-13.5">
            SYSTEMS THAT SOLVE REAL PROBLEMS.
          </h2>
          <span className="hidden pt-4 font-mono text-md font-bold tracking-[0.04em] lg:block">
            {String(projects.length).padStart(2, "0")} PROJECTS
          </span>
        </div>
        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.index} project={project} />
          ))}
        </div>
      </section>

      <section className="bg-violet px-5 py-11 md:px-16 md:py-16">
        <SectionEyebrow>03 / EXPERIENCE</SectionEyebrow>
        <h2 className="mt-8 max-w-310 text-[35px] font-bold leading-8.75 md:text-5xl md:leading-13.5">
          BUILT ACROSS PRODUCTS, TEAMS, AND TIME ZONES.
        </h2>
        <div className="mt-8 grid gap-7 lg:grid-cols-3">
          {experiences.map((experience) => (
            <article
              key={experience.company}
              className={`brutal-shadow min-w-0 rounded-md border-4 border-ink p-6 ${experience.tone}`}
            >
              <Chip className="bg-coral">{experience.period}</Chip>
              {experience.href ? (
                <a
                  href={experience.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 block text-[24px] font-bold leading-8 hover:underline md:text-[26px]"
                >
                  {experience.company} -&gt;
                </a>
              ) : (
                <h3 className="mt-5 text-[24px] font-bold leading-8 md:text-[26px]">
                  {experience.company}
                </h3>
              )}
              <p className="mt-4 font-mono text-md font-bold leading-5 tracking-[0.04em]">
                {experience.role}
              </p>
              <div className="my-5 h-1 bg-ink" />
              <p className="text-base leading-7 md:text-lg">{experience.description}</p>
              <p className="mt-5 font-mono text-md font-bold leading-5 tracking-[0.04em]">
                {experience.location}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="contact"
        className="grid gap-10 bg-sun px-5 py-12 md:px-16 md:py-18 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-center"
      >
        <div>
          <SectionEyebrow>04 / LET&apos;S WORK TOGETHER</SectionEyebrow>
          <h2 className="mt-6 text-[clamp(2rem,5.5vw,5rem)] font-bold leading-[1.05]">
            HAVE A PRODUCT
            <br />
            TO BUILD?
          </h2>
          <p className="mt-6 max-w-170 text-base leading-7 md:text-lg">
            I&apos;m open to remote roles and collaborations where thoughtful engineering, clear
            communication, and product impact matter.
          </p>
        </div>
        <div className="brutal-shadow min-w-0 rounded-md border-4 border-ink bg-white p-5 md:p-7.5">
          <h3 className="text-[26px] font-bold leading-8">START A CONVERSATION</h3>
          <p className="mt-5 font-mono text-md font-bold tracking-[0.04em]">EMAIL</p>
          <div className="mt-4">
            <BrutalButton href="mailto:faris13933@gmail.com">
              faris13933@gmail.com -&gt;
            </BrutalButton>
          </div>
          <p className="mt-5 font-mono text-md font-bold tracking-[0.04em]">FIND ME ONLINE</p>
          <div className="mt-4 flex flex-wrap gap-2.5">
            <a
              className="rounded border-2 border-ink bg-cyan px-3 py-2.5 font-mono text-md font-bold tracking-[0.04em]"
              href="https://www.linkedin.com/in/muh-faris-alghozi"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              LINKEDIN -&gt;
            </a>
            <a
              className="rounded border-2 border-ink bg-cyan px-3 py-2.5 font-mono text-md font-bold tracking-[0.04em]"
              href="https://discordapp.com/users/642334162765742090"
              aria-label="Discord"
              target="_blank"
              rel="noopener noreferrer"
            >
              DISCORD -&gt;
            </a>
          </div>
          <p className="mt-5 font-mono text-md font-bold leading-5 tracking-[0.04em]">
            CURRENTLY BASED IN BULUKUMBA, INDONESIA
          </p>
        </div>
      </section>

      <footer className="flex flex-col gap-3 border-t-4 border-ink bg-cyan px-5 py-6 font-mono text-xs font-bold tracking-[0.04em] md:h-30 md:flex-row md:items-center md:justify-between md:px-12 md:py-8 md:text-md">
        <p className="font-sans text-lg font-bold leading-8 md:text-[26px]">PARZIFAL.DEV</p>
        <p>DESIGNED TO BE BOLD. BUILT TO BE USEFUL. (c) 2026</p>
      </footer>
    </main>
  );
}
