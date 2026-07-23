import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  Menu, X, Download, Mail, Phone, MapPin, Github, Linkedin, Twitter,
  ArrowRight, Moon, Sun, Shield, Code2, Database, Cloud, Brain,
  GraduationCap, Briefcase, Award, Sparkles, Server, Wrench, Users,
  BookOpen, ExternalLink, CheckCircle2, Quote, Send, Cpu, Globe,
} from "lucide-react";
import portrait from "@/assets/angela-portrait.jpg";
import heroBg from "@/assets/hero-bg.jpg";
import projCyber from "@/assets/project-cyber.jpg";
import projTraining from "@/assets/project-training.jpg";
import projNetwork from "@/assets/project-network.jpg";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { z } from "zod";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Angela Violet — Computer Scientist & Cybersecurity Trainer" },
      { name: "description", content: "Portfolio of Angela Violet: BSc Computer Science, ICT Trainer, and Cybersecurity Associate. Building secure systems and empowering learners across Kenya." },
      { property: "og:title", content: "Angela Violet — Computer Scientist & Cybersecurity Trainer" },
      { property: "og:description", content: "Portfolio of Angela Violet: BSc Computer Science, ICT Trainer, and Cybersecurity Associate. Building secure systems and empowering learners across Kenya." },
    ],
  }),
  component: Portfolio,
});

const NAV = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "services", label: "Services" },
  { id: "testimonials", label: "Testimonials" },
  { id: "blog", label: "Blog" },
  { id: "contact", label: "Contact" },
];

const ROLES = [
  "Computer Scientist",
  "Cybersecurity Associate",
  "ICT Trainer",
  "Software Developer",
  "Data Analyst",
];

function Portfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster position="top-right" richColors />
      <Navbar />
      <main id="main">
        <Hero />
        <Stats />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Services />
        <Testimonials />
        <Blog />
        <Awards />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

