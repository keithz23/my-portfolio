import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { profile } from "../../profile";

const experienceHighlights = [
  {
    summary: "Build HR tools for employee profiles, GPS attendance, and shift scheduling.",
    detail: "Build HR tools for employee profiles, GPS attendance, and shift scheduling with role-based access.",
  },
  {
    summary: "Develop CRM features and internal REST APIs.",
    detail: "Develop CRM features and internal REST APIs with React, Next.js, React Native, NestJS, TypeScript, PostgreSQL, and MySQL.",
  },
  {
    summary: "Manage iOS and Android releases for the App Store and Google Play.",
    detail: "Manage App Store and Google Play releases with EAS, including build configuration, code signing, and deployment.",
  },
];

const additionalHighlights = [
  "Design authentication and authorization with JWT, OAuth, and API versioning.",
  "Improve performance with Redis caching, query tuning, pagination, and database indexing.",
];

const skills = [
  { area: "Web & mobile", tools: "React, Next.js, TypeScript, React Native" },
  { area: "Backend", tools: "NestJS, Node.js, REST, WebSockets" },
  { area: "Data", tools: "PostgreSQL, MySQL, MongoDB, Redis" },
  { area: "Cloud & delivery", tools: "AWS, Docker, GitHub Actions" },
];

export function ExperienceSection({ summary = false }: { summary?: boolean }) {
  const highlights = summary
    ? experienceHighlights.map((item) => item.summary)
    : [...experienceHighlights.map((item) => item.detail), ...additionalHighlights];

  return (
    <section id="experience" className="experience-section" aria-labelledby="experience-title">
      <header className="section-heading">
        <h2 id="experience-title">Experience</h2>
        {summary && (
          <Link className="text-link entry-link" href="/about#experience">
            Full experience <ArrowRight size={16} aria-hidden="true" />
          </Link>
        )}
      </header>
      <article className="experience-entry">
        <header className="entry-header">
          <div className="experience-company">
            <span className="company-initials" aria-hidden="true">SD</span>
            <div>
              <h3>Sea Dragon Technology</h3>
              <p className="entry-subtitle">{profile.role}</p>
            </div>
          </div>
          <p className="entry-date"><time dateTime="2024-04">Apr 2024</time> – Present</p>
        </header>
        <ul className="bullet-list">
          {highlights.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </article>
    </section>
  );
}

export function SkillsSection() {
  return (
    <section id="skills" className="resume-section" aria-labelledby="skills-title">
      <h2 id="skills-title">Skills</h2>
      <dl className="skill-list">
        {skills.map(({ area, tools }) => (
          <div key={area}>
            <dt>{area}</dt>
            <dd>{tools}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function EducationSection() {
  return (
    <section id="education" className="resume-section" aria-labelledby="education-title">
      <h2 id="education-title">Education</h2>
      <div>
        <h3>Ho Chi Minh City University of Technology and Education</h3>
        <p className="entry-subtitle">Bachelor of Information Technology · Software Engineering</p>
      </div>
    </section>
  );
}
