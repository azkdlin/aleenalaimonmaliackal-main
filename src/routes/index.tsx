import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import {
  ArrowUp, ArrowUpRight, BarChart3, BookOpen, Briefcase, ChevronDown, Download, Eye, FileText, Flag, GraduationCap, Languages, Laptop, Linkedin, Github,
  Mail, MapPin, MessageCircle, Mic, Palette, Phone, Users, Video, type LucideIcon,
} from "lucide-react";
import { CBT_ISSUES } from "@/lib/cbt";
import { CountUp } from "@/components/portfolio/CountUp";
import { Header } from "@/components/portfolio/Header";
import { NAV_ITEMS } from "@/components/portfolio/nav";
import { Bullets, BtnLink, Card, Empty, Field, Section, Tag } from "@/components/portfolio/ui";
import {
  ABOUT, BEYOND_CLASSROOM, CBT, CERTIFICATIONS, EDUCATION, GOALS, HIGHLIGHTS, HOBBIES,
  IDEAS_IN_ACTION, INTERNSHIPS, LEARNING_TEAM, LEARNING_TEAM_INFO, PROFILE, PROJECTS, REFLECTIONS, SKILLS, type HobbyIconKey, type IconKey,
} from "@/lib/content";
import photoAsset from "@/assets/profile-photo.jpeg";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aleena L Maliackal — PGDM e-Portfolio" },
      { name: "description", content: "e-Portfolio of Aleena L Maliackal, PGDM (Global) student at Muthoot Business School — education, internships, applied learning, skills and interests." },
      { property: "og:title", content: "Aleena L Maliackal — PGDM e-Portfolio" },
      { property: "og:description", content: "PGDM (Global) student blending technology and business — analytics, operations and strategy." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const ICONS: Record<IconKey, LucideIcon> = { users: Users, flag: Flag, chart: BarChart3, laptop: Laptop, languages: Languages };
const HOBBY_ICONS: Record<HobbyIconKey, LucideIcon> = { singing: Mic, reading: BookOpen, painting: Palette, videography: Video };

function Photo({ className }: { className: string }) {
  return <ImagePreview src={photoAsset} alt={PROFILE.name} loading="eager" className={`aspect-square rounded-full border border-border object-cover object-[50%_25%] ${className}`} />;
}

function ImagePreview({ src, alt, className, loading = "lazy" }: { src: string; alt: string; className: string; loading?: "lazy" | "eager" }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="block cursor-zoom-in text-left" aria-label={`View image: ${alt || "portfolio image"}`}>
        <img src={src} alt={alt} loading={loading} className={className} />
      </button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent aria-describedby={undefined} className="w-[calc(100%-2rem)] max-w-6xl rounded-lg p-3 pt-10">
          <DialogTitle className="sr-only">{alt || "Portfolio image"}</DialogTitle>
          <img src={src} alt={alt} className="max-h-[82vh] w-full object-contain" />
        </DialogContent>
      </Dialog>
    </>
  );
}