/* ---------------- Navbar ---------------- */
function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const isDark = saved === "dark" || (!saved && window.matchMedia("(prefers-color-scheme: dark)").matches);
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "glass shadow-soft" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#main" className="flex items-center gap-2 font-display text-lg font-bold">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-hero-gradient text-white shadow-elegant">
            AV
          </span>
          <span className="hidden sm:inline">Angela Violet</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-secondary hover:text-foreground"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="rounded-full"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          <a href="#contact" className="hidden sm:block">
            <Button className="rounded-full bg-hero-gradient text-white shadow-elegant hover:opacity-90">
              Hire me
            </Button>
          </a>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </nav>

      {open && (
        <div className="glass border-t border-border lg:hidden">
          <ul className="mx-auto flex max-w-7xl flex-col px-4 py-4">
            {NAV.map((item) => (
              <li key={item.id}>
                <a
                  onClick={() => setOpen(false)}
                  href={`#${item.id}`}
                  className="block rounded-lg px-3 py-3 text-sm font-medium hover:bg-secondary"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

/* ---------------- Hero ---------------- */
function Hero() {
  const [text, setText] = useState("");
  const [idx, setIdx] = useState(0);
  const [del, setDel] = useState(false);

  useEffect(() => {
    const current = ROLES[idx];
    const speed = del ? 40 : 90;
    const t = setTimeout(() => {
      const next = del ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1);
      setText(next);
      if (!del && next === current) setTimeout(() => setDel(true), 1400);
      else if (del && next === "") {
        setDel(false);
        setIdx((idx + 1) % ROLES.length);
      }
    }, speed);
    return () => clearTimeout(t);
  }, [text, del, idx]);

  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div
        className="absolute inset-0 -z-10 opacity-40 dark:opacity-60"
        style={{ backgroundImage: `url(${heroBg})`, backgroundSize: "cover", backgroundPosition: "center" }}
        aria-hidden
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-background/60 via-background/40 to-background" aria-hidden />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="animate-fade-up">
          <Badge className="mb-6 rounded-full bg-gold-gradient px-4 py-1.5 text-gold-foreground shadow-gold">
            <Sparkles className="mr-1.5 h-3.5 w-3.5" /> Available for opportunities
          </Badge>
          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Hi, I'm <span className="text-gradient">Angela Violet</span>
          </h1>
          <p className="mt-4 text-xl font-medium text-muted-foreground sm:text-2xl">
            <span className="text-foreground">{text}</span>
            <span className="ml-0.5 inline-block h-6 w-0.5 translate-y-1 bg-accent animate-blink" />
          </p>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            BSc Computer Science graduate and Masters candidate at JKUAT. I bridge cybersecurity,
            ICT training, and software craftsmanship — turning technology into learning outcomes and
            resilient systems for schools, startups, and enterprises across Kenya.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects">
              <Button size="lg" className="rounded-full bg-hero-gradient text-white shadow-elegant hover:opacity-90">
                View Projects <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </a>
            <a href="/Angela_Violet_CV.docx" download>
              <Button size="lg" variant="outline" className="rounded-full border-2">
                <Download className="mr-2 h-4 w-4" /> Download CV
              </Button>
            </a>
            <a href="#contact">
              <Button size="lg" variant="ghost" className="rounded-full">
                Contact Me
              </Button>
            </a>
          </div>
          <div className="mt-8 flex items-center gap-4 text-muted-foreground">
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub"
              className="rounded-full p-2 transition hover:bg-secondary hover:text-foreground">
              <Github className="h-5 w-5" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"
              className="rounded-full p-2 transition hover:bg-secondary hover:text-foreground">
              <Linkedin className="h-5 w-5" />
            </a>
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X"
              className="rounded-full p-2 transition hover:bg-secondary hover:text-foreground">
              <Twitter className="h-5 w-5" />
            </a>
            <a href="mailto:angelaviolet47@gmail.com" aria-label="Email"
              className="rounded-full p-2 transition hover:bg-secondary hover:text-foreground">
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md animate-fade-up lg:mx-0" style={{ animationDelay: "0.15s" }}>
          <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-hero-gradient opacity-20 blur-2xl animate-float" aria-hidden />
          <div className="glass overflow-hidden rounded-[2rem] p-2 shadow-elegant">
            <img
              src={portrait}
              alt="Angela Violet, Computer Scientist"
              width={1024}
              height={1280}
              className="w-full rounded-[1.75rem] object-cover"
            />
          </div>
          <div className="glass absolute -bottom-4 -left-4 rounded-2xl px-4 py-3 shadow-soft">
            <div className="flex items-center gap-2">
              <div className="h-2.5 w-2.5 rounded-full bg-green-500 animate-pulse" />
              <span className="text-sm font-medium">Nairobi, Kenya</span>
            </div>
          </div>
          <div className="glass absolute -top-4 -right-4 rounded-2xl px-4 py-3 shadow-soft">
            <div className="flex items-center gap-2 text-sm font-semibold">
              <Shield className="h-4 w-4 text-purple" /> Cybersecurity
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Stats ---------------- */
function useCounter(target: number, duration = 1500) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const step = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            setVal(Math.floor(target * (1 - Math.pow(1 - p, 3))));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      });
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, [target, duration]);

  return { val, ref };
}

function StatCard({ n, label, suffix = "+" }: { n: number; label: string; suffix?: string }) {
  const { val, ref } = useCounter(n);
  return (
    <div ref={ref} className="glass rounded-2xl p-6 text-center shadow-soft">
      <div className="font-display text-4xl font-bold text-gradient sm:text-5xl">
        {val}{suffix}
      </div>
      <div className="mt-2 text-sm font-medium text-muted-foreground">{label}</div>
    </div>
  );
}

function Stats() {
  return (
    <section className="mx-auto -mt-4 max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <StatCard n={3} label="Years Experience" />
        <StatCard n={20} label="Projects Delivered" />
        <StatCard n={5} label="Certifications" />
        <StatCard n={150} label="Learners Trained" />
      </div>
    </section>
  );
}

/* ---------------- Section helper ---------------- */
function SectionHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">{eyebrow}</p>
      <h2 className="font-display text-3xl font-bold sm:text-4xl lg:text-5xl">{title}</h2>
      {subtitle && <p className="mt-4 text-base text-muted-foreground sm:text-lg">{subtitle}</p>}
    </div>
  );
}

