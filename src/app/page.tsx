import Image from "next/image";
import { ThemeToggle } from "@/components/ThemeToggle";
import { projects, type Project } from "@/data/projects";
import { education, experience, skills } from "@/data/resume";

const nav = ["Projects", "Experience", "Education", "Skills", "Contact"];

const contacts = [
  { label: "Email", text: "alshaikhhasa@wisc.edu", href: "mailto:alshaikhhasa@wisc.edu" },
  { label: "LinkedIn", text: "raad-hassan-160b3220a", href: "https://www.linkedin.com/in/raad-hassan-160b3220a" },
  { label: "GitHub", text: "Raaooddee", href: "https://github.com/Raaooddee" },
  { label: "Phone", text: "+1 (608) 335-7032", href: "tel:+16083357032" },
];

const button = "inline-flex min-h-12 items-center rounded-md px-6 font-semibold";

/** "February 2026" becomes "Feb 2026". */
const shortPeriod = (period: string) => period.replace(/([A-Z][a-z]{2})[a-z]+/g, (word, short) => (word === "Present" ? word : short));

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  const id = title.toLowerCase();
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-28 border-t border-line py-16 sm:scroll-mt-20 sm:py-24">
      <h2 id={`${id}-title`} className="mb-10 text-3xl font-bold tracking-tight sm:mb-14 sm:text-4xl">
        {title}
      </h2>
      {children}
    </section>
  );
}

function Logo({ src }: { src?: string }) {
  return (
    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-line bg-white p-1.5">
      {src && <Image src={src} alt="" width={48} height={48} className="h-full w-full object-contain" />}
    </span>
  );
}

/** Stands in for a screenshot: a small map with its shortest route drawn on. */
function RouteDrawing() {
  const paths = "M60 210 150 120 270 70 400 95 540 60M150 120 190 230 320 190 400 95M60 210 190 230 250 330 400 300 320 190M400 300 520 230 540 60M520 230 590 330 400 300M320 190 520 230";
  const places = [[60, 210], [150, 120], [270, 70], [400, 95], [540, 60], [190, 230], [320, 190], [250, 330], [400, 300], [520, 230], [590, 330]];
  return (
    <svg viewBox="0 0 640 400" className="h-full w-full" aria-hidden>
      <path d={paths} fill="none" stroke="var(--line)" strokeWidth="3" />
      <path d="M60 210 190 230 320 190 520 230 590 330" pathLength={1} className="route" fill="none" stroke="var(--accent)" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
      {places.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="9" fill="var(--surface)" stroke="var(--text)" strokeWidth="3" />
      ))}
    </svg>
  );
}

