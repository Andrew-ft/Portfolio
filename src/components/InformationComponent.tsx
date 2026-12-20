import type { ReactNode } from "react";
import { Badge } from "./ui/badge";
import { FaGithub } from "react-icons/fa";
import { MdOpenInNew } from "react-icons/md";
import GW from "./../assets/GW.jpeg";
import NU from "./../assets/NU.jpeg";
import candidViewShot from "./../assets/candidview.jpg";
import SepsisChart from "./SepsisChart";

// Skills. Data and AI comes first and carries the accent colour.
const skills = [
  {
    group: "Data and AI",
    accent: true,
    items: ["Python", "pandas", "NumPy", "scikit-learn", "SciPy", "Matplotlib", "Jupyter", "SQL"],
  },
  {
    group: "Web",
    items: ["JavaScript", "TypeScript", "React", "Next.js", "React Native", "Node.js", "Express", "Flask", "REST APIs", "Tailwind", "Bootstrap", "PHP", "Java", "Kotlin"],
  },
  {
    group: "Databases",
    items: ["PostgreSQL", "MySQL", "SQL Server", "MongoDB", "SQLite", "Prisma", "SQLAlchemy"],
  },
  {
    group: "Tools",
    items: ["Git", "Figma", "Photoshop", "Illustrator"],
  },
];

type Link = { label: string; href: string; kind: "code" | "live" };

const webProjects: {
  title: string;
  role: string;
  description: string;
  technologies: string[];
  links: Link[];
}[] = [
  {
    title: "CoreFitness",
    role: "Full stack developer",
    description:
      "Fitness tracker for admins, trainers and members, with workouts, routines, progress tracking and real-time trainer and member chat.",
    technologies: ["React", "Node.js", "Express", "PostgreSQL", "Prisma"],
    links: [
      { label: "Code", href: "https://github.com/Andrew-ft/Fitness-Tracker", kind: "code" },
    ],
  },
  {
    title: "KeyBurm",
    role: "Backend developer",
    description:
      "Typing practice in English and Burmese. I built the backend that generates and sequences words for timed and word-count tests.",
    technologies: ["React", "Node.js", "Express", "MySQL"],
    links: [
      { label: "Live demo", href: "https://key-burm.vercel.app/", kind: "live" },
      { label: "Client code", href: "https://github.com/one-project-one-month/MyanType-React", kind: "code" },
      { label: "Server code", href: "https://github.com/one-project-one-month/MyanType-Nodejs", kind: "code" },
    ],
  },
  {
    title: "OrbiUIT",
    role: "Frontend developer",
    description:
      "Student platform for the University of Information Technology, with social features. I built the admin panels and social interfaces and connected them to the APIs.",
    technologies: ["React", "Java", "Spring Boot", "Supabase"],
    links: [{ label: "Code", href: "https://github.com/Orbi-UiT", kind: "code" }],
  },
  {
    title: "EduFlexio",
    role: "Frontend developer",
    description:
      "School management system. I designed the layouts and built the student dashboards and the reusable components behind them.",
    technologies: ["React", "Node.js", "Express", "PostgreSQL"],
    links: [{ label: "Code", href: "https://github.com/vcxknb", kind: "code" }],
  },
];

const activities = [
  { title: "Tech Lead, AWS Northumbria", detail: "Appointed December 2026" },
  { title: "DurHack 2026", detail: "Hackathon participant" },
  { title: "Claude Builder Club Hackathon, Northumbria", detail: "Presented CandidView" },
  { title: "President, Basketball Club", detail: "University of Information Technology" },
];

const education = [
  {
    school: "Northumbria University, Newcastle",
    degree: "BSc (Hons) Artificial Intelligence",
    period: "Sept 2025 to present",
    image: NU,
  },
  {
    school: "University of Greenwich",
    degree: "BSc (Hons) Computing",
    period: "Feb 2025 to Nov 2025",
    image: GW,
  },
];