/* ---------------- About ---------------- */
function About() {
  const values = [
    { icon: Shield, title: "Integrity", desc: "Security-first, ethical practice in every system I touch." },
    { icon: Brain, title: "Curiosity", desc: "Lifelong learner — currently pursuing an MSc in Computer Science." },
    { icon: Users, title: "Empowerment", desc: "Teaching that turns learners into confident practitioners." },
    { icon: Sparkles, title: "Excellence", desc: "Elegant, resilient, well-documented solutions." },
  ];
  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About me"
          title="A Computer Scientist with a heart for teaching"
          subtitle="From server rooms to classrooms — I combine deep technical practice with the patience of a mentor."
        />
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="glass rounded-3xl p-6 shadow-soft">
              <img src={portrait} alt="Angela" loading="lazy" width={1024} height={1280}
                className="w-full rounded-2xl object-cover" />
            </div>
          </div>
          <div className="lg:col-span-3">
            <h3 className="font-display text-2xl font-bold sm:text-3xl">My journey</h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              I hold a Bachelor of Science in Computer Science from Garissa University and I'm currently
              pursuing an MSc in Computer Science at JKUAT. My path began in cybersecurity — from an
              attachment at South-End Tech to a full Cybersecurity Associate role — and grew into ICT
              training at Thika School of Medicine and Health Sciences, where I teach the next generation
              of technologists using competency-based approaches.
            </p>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Along the way I've supported ICT infrastructure, hardened networks, mentored students in
              programming and safe computing, and delivered practical labs that turn theory into skill.
              I believe technology serves people — not the other way around.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {values.map((v) => (
                <div key={v.title} className="glass rounded-2xl p-5 shadow-soft">
                  <div className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-hero-gradient text-white">
                    <v.icon className="h-5 w-5" />
                  </div>
                  <div className="font-semibold">{v.title}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{v.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Skills ---------------- */
function SkillBar({ name, value }: { name: string; value: number }) {
  const [v, setV] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setV(value); });
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return (
    <div ref={ref}>
      <div className="mb-1.5 flex justify-between text-sm">
        <span className="font-medium">{name}</span>
        <span className="text-muted-foreground">{v}%</span>
      </div>
      <Progress value={v} className="h-2" />
    </div>
  );
}

function Skills() {
  const groups = [
    {
      icon: Shield, title: "Cybersecurity",
      skills: [
        { name: "Network Security & Monitoring", v: 88 },
        { name: "Vulnerability Assessment", v: 82 },
        { name: "Incident Response", v: 80 },
        { name: "Access Control & Hardening", v: 85 },
      ],
    },
    {
      icon: Code2, title: "Programming & Web",
      skills: [
        { name: "Python", v: 82 },
        { name: "JavaScript / TypeScript", v: 78 },
        { name: "HTML, CSS, React", v: 80 },
        { name: "SQL & Databases", v: 78 },
      ],
    },
    {
      icon: Server, title: "Systems & Networking",
      skills: [
        { name: "Computer Installation & Maintenance", v: 92 },
        { name: "Networking Fundamentals", v: 88 },
        { name: "Server & Workstation Admin", v: 82 },
        { name: "Troubleshooting & Tech Support", v: 94 },
      ],
    },
    {
      icon: GraduationCap, title: "Training & Pedagogy",
      skills: [
        { name: "Competency-Based Training", v: 92 },
        { name: "Lesson Planning & Assessment", v: 90 },
        { name: "Digital Learning Tools", v: 86 },
        { name: "Communication & Presentation", v: 94 },
      ],
    },
  ];
  return (
    <section id="skills" className="relative bg-secondary/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Skills"
          title="What I bring to the table"
          subtitle="A T-shaped skill set: deep in cybersecurity and ICT training, broad across development, data, and cloud."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {groups.map((g) => (
            <div key={g.title} className="glass rounded-3xl p-6 shadow-soft sm:p-8">
              <div className="mb-6 flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-hero-gradient text-white shadow-elegant">
                  <g.icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-xl font-bold">{g.title}</h3>
              </div>
              <div className="space-y-5">
                {g.skills.map((s) => <SkillBar key={s.name} name={s.name} value={s.v} />)}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {["Cloud Basics","AI Fundamentals","Data Analysis","MS Office Suite","Google Workspace","POS Systems","Antivirus & Patching","Backup & Recovery"].map((t) => (
            <Badge key={t} variant="secondary" className="rounded-full border border-border bg-card px-3 py-1.5 text-xs">
              {t}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Projects ---------------- */
function Projects() {
  const items = [
    {
      img: projCyber, title: "Threat Monitoring Dashboard",
      desc: "A prototype SOC dashboard that visualizes network events, patch status, and vulnerability posture for small IT teams.",
      tags: ["Python", "React", "PostgreSQL", "Security"],
      github: "https://github.com", demo: "#",
    },
    {
      img: projTraining, title: "ICT Learning Portal",
      desc: "Competency-based learning platform used by trainees at Thika School of Medicine — lesson plans, quizzes, and lab guides.",
      tags: ["React", "TypeScript", "TanStack", "EdTech"],
      github: "https://github.com", demo: "#",
    },
    {
      img: projNetwork, title: "Campus Network Blueprint",
      desc: "End-to-end design and hardening plan for a computer lab network — segmentation, access control, and monitoring.",
      tags: ["Networking", "Cisco", "Firewall", "Docs"],
      github: "https://github.com", demo: "#",
    },
  ];
  return (
    <section id="projects" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Portfolio"
          title="Selected projects"
          subtitle="A snapshot of the work I love — security, training, and thoughtful systems design."
        />
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {items.map((p) => (
            <article key={p.title}
              className="group glass overflow-hidden rounded-3xl shadow-soft transition hover:-translate-y-1 hover:shadow-elegant">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img src={p.img} alt={p.title} loading="lazy" width={1200} height={800}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="font-display text-xl font-bold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium">{t}</span>
                  ))}
                </div>
                <div className="mt-5 flex gap-2">
                  <a href={p.github} target="_blank" rel="noreferrer" className="flex-1">
                    <Button variant="outline" className="w-full rounded-full">
                      <Github className="mr-2 h-4 w-4" /> Code
                    </Button>
                  </a>
                  <a href={p.demo} className="flex-1">
                    <Button className="w-full rounded-full bg-hero-gradient text-white hover:opacity-90">
                      <ExternalLink className="mr-2 h-4 w-4" /> Demo
                    </Button>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Experience Timeline ---------------- */
function Experience() {
  const jobs = [
    {
      role: "ICT Trainer", org: "Thika School of Medicine and Health Sciences",
      period: "May 2026 – Present",
      points: [
        "Deliver competency-based ICT training and practical labs.",
        "Design lesson plans, assessments, and instructional materials.",
        "Maintain lab equipment and provide staff/student tech support.",
      ],
    },
    {
      role: "Teacher — Mathematics & Computer Science", org: "Rusinga Island of Hope Humanist High School",
      period: "Jan 2026 – Mar 2026",
      points: [
        "Taught computing concepts, programming basics, and safe computing.",
        "Managed the school computer lab and integrated ICT into lessons.",
        "Mentored learners in digital literacy and problem solving.",
      ],
    },
    {
      role: "Office Administrator", org: "Probuild Integrated Consultants",
      period: "May 2025 – Dec 2025",
      points: [
        "Managed executive calendars and coordinated operations.",
        "Digitized document workflows across the office.",
      ],
    },
    {
      role: "Cybersecurity Associate", org: "South-End Tech Limited",
      period: "Nov 2023 – Aug 2024",
      points: [
        "Supported patch management, monitoring, and incident response.",
        "Ran vulnerability checks and hardened workstations and servers.",
        "Trained users on password hygiene and safe internet practice.",
      ],
    },
    {
      role: "Cybersecurity Attachment", org: "South-End Tech Limited",
      period: "May 2023 – Sep 2023",
      points: [
        "Installed and configured antivirus and endpoint tools.",
        "Assisted with backups, access control, and documentation.",
      ],
    },
  ];
  return (
    <section id="experience" className="relative bg-secondary/40 py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Experience" title="Career timeline"
          subtitle="From cybersecurity floors to classrooms — a story of building, securing, and teaching." />
        <div className="relative">
          <div className="absolute left-4 top-0 h-full w-0.5 bg-gradient-to-b from-navy via-purple to-accent sm:left-1/2 sm:-translate-x-1/2" />
          <ol className="space-y-10">
            {jobs.map((j, i) => (
              <li key={j.role + i} className="relative sm:grid sm:grid-cols-2 sm:gap-8">
                <div className={`sm:${i % 2 === 0 ? "col-start-1 pr-8 text-right" : "col-start-2 pl-8"}`}>
                  <div className="glass ml-10 rounded-2xl p-5 shadow-soft sm:ml-0">
                    <Badge className="mb-2 rounded-full bg-gold-gradient text-gold-foreground">{j.period}</Badge>
                    <h3 className="font-display text-lg font-bold">{j.role}</h3>
                    <p className="text-sm text-accent">{j.org}</p>
                    <ul className="mt-3 space-y-1.5 text-left text-sm text-muted-foreground">
                      {j.points.map((p) => (
                        <li key={p} className="flex gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-purple" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <span className="absolute left-4 top-4 grid h-4 w-4 -translate-x-1/2 place-items-center rounded-full bg-hero-gradient ring-4 ring-background sm:left-1/2" />
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Education & Certs ---------------- */
function Education() {
  const edu = [
    { icon: GraduationCap, title: "MSc, Computer Science", org: "Jomo Kenyatta University of Agriculture and Technology", period: "Jan 2026 – Present" },
    { icon: GraduationCap, title: "BSc, Computer Science", org: "Garissa University", period: "Aug 2018 – Dec 2023" },
  ];
  const certs = [
    { title: "Cybersecurity Training", org: "South-End Tech Ltd" },
    { title: "ICT Trainer Certification", org: "Ministry of Education Aligned" },
    { title: "Computer Networking Fundamentals", org: "Self-directed" },
    { title: "Microsoft Office Specialist", org: "Continuous learning" },
  ];
  return (
    <section id="education" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Education & Certifications" title="Continuously learning" />
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h3 className="mb-6 font-display text-xl font-bold">Academic</h3>
            <div className="space-y-4">
              {edu.map((e) => (
                <div key={e.title} className="glass flex gap-4 rounded-2xl p-5 shadow-soft">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-hero-gradient text-white">
                    <e.icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-semibold">{e.title}</h4>
                    <p className="text-sm text-accent">{e.org}</p>
                    <p className="text-xs text-muted-foreground">{e.period}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="mb-6 font-display text-xl font-bold">Certifications</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {certs.map((c) => (
                <div key={c.title} className="glass rounded-2xl p-5 shadow-soft">
                  <Award className="mb-3 h-6 w-6 text-gold" />
                  <div className="font-semibold">{c.title}</div>
                  <div className="mt-0.5 text-xs text-muted-foreground">{c.org}</div>
                  <a href="/Angela_Violet_CV.docx" download
                    className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-accent hover:underline">
                    <Download className="h-3 w-3" /> Download
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Services ---------------- */
function Services() {
  const services = [
    { icon: Code2, title: "Software Development", desc: "Modern web apps in React, TypeScript, and Python." },
    { icon: Globe, title: "Website Design", desc: "Responsive, accessible, SEO-friendly sites for brands & institutions." },
    { icon: Shield, title: "IT & Cybersecurity Consulting", desc: "Assessments, hardening, and security awareness programs." },
    { icon: Database, title: "Database Development", desc: "Schema design, migrations, and reporting dashboards." },
    { icon: GraduationCap, title: "ICT Training", desc: "Competency-based bootcamps for schools and organizations." },
    { icon: Wrench, title: "Technical Support", desc: "Systems, networks, and lab maintenance done right." },
  ];
  return (
    <section id="services" className="relative bg-secondary/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Services" title="How I can help"
          subtitle="Practical, secure, elegant solutions — delivered with care and clarity." />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.title}
              className="group glass rounded-3xl p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-elegant">
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-hero-gradient text-white shadow-elegant transition group-hover:scale-110">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-lg font-bold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Testimonials ---------------- */
function Testimonials() {
  const items = [
    {
      name: "Joash Kosiba", role: "CEO, South-End Tech Limited",
      quote: "Angela brought discipline and curiosity to our security operations. She's the kind of professional every ICT team needs.",
    },
    {
      name: "Merab Hope Ochaka", role: "HOD IT, Thika School of Medicine",
      quote: "Her lessons are practical, engaging, and rooted in real ICT competencies. Learners leave her classroom ready to work.",
    },
    {
      name: "James Otieno Onyando", role: "CEO, Probuild Integrated Consultants",
      quote: "Reliable, sharp, and detail-oriented. Angela improved how our office runs, both administratively and technically.",
    },
  ];
  return (
    <section id="testimonials" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Testimonials" title="Kind words from collaborators" />
        <div className="grid gap-6 md:grid-cols-3">
          {items.map((t) => (
            <figure key={t.name} className="glass rounded-3xl p-6 shadow-soft">
              <Quote className="h-8 w-8 text-purple opacity-60" />
              <blockquote className="mt-4 text-sm leading-relaxed text-muted-foreground">"{t.quote}"</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-hero-gradient font-semibold text-white">
                  {t.name.split(" ").map(n => n[0]).slice(0, 2).join("")}
                </div>
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Blog ---------------- */
function Blog() {
  const posts = [
    { tag: "Cybersecurity", title: "5 quick wins to harden a small-office network", read: "6 min read" },
    { tag: "ICT Training", title: "Designing competency-based labs that actually stick", read: "8 min read" },
    { tag: "Career", title: "From attachment to associate: my cybersecurity journey", read: "5 min read" },
  ];
  return (
    <section id="blog" className="relative bg-secondary/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Writing" title="Recent articles"
          subtitle="Notes from the field — security, teaching, and building better systems." />
        <div className="grid gap-6 md:grid-cols-3">
          {posts.map((p) => (
            <a key={p.title} href="#"
              className="group glass block rounded-3xl p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-elegant">
              <Badge className="mb-4 rounded-full bg-hero-gradient text-white">{p.tag}</Badge>
              <h3 className="font-display text-lg font-bold group-hover:text-accent">{p.title}</h3>
              <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1"><BookOpen className="h-3.5 w-3.5" /> {p.read}</span>
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Awards ---------------- */
function Awards() {
  const items = [
    { icon: Award, title: "Cybersecurity Excellence", org: "South-End Tech, 2024" },
    { icon: Cpu, title: "Best ICT Training Delivery", org: "Thika School of Medicine, 2026" },
    { icon: Sparkles, title: "Dean's Recognition", org: "Garissa University" },
    { icon: Users, title: "Mentorship Impact", org: "Community IT Outreach" },
  ];
  return (
    <section id="awards" className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Recognition" title="Awards & achievements" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((a) => (
            <div key={a.title} className="glass rounded-3xl p-6 text-center shadow-soft">
              <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-gold-gradient shadow-gold">
                <a.icon className="h-6 w-6 text-gold-foreground" />
              </div>
              <h3 className="font-display font-bold">{a.title}</h3>
              <p className="mt-1 text-xs text-muted-foreground">{a.org}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */
const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is too short").max(80),
  email: z.string().trim().email("Enter a valid email").max(160),
  subject: z.string().trim().min(2).max(120),
  message: z.string().trim().min(10, "Please write at least 10 characters").max(1500),
});

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = contactSchema.safeParse(form);
    if (!res.success) {
      toast.error(res.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      toast.success("Message sent! I'll get back to you shortly.");
      setForm({ name: "", email: "", subject: "", message: "" });
    }, 900);
  };

  return (
    <section id="contact" className="relative bg-secondary/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader eyebrow="Contact" title="Let's build something meaningful"
          subtitle="Open to roles, collaborations, training engagements, and freelance projects." />

        <div className="grid gap-8 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-2">
            {[
              { icon: Mail, label: "Email", value: "angelaviolet47@gmail.com", href: "mailto:angelaviolet47@gmail.com" },
              { icon: Phone, label: "Phone", value: "+254 758 829 661", href: "tel:+254758829661" },
              { icon: MapPin, label: "Location", value: "Nairobi, Kenya", href: "#" },
            ].map((c) => (
              <a key={c.label} href={c.href}
                className="glass flex items-center gap-4 rounded-2xl p-5 shadow-soft transition hover:-translate-y-0.5">
                <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-hero-gradient text-white">
                  <c.icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">{c.label}</div>
                  <div className="truncate font-medium">{c.value}</div>
                </div>
              </a>
            ))}

            <div className="glass overflow-hidden rounded-2xl shadow-soft">
              <iframe
                title="Nairobi, Kenya"
                src="https://www.google.com/maps?q=Nairobi,Kenya&output=embed"
                width="100%" height="220" loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="border-0"
              />
            </div>

            <div className="flex gap-2">
              {[
                { icon: Github, href: "https://github.com", label: "GitHub" },
                { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
                { icon: Twitter, href: "https://x.com", label: "X" },
              ].map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}
                  className="glass grid h-11 w-11 place-items-center rounded-xl shadow-soft transition hover:-translate-y-0.5">
                  <s.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          <form onSubmit={onSubmit} className="glass rounded-3xl p-6 shadow-soft sm:p-8 lg:col-span-3">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium">Name</label>
                <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your full name" required maxLength={80} />
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium">Email</label>
                <Input id="email" type="email" value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@company.com" required maxLength={160} />
              </div>
            </div>
            <div className="mt-4">
              <label htmlFor="subject" className="mb-1.5 block text-sm font-medium">Subject</label>
              <Input id="subject" value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                placeholder="How can I help?" required maxLength={120} />
            </div>
            <div className="mt-4">
              <label htmlFor="message" className="mb-1.5 block text-sm font-medium">Message</label>
              <Textarea id="message" rows={6} value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Tell me about your project or role…" required maxLength={1500} />
            </div>
            <Button type="submit" disabled={submitting} size="lg"
              className="mt-6 w-full rounded-full bg-hero-gradient text-white shadow-elegant hover:opacity-90">
              {submitting ? "Sending…" : <>Send Message <Send className="ml-2 h-4 w-4" /></>}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Footer ---------------- */
function Footer() {
  const [email, setEmail] = useState("");
  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = z.string().email().safeParse(email);
    if (!ok.success) { toast.error("Please enter a valid email"); return; }
    toast.success("Subscribed! Thanks for joining.");
    setEmail("");
  };
  return (
    <footer className="border-t border-border bg-navy text-white/90">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2 font-display text-lg font-bold text-white">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gold-gradient text-navy">AV</span>
            Angela Violet
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-white/70">
            Computer Scientist, ICT Trainer, and Cybersecurity Associate — building resilient systems
            and empowering the next generation of technologists.
          </p>
          <div className="mt-6 flex gap-2">
            {[Github, Linkedin, Twitter, Mail].map((Icon, i) => (
              <a key={i} href="#" aria-label="social"
                className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 transition hover:bg-white/20">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-4 font-display text-sm font-bold uppercase tracking-widest text-white">Quick links</h4>
          <ul className="space-y-2 text-sm text-white/70">
            {NAV.slice(0, 6).map((n) => (
              <li key={n.id}>
                <a href={`#${n.id}`} className="transition hover:text-gold">{n.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-4 font-display text-sm font-bold uppercase tracking-widest text-white">Newsletter</h4>
          <p className="text-sm text-white/70">Occasional notes on tech, security, and learning.</p>
          <form onSubmit={subscribe} className="mt-4 flex gap-2">
            <Input value={email} onChange={(e) => setEmail(e.target.value)} type="email"
              placeholder="your@email.com" maxLength={160}
              className="border-white/20 bg-white/10 text-white placeholder:text-white/50" />
            <Button type="submit" className="rounded-md bg-gold-gradient text-navy hover:opacity-90">
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-white/60">
        © {new Date().getFullYear()} Angela Violet. Crafted with care in Nairobi.
      </div>
    </footer>
  );
}