function Hero() {
  return (
    <section id="home" className="hero-section scroll-mt-24 mx-auto max-w-6xl px-6 pt-12 pb-12 md:pt-20 md:pb-16">
      <div className="hero-frame grid items-stretch gap-8 overflow-hidden rounded-[2rem] border border-border bg-card p-5 shadow-card md:grid-cols-[1.08fr_.92fr] md:p-8 lg:p-10">
        <div className="flex flex-col justify-center py-4 md:py-8">
          <h1 className="hero-title mt-4 font-display font-semibold leading-[.98] text-foreground">{PROFILE.name}</h1>
          <p className="mt-7 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg">{PROFILE.intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <BtnLink href="#about">Explore Portfolio <ArrowUpRight className="h-4 w-4" /></BtnLink>
            <BtnLink href="#contact" variant="outline"><Mail className="h-4 w-4" /> Contact Me</BtnLink>
          </div>
          <div className="mt-10 flex flex-wrap gap-3 text-xs uppercase tracking-widest text-muted-foreground">
            <span className="rounded-full border border-border px-3 py-2">Business</span><span className="rounded-full border border-border px-3 py-2">Technology</span><span className="rounded-full border border-border px-3 py-2">Analytics</span>
          </div>
        </div>
        <div className="hero-portrait-wrap relative min-h-[340px] overflow-hidden rounded-[1.5rem] md:min-h-[520px]">
          <Photo className="hero-portrait absolute inset-0 h-full w-full rounded-none border-0 object-cover object-[53%_22%]" />
        </div>
      </div>
      <dl className="hero-stats mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {HIGHLIGHTS.map((h) => <div key={h.label} className="stat-card rounded-2xl border border-border bg-card px-5 py-5"><dd className="font-display text-3xl font-semibold text-highlight"><CountUp value={h.value} /></dd><dt className="mt-1 text-xs uppercase tracking-[.16em] text-muted-foreground">{h.label}</dt></div>)}
      </dl>
      <a href="#internships" className="card-glow mt-5 inline-flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm">
        <Briefcase className="h-4 w-4 shrink-0 text-highlight" /><span><span className="text-muted-foreground">Current role: </span><span className="font-medium text-foreground">HR L&amp;D Intern</span><span className="text-muted-foreground"> · Muthoot Management Academy</span></span>
      </a>
    </section>
  );
}

function About() {
  return (
    <Section id="about" title="About Me" className="pt-8 pb-14 md:pt-10 md:pb-16">
      <div className="max-w-4xl space-y-5 text-base leading-relaxed text-muted-foreground">
        {ABOUT.paragraphs.map((p) => <p key={p}>{p}</p>)}
      </div>
      <div className="mt-8 grid max-w-5xl gap-4 md:grid-cols-2">
        <article className="rounded-xl border border-border bg-card px-6 py-5 shadow-sm">
          <h3 className="text-base font-bold text-foreground">Strengths</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
            <li>Adaptability and the ability to adjust to new environments and responsibilities.</li>
            <li>Integrity and a strong sense of responsibility.</li>
            <li>A growth mindset, curiosity and commitment to continuous learning.</li>
            <li>Empathy and thoughtful communication.</li>
          </ul>
        </article>
        <article className="rounded-xl border border-border bg-card px-6 py-5 shadow-sm">
          <h3 className="text-base font-bold text-foreground">Areas I Am Working On</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
            <li>Managing perfectionism and high expectations of myself.</li>
            <li>Reducing overthinking and avoiding unnecessary pressure.</li>
            <li>Building a healthier balance between ambition and well-being.</li>
          </ul>
        </article>
      </div>
      <aside className="mt-5 rounded-xl border border-[#6f263d]/25 bg-[#6f263d] px-6 py-5 text-white shadow-sm dark:border-[#c69a88]/40 dark:bg-[#2b2025] dark:text-[#f5e9e3]">
        <h3 className="text-base font-bold text-white dark:text-[#e4bcae]">The Way I Grow</h3>
        <p className="mt-2 text-sm leading-relaxed text-white/90 dark:text-[#eadbd5]">{ABOUT.growth}</p>
      </aside>
    </Section>
  );
}

function Education() {
  return (
    <Section id="education" title="Educational background">
      <ol aria-label="Education roadmap" className="relative ml-3 max-w-4xl border-l-2 border-highlight/30 pl-8">
        {EDUCATION.map((e) => (
          <li key={e.degree} className="relative min-w-0 pb-8 last:pb-0">
            <span aria-hidden="true" className="absolute -left-[2.5rem] top-2 h-4 w-4 rounded-full border-2 border-highlight bg-background" />
            <Card className="space-y-4">
              <div className="flex flex-wrap items-start justify-between gap-3"><h3 className="text-base font-bold text-foreground">{e.degree}</h3><p className="text-xs font-medium text-highlight md:text-right">{e.years}</p></div>
              {e.logo ? <ImagePreview src={e.logo} alt={`${e.school} logo`} className="h-14 w-14 rounded-md border border-border bg-card object-contain p-1" /> : <GraduationCap className="h-8 w-8 text-highlight" />}
              <div className="space-y-2">
                <p className="text-sm leading-relaxed text-muted-foreground">{e.school}{e.specialization && ` · ${e.specialization}`}</p>
                {e.desc && <p className="text-sm text-muted-foreground">{e.desc}</p>}
              </div>
              <p className={`text-sm font-medium ${e.status === "Ongoing" ? "text-success" : "text-highlight"}`}>{e.note || e.status}</p>
            </Card>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" title="Skills">
      <p className="mb-7 max-w-3xl text-sm leading-relaxed text-muted-foreground">A snapshot of the capabilities I bring to collaborative, analytical and business-focused work.</p>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map(({ group, icon, items }) => {
          const Icon = ICONS[icon];
          return <Card key={group} className="skill-card">
            <div className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-accent-foreground"><Icon className="h-4 w-4" /></span><h3 className="text-sm font-bold text-foreground">{group}</h3></div>
            <div className="mt-5 flex flex-wrap gap-2">{items.map((skill) => <Tag key={skill}>{skill}</Tag>)}</div>
          </Card>;
        })}
      </div>
    </Section>
  );
}

function Goals() {
  return (
    <Section id="goals" title="Where I'm heading">
      <div className="grid gap-5 md:grid-cols-2">
        {([["Short-term goals", GOALS.shortTerm], ["Long-term goals", GOALS.longTerm]] as const).map(([t, list]) => (
          <Card key={t}><h3 className="text-base font-bold text-foreground">{t}</h3><div className="mt-4 text-sm leading-relaxed text-muted-foreground"><Bullets items={[...list]} /></div></Card>
        ))}
      </div>
    </Section>
  );
}

function Internships() {
  return (
    <Section id="internships" title="Professional experience">
      <div className="space-y-5">
        {INTERNSHIPS.map((x) => (
          <div key={x.org + x.role}>
          <details className="group">
          <summary className="mb-2 flex cursor-pointer list-none items-center justify-between gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm font-semibold text-foreground"><span className="flex flex-col gap-1"><span>{x.role} · {x.org}</span><span className="text-xs font-normal text-muted-foreground">Click to view experience</span></span><ChevronDown className="h-4 w-4 shrink-0 text-highlight transition-transform group-open:rotate-180" /></summary>
          <Card>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                {x.logo ? <ImagePreview src={x.logo} alt={`${x.org} logo`} className="h-11 w-11 rounded-md border border-border object-contain" /> : <span className="flex h-11 w-11 items-center justify-center rounded-md bg-accent font-display text-sm font-semibold text-accent-foreground">{x.org.slice(0, 1)}</span>}
                <div>
                  <h3 className="text-lg font-bold text-foreground">{x.role}</h3>
                  <p className="text-sm text-highlight">{x.org}{x.department && <span className="text-muted-foreground"> · {x.department}</span>}</p>
                </div>
              </div>
              <p className={`text-xs uppercase tracking-wider ${x.dates.toLowerCase() === "ongoing" ? "text-success" : "text-muted-foreground"}`}>{x.dates}{x.place && ` · ${x.place}`}</p>
            </div>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div className="space-y-6">
                <Field label="Responsibilities"><Bullets items={x.responsibilities} /></Field>
                {x.analysis && x.analysis.length > 0 && <Field label="Analysis"><Bullets items={x.analysis} /></Field>}
                {x.ongoingProjects && x.ongoingProjects.length > 0 && <Field label="Ongoing project"><Bullets items={x.ongoingProjects} /></Field>}
              </div>
              <div className="space-y-5">
                <Field label="Key learnings">{x.learnings.length > 0 && <Bullets items={x.learnings} />}</Field>
                <Field label="Skills developed">{x.skills.length > 0 && <div className="flex flex-wrap gap-2">{x.skills.map((skill) => <Tag key={skill}>{skill}</Tag>)}</div>}</Field>
                {x.role === "Business Analyst Intern" ? (
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
                    {x.certificate && <a href={x.certificate} target="_blank" rel="noreferrer" className="link-underline inline-flex items-center gap-2 text-sm font-medium text-highlight"><Eye className="h-4 w-4" /> View certificate <ArrowUpRight className="h-3.5 w-3.5" /></a>}
                    <a href="#reflection-1" onClick={() => { document.getElementById("reflection-1")?.setAttribute("open", ""); }} className="link-underline inline-flex items-center gap-2 text-sm font-medium text-highlight"><BookOpen className="h-4 w-4" /> View reflection <ArrowUpRight className="h-3.5 w-3.5" /></a>
                  </div>
                ) : x.certificate && <a href={x.certificate} target="_blank" rel="noreferrer" className="link-underline inline-flex items-center gap-2 text-sm font-medium text-highlight"><Eye className="h-4 w-4" /> View certificate <ArrowUpRight className="h-3.5 w-3.5" /></a>}
              </div>
            </div>
            {x.projectDetails && x.projectDetails.length > 0 && (
              <div className="mt-7 border-t border-border pt-6">
                <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-highlight">Projects undertaken</h4>
                <div className="grid gap-4 md:grid-cols-2">
                  {x.projectDetails.map((project) => <div key={project.title} className="rounded-lg border border-border bg-background/70 p-4">
                    <h5 className="font-semibold text-foreground">{project.title}</h5>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                    <div className="mt-3 flex flex-wrap gap-2">{project.tags.map((tag) => <Tag key={tag}>{tag}</Tag>)}</div>
                  </div>)}
                </div>
              </div>
            )}
            {x.projects.length > 0 && <div className="mt-6"><Field label="Projects undertaken"><Bullets items={x.projects} /></Field></div>}
            {x.media.length > 0 && (
              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">{x.media.map((m) => <ImagePreview key={m.src} src={m.src} alt={m.caption} className="aspect-[4/3] rounded-md border border-border object-cover" />)}</div>
            )}
          </Card>
          </details>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Certifications() {
  const [open, setOpen] = useState<{ image: string; title: string } | null>(null);
  return (
    <Section id="certifications" title="Certifications & courses">
      <div className="space-y-10">
        {(["Course certifications", "Event certifications"] as const).map((category) => <div key={category}>
          <h3 className="mb-5 font-display text-xl text-foreground">{category}</h3>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CERTIFICATIONS.filter((c) => c.category === category).map((c) => (
          <Card key={c.title} className="flex flex-col p-0 overflow-hidden">
            {c.image && (
              <Button variant="ghost" onClick={() => { if (c.image) setOpen({ image: c.image, title: c.title }); }} aria-label={`View certificate: ${c.title}`} className="block h-auto w-full rounded-none p-0"><img src={c.image} alt={c.title} loading="lazy" className="aspect-[4/3] w-full object-contain" /></Button>
            )}
            <div className="flex flex-1 flex-col p-5">
              <span className={c.status === "Ongoing" ? "text-xs font-medium text-success" : "text-xs text-muted-foreground"}>{c.status}{c.date && ` · ${c.date}`}</span>
              <h3 className="mt-1.5 text-sm font-bold text-foreground">{c.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{c.issuer}</p>
              {c.desc && <p className="mt-3 text-sm text-muted-foreground">{c.desc}</p>}
            </div>
          </Card>
        ))}
          </div>
        </div>)}
      </div>
      <Dialog open={open !== null} onOpenChange={(isOpen) => { if (!isOpen) setOpen(null); }}>
        <DialogContent aria-describedby={undefined} className="w-[calc(100%-2rem)] max-w-5xl rounded-lg p-4 pt-10">
          <DialogTitle className="sr-only">{open?.title ?? "Certificate"}</DialogTitle>
          {open && <img src={open.image} alt={open.title} className="max-h-[80vh] w-full object-contain" />}
        </DialogContent>
      </Dialog>
    </Section>
  );
}

function EntryGrid({ items, empty }: { items: { title: string; meta?: string | undefined; desc: string; contribution?: string | undefined; image?: string | undefined }[]; empty: string }) {
  if (!items.length) return <Empty>{empty}</Empty>;
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {items.map((e) => (
        <Card key={e.title}>
          {e.image && <ImagePreview src={e.image} alt={e.title} className="mb-4 aspect-video w-full rounded-md object-cover" />}
          {e.meta && <p className="text-xs uppercase tracking-wider text-highlight">{e.meta}</p>}
          <h3 className="mt-1 text-base font-bold text-foreground">{e.title}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{e.desc}</p>
          {e.contribution && <p className="mt-3 text-sm"><span className="font-medium text-foreground">My contribution — </span><span className="text-muted-foreground">{e.contribution}</span></p>}
        </Card>
      ))}
    </div>
  );
}

function LearningTeam() {
  return (
    <Section id="learning-team" title="Learning team" intro="Group assignments, team presentations, collaborative projects and lessons in coordination and communication.">
      <Card className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
        <ImagePreview src={LEARNING_TEAM_INFO.logo} alt={`${LEARNING_TEAM_INFO.name} team logo`} className="h-28 w-28 shrink-0 rounded-full border-2 border-highlight object-cover shadow-[0_0_28px_-2px_var(--highlight)]" />
        <div>
          <h3 className="text-lg font-bold text-foreground">{LEARNING_TEAM_INFO.name}</h3>
          <p className="mt-0.5 text-xs font-medium uppercase tracking-wider text-highlight">{LEARNING_TEAM_INFO.tagline}</p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">{LEARNING_TEAM_INFO.desc}</p>
        </div>
      </Card>
      {LEARNING_TEAM.length > 0 && <div className="mt-5"><EntryGrid items={LEARNING_TEAM} empty="" /></div>}
    </Section>
  );
}

function ProjectAccordion({ project }: { project: (typeof PROJECTS)[number] }) {
  return (
    <details key={project.title} className="project-card group rounded-2xl border border-border bg-card shadow-card">
      <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-6 [&::-webkit-details-marker]:hidden">
        <div><p className="text-xs uppercase tracking-[.18em] text-highlight">{project.context}</p><h3 className="mt-2 text-lg font-bold text-foreground">{project.title}</h3><p className="mt-3 text-xs uppercase tracking-widest text-muted-foreground">Explore project details</p></div>
        <span className="project-toggle mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border text-highlight"><ArrowUpRight className="h-4 w-4" /></span>
      </summary>
      <div className="project-content space-y-5 border-t border-border px-6 pb-6 pt-5">
        {project.image && <ImagePreview src={project.image} alt={`${project.title} supporting visual`} className="max-h-44 w-auto max-w-full rounded-lg border border-border object-contain" />}
        <Field label="Objective">{project.objective}</Field>
        {project.details ? project.details.map((detail) => <section key={detail.heading} className="space-y-3">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-highlight">{detail.heading}</h4>
          {detail.paragraphs?.map((paragraph) => <p key={paragraph} className="text-sm leading-relaxed text-muted-foreground">{paragraph}</p>)}
          {detail.items && <ul className="space-y-3">{detail.items.map((item) => <li key={item.label || item.text} className="flex gap-3 text-sm leading-relaxed text-muted-foreground"><span className="mt-[.7rem] h-px w-3 shrink-0 bg-highlight"/><span>{item.label && <strong className="text-foreground">{item.label}: </strong>}{item.text}</span></li>)}</ul>}
          {detail.note && <p className="rounded-lg bg-accent/60 px-4 py-3 text-sm font-medium leading-relaxed text-foreground">{detail.note}</p>}
        </section>) : <><Field label="Approach">{project.approach}</Field><Field label="My contribution">{project.contribution}</Field></>}
        {project.dataHighlights && project.dataHighlights.length > 0 && <div className="rounded-xl bg-accent/40 p-4"><h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-highlight">The data</h4><div className="grid grid-cols-3 gap-3">{project.dataHighlights.map((metric) => <div key={metric.label}><p className="font-display text-2xl font-semibold text-highlight md:text-3xl">{metric.value}</p><p className="mt-1 text-xs text-muted-foreground">{metric.label}</p></div>)}</div></div>}
        {project.skillsDeveloped && project.skillsDeveloped.length > 0 && <div className="border-t border-border pt-5"><h4 className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Skills Developed</h4><div className="flex flex-wrap gap-2">{project.skillsDeveloped.map((skill) => <Tag key={skill.label}>{skill.label}</Tag>)}</div></div>}
        {project.outcomes && <Field label="Outcomes">{project.outcomes}</Field>}
        {project.takeaways && <Field label="Key takeaways">{project.takeaways}</Field>}
        {project.tools.length > 0 && <div className="flex flex-wrap gap-2">{project.tools.map((tool) => <Tag key={tool}>{tool}</Tag>)}</div>}
        {project.report && <a href={project.report} target="_blank" rel="noreferrer" className="link-underline inline-flex items-center gap-1 text-sm text-highlight"><FileText className="h-4 w-4" /> View report <ArrowUpRight className="h-3.5 w-3.5" /></a>}
        {project.link && <a href={project.link} target="_blank" rel="noreferrer" className="link-underline inline-flex items-center gap-1 text-sm text-highlight"><FileText className="h-4 w-4" /> {project.linkLabel || "View project"} <ArrowUpRight className="h-3.5 w-3.5" /></a>}
      </div>
    </details>
  );
}

function Projects() {
  return (
    <Section id="projects" title="Applied Learning" intro="Projects and experiences where I have applied learning in professional and classroom settings.">
      <div className="space-y-10">
        <section>
          <div className="mb-5"><h3 className="text-xl font-bold text-foreground">Industry in Action</h3><p className="mt-1 text-sm text-muted-foreground">Projects undertaken through professional and industry experience.</p></div>
          <div className="space-y-4">{PROJECTS.map((project) => <ProjectAccordion key={project.title} project={project} />)}</div>
        </section>
        <section>
          <div className="mb-5"><h3 className="text-xl font-bold text-foreground">Ideas in Action</h3><p className="mt-1 text-sm text-muted-foreground">Classroom projects that turn concepts into practical ideas and personal learning.</p></div>
          <div className="space-y-4">{IDEAS_IN_ACTION.map((project) => <ProjectAccordion key={project.title} project={project} />)}</div>
        </section>
      </div>
    </Section>
  );
}

function Cbt() {
  if (!CBT.show) return null;
  return (
    <Section id="cbt" title="CBT — Current Business Trends">
      <div className="space-y-4">
        {CBT_ISSUES.map((n) => (
          <details key={n.id} className="group rounded-xl border border-border bg-card transition-shadow hover:shadow-[0_0_0_1px_var(--highlight),0_8px_28px_-8px_var(--highlight)]">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 md:p-6 [&::-webkit-details-marker]:hidden">
              <div className="min-w-0">
                <span className="text-xs font-bold uppercase tracking-wider text-highlight">{n.label}</span>
                <h3 className="mt-1.5 text-base font-bold text-foreground md:text-lg">{n.title}</h3>
                <p className="mt-2 text-xs text-muted-foreground group-open:hidden">Click to read</p>
              </div>
              <ChevronDown className="mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
            </summary>
            <article className="border-t border-border px-5 pb-8 pt-6 md:px-10">
              <dl className="grid gap-x-8 gap-y-2 rounded-lg bg-accent/50 p-4 text-sm sm:grid-cols-2">
                {n.meta.map((m) => <div key={m.label}><dt className="inline font-bold text-foreground">{m.label}: </dt><dd className="inline text-muted-foreground">{m.value}</dd></div>)}
              </dl>
              <div className="mt-8 max-w-3xl space-y-8">
                {n.blocks.map((b) => (
                  <section key={b.heading}>
                    <h4 className="font-bold text-foreground">{b.heading}</h4>
                    {b.paras?.map((p) => <p key={p.slice(0, 30)} className="mt-3 text-sm leading-relaxed text-muted-foreground">{p}</p>)}
                    {b.items && <ul className="mt-3 space-y-2.5">{b.items.map((i) => (
                      <li key={i.text.slice(0, 30)} className="border-l-2 border-highlight/60 pl-3 text-sm leading-relaxed text-muted-foreground">
                        {i.label && <span className="font-bold text-foreground">{i.label}{i.label.includes("—") || /^\d\./.test(i.label) ? "" : ":"} </span>}{i.label && (i.label.includes("—") || /^\d\./.test(i.label)) ? <br /> : null}{i.text}
                      </li>))}</ul>}
                    {b.note && <p className="mt-3 text-sm italic leading-relaxed text-foreground">{b.note}</p>}
                  </section>
                ))}
                <section>
                  <h4 className="font-bold text-foreground">References</h4>
                  <ul className="mt-3 space-y-2">{n.references.map((r) => (
                    <li key={r.url} className="text-sm text-muted-foreground">{r.text} <a href={r.url} target="_blank" rel="noopener noreferrer" className="link-underline break-all text-highlight">{r.url}</a></li>
                  ))}</ul>
                </section>
              </div>
            </article>
          </details>
        ))}
      </div>
    </Section>
  );
}

function BeyondClassroom() {
  return (
    <Section id="beyond-classroom" title="Events" intro="Experiences that have helped me build confidence, communicate ideas and work with teams beyond the classroom.">
      <div className="space-y-7">
        {BEYOND_CLASSROOM.map((event) => (
          <Card key={event.title} className="space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-highlight">{event.category}</p>
                <h3 className="mt-1 text-lg font-bold text-foreground">{event.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{event.venue}</p>
              </div>
              <span className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">{event.date}</span>
            </div>
            <p className="max-w-4xl text-sm leading-relaxed text-muted-foreground">{event.description}</p>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
              {event.images.map((image) => (
                <figure key={image.src} className="overflow-hidden rounded-md border border-border bg-secondary/30">
                  <ImagePreview src={image.src} alt={image.caption} className={`aspect-[4/3] w-full object-cover ${event.title.startsWith("Speak for India") && image.src.includes("speak-india-speaking") ? "object-[50%_18%]" : "object-center"}`} />
                  <figcaption className="px-3 py-2 text-xs text-muted-foreground">{image.caption}</figcaption>
                </figure>
              ))}
            </div>
            <a href={event.title.startsWith("Speak for India") ? "#reflection-5" : "#reflection-3"}
              onClick={() => { const target = document.getElementById(event.title.startsWith("Speak for India") ? "reflection-5" : "reflection-3"); target?.setAttribute("open", ""); }}
              className="link-underline inline-flex items-center gap-2 text-sm font-medium text-highlight">
              <BookOpen className="h-4 w-4" /> View reflection <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </Card>
        ))}
      </div>
    </Section>
  );
}

function Reflections() {
  return (
    <Section id="reflections" title="Reflections">
      <div className="space-y-4">
        {REFLECTIONS.map((reflection) => (
          <details id={reflection.id} key={reflection.id} className="group rounded-lg border border-border bg-card transition-shadow hover:shadow-[0_0_0_1px_var(--highlight),0_8px_28px_-8px_var(--highlight)]">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 md:p-6 [&::-webkit-details-marker]:hidden">
              <h3 className="min-w-0 font-bold text-foreground">{reflection.title}</h3>
              <ChevronDown aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
            </summary>
            <article className="border-t border-border px-5 pb-8 pt-6 md:px-10">
              <div className="max-w-3xl space-y-5">
                {reflection.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)} className="leading-relaxed text-muted-foreground">
                    {paragraph.includes(" — ") ? <><strong className="text-foreground">{paragraph.split(" — ")[0]}</strong> — {paragraph.substring(paragraph.indexOf(" — ") + 3)}</> : paragraph}
                  </p>
                ))}
              </div>
              {reflection.images && <div className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-3">{reflection.images.map((image) => <figure key={image.src} className="overflow-hidden rounded-lg border border-border"><ImagePreview src={image.src} alt={image.caption} className="aspect-[4/3] w-full object-cover" /><figcaption className="px-3 py-2 text-xs text-muted-foreground">{image.caption}</figcaption></figure>)}</div>}
            </article>
          </details>
        ))}
      </div>
    </Section>
  );
}

function Hobbies() {
  return (
    <Section id="hobbies" title="Hobbies & interests">
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {HOBBIES.map((h) => {
          const Icon = HOBBY_ICONS[h.icon];
          return <Card key={h.title} className="flex flex-col items-start gap-5"><Icon aria-hidden="true" className="h-7 w-7 text-highlight" strokeWidth={1.5} /><h3 className="text-base font-bold text-foreground">{h.title}</h3></Card>;
        })}
      </div>
    </Section>
  );
}



function Contact() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = encodeURIComponent(`Portfolio enquiry from ${f.get("name")}`);
    const body = encodeURIComponent(`${f.get("message")}\n\n— ${f.get("name")} (${f.get("email")})`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };
  const field = "w-full rounded-md border border-input bg-card px-4 py-2.5 text-sm text-foreground outline-none transition-colors focus:border-highlight";
  const links = [
    PROFILE.email && { href: `mailto:${PROFILE.email}`, icon: Mail, label: PROFILE.email },
    PROFILE.phone && { href: PROFILE.phoneHref, icon: Phone, label: PROFILE.phone },
    PROFILE.whatsapp && { href: PROFILE.whatsapp, icon: MessageCircle, label: "WhatsApp" },
    PROFILE.linkedin && { href: PROFILE.linkedin, icon: Linkedin, label: "linkedin.com/in/aleenalaimon", ext: true },
    PROFILE.github && { href: PROFILE.github, icon: Github, label: "GitHub profile", ext: true },
    ...PROFILE.otherProfiles.map((p) => ({ href: p.url, icon: ArrowUpRight, label: p.label, ext: true })),
  ].filter(Boolean) as { href: string; icon: LucideIcon; label: string; ext?: boolean }[];
  return (
    <Section id="contact" title="Let's connect">
      <div className="grid gap-12 lg:grid-cols-2">
        <ul className="space-y-5 text-sm">
          {links.map((l) => (
            <li key={l.href}><a href={l.href} {...(l.ext ? { target: "_blank", rel: "noreferrer" } : {})} className="flex items-center gap-3 text-foreground hover:text-highlight"><l.icon className="h-4 w-4 text-highlight" /><span className="link-underline break-all">{l.label}</span></a></li>
          ))}
          {PROFILE.location && <li className="flex items-center gap-3 text-muted-foreground"><MapPin className="h-4 w-4 text-highlight" />{PROFILE.location}</li>}
          <li><BtnLink href={PROFILE.resume} variant="outline" download><Download className="h-4 w-4" /> Download Resume</BtnLink></li>
        </ul>
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block"><span className="sr-only">Name</span><input name="name" required placeholder="Name" className={field} /></label>
            <label className="block"><span className="sr-only">Email</span><input name="email" type="email" required placeholder="Email" className={field} /></label>
          </div>
          <label className="block"><span className="sr-only">Message</span><textarea name="message" required rows={5} placeholder="Message" className={field} /></label>
          <button type="submit" className="rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90">Send message</button>
          {sent && <p className="text-xs text-muted-foreground">Your email app should open with the message ready to send.</p>}
        </form>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/40">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex flex-col justify-between gap-8 md:flex-row">
          <div>
            <p className="font-display font-bold text-foreground">{PROFILE.name}</p>
            <p className="mt-1 text-sm text-muted-foreground">{PROFILE.tagline}</p>
            <div className="mt-4 flex gap-4 text-muted-foreground">
              <a href={`mailto:${PROFILE.email}`} aria-label="Email" className="hover:text-highlight"><Mail className="h-4 w-4" /></a>
              {PROFILE.linkedin && <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-highlight"><Linkedin className="h-4 w-4" /></a>}
              {PROFILE.github && <a href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-highlight"><Github className="h-4 w-4" /></a>}
            </div>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm sm:grid-cols-4">
            {NAV_ITEMS.map((n) => <a key={n.id} href={`#${n.id}`} className="text-muted-foreground hover:text-highlight">{n.label}</a>)}
          </nav>
        </div>
        <div className="mt-10 flex items-center justify-between border-t border-border pt-6 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} {PROFILE.name}</p>
          <a href="#home" className="inline-flex items-center gap-1 hover:text-highlight">Back to top <ArrowUp className="h-3.5 w-3.5" /></a>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Header />
      <main>
        <Hero /><About /><Education /><Skills /><Goals /><Internships /><Certifications />
        <Projects /><LearningTeam /><Cbt /><BeyondClassroom /><Reflections /><Hobbies /><Contact />
      </main>
      <Footer />
      <a href="#home" aria-label="Back to top" className="back-to-top"><ArrowUp className="h-5 w-5" /></a>
    </div>
  );
}