const linkClass =
  "text-sm flex items-center gap-2 min-h-11 cursor-pointer opacity-60 hover:opacity-100 active:opacity-100 transition-opacity duration-150";

function ProjectLink({ link }: { link: Link }) {
  return (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {link.kind === "code" ? <FaGithub /> : <MdOpenInNew />} {link.label}
    </a>
  );
}

function Tags({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((tech) => (
        <Badge key={tech} className="bg-violet-950 h-7 text-violet-300">
          {tech}
        </Badge>
      ))}
    </div>
  );
}

function SectionTitle({ children }: { children: ReactNode }) {
  return <h2 className="text-xl font-bold text-left mb-5">{children}</h2>;
}

function GroupTitle({ children }: { children: ReactNode }) {
  return (
    <h3 className="text-sm font-medium opacity-60 text-left mb-4">{children}</h3>
  );
}

export default function InformationComponent() {
  return (
    <div className="flex flex-col items-start w-full space-y-12">
      {/* About */}
      <section>
        <SectionTitle>About</SectionTitle>
        <p className="text-left text-sm mb-3 leading-relaxed">
          I hold a BSc (Hons) in Computing from the University of Greenwich and
          I'm now studying BSc (Hons) Artificial Intelligence at Northumbria
          University in Newcastle.
        </p>
        <p className="text-left text-sm leading-relaxed">
          I build data and machine learning projects in Python, and web
          applications in React and Node.js. I like work where the result can be
          checked, such as testing a model on data it has never seen. I also
          design in Photoshop and Illustrator.
        </p>
      </section>

      {/* Projects */}
      <section className="w-full">
        <SectionTitle>Projects</SectionTitle>

        <GroupTitle>Data and AI</GroupTitle>

        {/* Featured case study */}
        <article className="rounded-xl border border-white/10 bg-white/[0.03] p-5 mb-6 text-left">
          <h3 className="text-lg font-semibold">
            Sepsis prediction: trained at one hospital, tested at another
          </h3>
          <p className="text-sm opacity-60 mt-1">
            University project, Data Mining and AI Methods
          </p>

          <dl className="mt-5 space-y-4 text-sm leading-relaxed">
            <div>
              <dt className="font-semibold">Question</dt>
              <dd className="opacity-70">
                From a patient's first 12 hours in intensive care, can a model
                predict sepsis, and does it still work at a different hospital?
              </dd>
            </div>
            <div>
              <dt className="font-semibold">Data</dt>
              <dd className="opacity-70">
                PhysioNet/CinC Challenge 2019. After cleaning, 19,550 patients
                from hospital A and 19,291 from hospital B. Sepsis in 6.1% of A
                and 3.9% of B.
              </dd>
            </div>
            <div>
              <dt className="font-semibold">Method</dt>
              <dd className="opacity-70">
                Logistic regression, gradient boosting, random forest and KNN.
                Split by patient so nobody is in both train and test, alarm
                thresholds set on hospital A only, and 10 repeated splits with
                corrected paired tests. Hospital B was used once, at the end.
              </dd>
            </div>
            <div>
              <dt className="font-semibold">Result</dt>
              <dd className="opacity-70">
                Every model scored lower on hospital B. Gradient boosting held up
                best (AUC 0.77 to 0.69) and logistic regression fell furthest
                (0.78 to 0.60). Patients at hospital B also have fewer lab
                readings recorded, about 15 each against 28 at A, which may be
                part of the reason.
              </dd>
            </div>
          </dl>

          <div className="mt-6">
            <SepsisChart />
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            <Badge className="bg-violet-950 h-7 text-violet-300">Python</Badge>
            <Badge className="bg-violet-950 h-7 text-violet-300">scikit-learn</Badge>
            <Badge className="bg-violet-950 h-7 text-violet-300">pandas</Badge>
          </div>
          <div className="mt-2 flex flex-wrap gap-x-5">
            <ProjectLink
              link={{
                label: "Code and notebook",
                href: "https://github.com/Andrew-ft/sepsis-hospital-a-to-b",
                kind: "code",
              }}
            />
          </div>
        </article>

        {/* CandidView */}
        <article className="rounded-xl border border-white/10 bg-white/[0.03] overflow-hidden mb-10 text-left">
          <img
            src={candidViewShot}
            alt="The CandidView home page: Sort and explain. Humans decide."
            className="w-full h-auto"
            loading="lazy"
          />
          <div className="p-5">
            <h3 className="text-lg font-semibold">CandidView</h3>
            <p className="text-sm opacity-60 mt-1">
              Team project, Northumbria Claude Builder Club Hackathon
            </p>
            <p className="text-sm opacity-70 mt-4 leading-relaxed">
              CV screening that sorts candidates, explains every ranking, and
              leaves the decision to a person. I built most of the application
              with Claude Code and was one of the presenters at the hackathon.
            </p>
            <div className="mt-4">
              <Tags items={["Next.js", "Prisma", "PostgreSQL", "Claude API"]} />
            </div>
            <div className="mt-2 flex flex-wrap gap-x-5">
              <ProjectLink
                link={{ label: "Code", href: "https://github.com/Andrew-ft/candid-view", kind: "code" }}
              />
              <ProjectLink
                link={{ label: "Live demo", href: "https://candid-view.vercel.app/", kind: "live" }}
              />
            </div>
          </div>
        </article>

        <GroupTitle>Web and apps</GroupTitle>
        <div className="space-y-8">
          {webProjects.map((project) => (
            <div key={project.title} className="flex flex-row items-stretch gap-5 text-left">
              <div className="w-0.5 bg-gray-500/30 rounded shrink-0"></div>
              <div className="flex flex-col items-start">
                <h3 className="text-lg font-semibold">{project.title}</h3>
                <p className="text-sm opacity-60">{project.role}</p>
                <p className="text-sm opacity-70 mt-3 leading-relaxed">
                  {project.description}
                </p>
                <div className="mt-3">
                  <Tags items={project.technologies} />
                </div>
                <div className="mt-1 flex flex-wrap gap-x-5">
                  {project.links.map((link) => (
                    <ProjectLink key={link.label} link={link} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section>
        <SectionTitle>Skills</SectionTitle>
        <div className="space-y-5">
          {skills.map((skill) => (
            <div key={skill.group} className="text-left">
              <h3 className="text-sm font-medium opacity-60">{skill.group}</h3>
              <div className="flex flex-wrap mt-2 gap-2">
                {skill.items.map((name) => (
                  <Badge
                    key={name}
                    className={
                      skill.accent
                        ? "h-7 bg-violet-950 text-violet-300"
                        : "h-7 bg-zinc-800 text-zinc-300"
                    }
                  >
                    {name}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Activities */}
      <section>
        <SectionTitle>Activities</SectionTitle>
        <ul className="space-y-4 text-left">
          {activities.map((item) => (
            <li key={item.title} className="flex flex-row gap-5">
              <div className="w-0.5 bg-gray-500/30 rounded shrink-0"></div>
              <div>
                <p className="text-md font-semibold">{item.title}</p>
                <p className="text-sm opacity-60">{item.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Education */}
      <section className="pb-10">
        <SectionTitle>Education</SectionTitle>
        <div className="space-y-5">
          {education.map((edu) => (
            <div key={edu.degree} className="flex flex-row items-center gap-5">
              <div className="w-0.5 bg-gray-500/30 rounded self-stretch"></div>
              <img src={edu.image} alt={edu.school} className="rounded-full w-20 h-20 object-cover" />
              <div className="flex flex-col items-start text-left">
                <h3 className="text-lg font-semibold">{edu.degree}</h3>
                <p className="text-md">{edu.school}</p>
                <p className="opacity-50 text-sm">{edu.period}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