function ProjectEntry({ project: p }: { project: Project }) {
  return (
    <article className="grid gap-7 lg:grid-cols-[7fr_6fr] lg:gap-12">
      {/* The text links below go to the same place, so this one is skipped by keyboards and screen readers. */}
      <a href={p.links[0].href} tabIndex={-1} aria-hidden className="block aspect-[16/10] self-start overflow-hidden rounded-lg border border-line bg-surface">
        {p.image ? (
          <Image src={p.image} alt="" width={1280} height={800} sizes="(min-width: 1024px) 580px, 100vw" className="h-full w-full object-cover object-top" />
        ) : (
          <RouteDrawing />
        )}
      </a>
      <div>
        <h3 className="wide text-2xl font-bold tracking-tight">{p.title}</h3>
        <p className="mt-1 text-lg">{p.tagline}</p>
        <p className="mt-2 text-sm text-muted">
          {p.period}
          {p.role && ` · ${p.role}`}
        </p>
        <p className="mt-5 leading-relaxed text-muted">{p.description}</p>
        <ul className="mt-5 list-disc space-y-2 pl-5 leading-relaxed marker:text-accent">
          {p.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="mt-5 text-sm leading-relaxed text-muted">
          <span className="font-semibold text-text">Built with</span> {p.skills.join(", ")}
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-7">
          {p.links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="link inline-flex min-h-11 items-center font-semibold">
                {link.label}
                <span className="sr-only"> for {p.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only z-20 rounded-md bg-accent px-5 py-3 font-semibold text-on-accent focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>

      <header className="sticky top-0 z-10 border-b border-line bg-bg">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-5 sm:h-16 sm:flex-nowrap sm:px-8">
          <a href="#main" className="wide inline-flex min-h-11 items-center text-lg font-bold">
            Raad
          </a>
          <nav aria-label="Main" className="order-last w-full sm:order-none sm:ml-auto sm:mr-3 sm:w-auto">
            <ul className="flex justify-between sm:gap-7">
              {nav.map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="inline-flex min-h-11 items-center text-xs font-medium text-muted hover:text-text min-[360px]:text-sm sm:text-base">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main id="main" tabIndex={-1} className="mx-auto max-w-6xl px-5 outline-none sm:px-8">
        <div className="grid items-center gap-10 py-14 sm:py-20 md:grid-cols-[1fr_auto] md:gap-16 lg:py-28">
          <div>
            <h1 className="text-5xl font-extrabold leading-[0.98] tracking-tight sm:text-6xl lg:text-7xl">
              Raad AlShaikh Hasan
            </h1>
            <p className="mt-7 max-w-xl text-xl leading-relaxed sm:text-2xl sm:leading-relaxed">
              I like work where a model or a dataset ends up in something people can use.
            </p>
            <p className="mt-4 max-w-xl leading-relaxed text-muted sm:text-lg">
              I study Computer Science and Data Science at UW-Madison, graduating in May 2028. I&apos;m looking for a
              Summer 2027 internship in AI or data.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#projects" className={`${button} bg-accent text-on-accent hover:opacity-90`}>
                See my projects
              </a>
              <a href="/resume.pdf" className={`${button} border border-muted hover:border-accent hover:text-accent`}>
                Resume (PDF)
              </a>
            </div>
          </div>
          <Image
            src="/raad.png"
            alt="Raad, smiling, in a white shirt and dark tie"
            width={1011}
            height={1024}
            sizes="(min-width: 1024px) 340px, 240px"
            priority
            className="order-first aspect-[4/5] w-36 rounded-lg object-cover object-bottom sm:w-48 md:order-none md:w-64 lg:w-[340px]"
          />
        </div>

        <Section title="Projects">
          <div className="space-y-20 sm:space-y-28">
            {projects.map((p) => (
              <ProjectEntry key={p.id} project={p} />
            ))}
          </div>
        </Section>

        <Section title="Experience">
          <ol className="space-y-12">
            {experience.map((job) => (
              <li key={`${job.org}-${job.period}`} className="grid gap-3 md:grid-cols-[11rem_1fr] md:gap-8">
                <p className="text-sm font-medium text-muted md:pt-1">{shortPeriod(job.period)}</p>
                <div>
                  <div className="flex items-start gap-4">
                    <Logo src={job.logo} />
                    <div>
                      <h3 className="text-lg font-bold leading-snug">{job.title}</h3>
                      <p className="mt-0.5 text-muted">
                        {job.org}, {job.location}
                      </p>
                    </div>
                  </div>
                  <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 leading-relaxed marker:text-accent">
                    {job.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="Education">
          <ul className="space-y-10">
            {education.map((edu) => (
              <li key={edu.school} className="grid gap-3 md:grid-cols-[11rem_1fr] md:gap-8">
                <p className="text-sm font-medium text-muted md:pt-1">{shortPeriod(edu.period)}</p>
                <div className="flex items-start gap-4">
                  <Logo src={edu.logo} />
                  <div>
                    <h3 className="text-lg font-bold leading-snug">{edu.degree}</h3>
                    <p className="mt-0.5 text-muted">
                      {edu.school}
                      {edu.location && `, ${edu.location}`}
                    </p>
                    {edu.highlights && <p className="mt-3">{edu.highlights.join(" · ")}</p>}
                    {edu.activities && <p className="mt-2 leading-relaxed text-muted">{edu.activities.join(", ")}</p>}
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Skills">
          <dl className="space-y-7">
            {Object.entries(skills).map(([category, list]) => (
              <div key={category} className="grid gap-1 md:grid-cols-[11rem_1fr] md:gap-8">
                <dt className="font-bold">{category}</dt>
                <dd className="leading-relaxed text-muted sm:text-lg">{list.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section title="Contact">
          <div className="grid gap-12 md:grid-cols-2 md:gap-16">
            <div className="max-w-md space-y-4 leading-relaxed sm:text-lg">
              <p>Hiring for summer 2027, or building something interesting? Email is the best way to reach me.</p>
              <p className="text-muted">
                I&apos;m from Amman, Jordan, and live in Madison, Wisconsin. Outside of work I&apos;m watching Arsenal,
                playing padel or basketball, or DJing.
              </p>
            </div>
            <dl>
              {contacts.map((c) => (
                <div key={c.label} className="grid grid-cols-[5.5rem_1fr] items-center border-b border-line first:border-t">
                  <dt className="text-sm text-muted">{c.label}</dt>
                  <dd>
                    <a href={c.href} className="inline-flex min-h-13 items-center font-semibold hover:text-accent">
                      {c.text}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>
      </main>

      <footer className="mx-auto max-w-6xl px-5 pb-10 text-sm text-muted sm:px-8">© 2026 Raad AlShaikh Hasan</footer>
    </>
  );
}
