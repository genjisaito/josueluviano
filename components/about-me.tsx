"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import {
  BrainCircuit,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  CloudCog,
  Code2,
  Database,
  MapPin,
  Network,
  PanelsTopLeft,
  ServerCog,
  Sparkles,
  Wrench,
} from "lucide-react"
import SectionHeader from "@/components/section-header"

const timelineData = [
  {
    id: 1,
    company: "Quickpath",
    role: "Senior Software Engineer",
    period: "September 2023 - June 2026",
    location: "San Antonio, TX",
    type: "Full-time",
    logo: "/QuickPath.jpeg",
    highlights: [
      "Led an engineering team across system design, sprint planning, code reviews, and production releases.",
      "Architected BidGarage, a real-time vehicle auction platform, using NestJS, PostgreSQL row-level locking, Redis, and WebSockets to prevent bid conflicts under concurrent traffic.",
      "Designed scalable distributed services for a high-traffic analytics platform, improving availability and reliability during heavy traffic.",
      "Productionized Quibaro's AI image-generation model, reducing inference latency by 25-30% through prompt batching and GPU optimization.",
      "Integrated Demucs-based vocal separation into VocalRemover's production pipeline, improving processing speed and system stability.",
      "Reduced API response times through Redis caching, database indexing, query optimization, and backend refactoring.",
    ],
  },
  {
    id: 2,
    company: "Inventive",
    role: "Full-Stack Developer",
    period: "March 2017 - September 2023",
    location: "Austin, TX",
    type: "Full-time",
    logo: "/Inventive.jpeg",
    highlights: [
      "Delivered Coowe, a production AI-powered SaaS platform, leading system architecture, AI integration, feature development, and deployment.",
      "Developed a real-time music collaboration platform using WebSockets and event-driven architecture, increasing user engagement by approximately 30%.",
      "Designed and developed Inkarnate's browser-based map editor, streamlining digital map creation and reducing content production time by approximately 60%.",
      "Developed core features for ADDX, a private-market investment platform, including KYC onboarding, transaction processing, and portfolio analytics dashboards.",
      "Designed modular services for authentication, payments, notifications, and analytics to improve maintainability and scalability.",
      "Built responsive applications using React, Next.js, and TypeScript while collaborating with product managers, designers, and backend engineers.",
    ],
  },
  {
    id: 3,
    company: "VisibleOne",
    role: "Junior Web Developer",
    period: "August 2016 - March 2017",
    location: "Hong Kong",
    type: "Full-time",
    logo: "/VisibleOne.jpeg",
    highlights: [
      "Developed responsive business websites and e-commerce applications using PHP, MySQL, JavaScript, and Bootstrap.",
      "Implemented authentication, product management, contact forms, and other database-driven features.",
      "Maintained production websites by resolving technical issues and improving performance, security, and cross-browser compatibility.",
      "Collaborated with clients and senior developers to translate business requirements into reliable web features and deliver projects on schedule.",
    ],
  },
]

const skillsData = [
  {
    category: "Languages",
    icon: Code2,
    skills: ["JavaScript", "TypeScript", "Python", "PHP", "C#", "Java"],
  },
  {
    category: "Frontend",
    icon: PanelsTopLeft,
    skills: ["React", "Next.js", "HTML5", "CSS3", "Bootstrap"],
  },
  {
    category: "Backend",
    icon: ServerCog,
    skills: ["Node.js", "NestJS", "Express.js", "FastAPI", "Ruby on Rails", "Spring Boot", "ASP.NET"],
  },
  {
    category: "Databases",
    icon: Database,
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
  },
  {
    category: "Architecture",
    icon: Network,
    skills: [
      "Microservices",
      "Distributed Systems",
      "WebSockets",
      "REST APIs",
      "API Integration",
      "Event-Driven Architecture",
    ],
  },
  {
    category: "AI and Machine Learning",
    icon: BrainCircuit,
    skills: [
      "Generative AI",
      "Large Language Models",
      "RAG",
      "Agentic AI",
      "Diffusion Models",
      "PyTorch",
      "GPU Optimization",
    ],
  },
  {
    category: "Cloud and DevOps",
    icon: CloudCog,
    skills: ["AWS", "Docker", "GitHub Actions", "Git", "GitHub"],
  },
  {
    category: "Developer Tools",
    icon: Wrench,
    skills: ["Claude Code", "Cursor", "Jira", "Postman"],
  },
]

export function AboutSection() {
  return (
    <div>
      <SectionHeader
        eyebrow="About Me"
        title="Engineering with"
        accent="purpose."
        subtitle="I turn complex product ideas into reliable, scalable software that creates measurable value."
        icon={Sparkles}
      />

      <div className="grid items-center gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative mx-auto w-full max-w-[460px]"
        >
          <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-brand/25 via-transparent to-brand-blue/10 blur-2xl" />
          <div className="glass-panel relative aspect-[5/4] overflow-hidden rounded-[2rem] border-brand/25 p-2">
            <div className="relative h-full overflow-hidden rounded-[1.55rem]">
              <Image
                src="/Josue.png"
                alt="Josue Luviano monogram"
                fill
                sizes="(max-width: 640px) calc(100vw - 3rem), 520px"
                className="object-contain"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#07101f] to-transparent" />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass-panel relative overflow-hidden rounded-[1.75rem] border-slate-500/15 p-6 sm:p-7 lg:p-8"
        >
          <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#7c6ee6]/80 to-transparent" />
          <p className="font-display text-2xl font-semibold tracking-[-0.02em] text-slate-50">
            Josue Luviano
          </p>
          <p className="mt-2 text-[13px] font-semibold uppercase tracking-[0.16em] text-[#a9a2df]">
            Senior Software Engineer
          </p>

          <div className="mt-6 space-y-4 text-[15px] leading-7 text-slate-300/90">
            <p>
              I am a senior software engineer with more than a decade of experience delivering
              production web platforms, distributed services, and AI-enabled products.
            </p>
            <p>
              I work across architecture, backend, frontend, cloud, and machine-learning
              integration, translating complex product requirements into reliable systems that scale.
            </p>
            <p>
              My focus is disciplined engineering: clear technical decisions, maintainable code,
              measurable performance, and thoughtful collaboration from planning through production.
            </p>
          </div>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              ["10+", "Years Building"],
              ["20+", "Products Shipped"],
              ["6", "Engineers Led"],
            ].map(([value, label]) => (
              <div
                key={label}
                className="rounded-xl border border-slate-400/10 bg-slate-300/[0.025] p-3.5"
              >
                <p className="font-display text-xl font-bold text-slate-50">{value}</p>
                <p className="mt-1 text-[13px] text-slate-400">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export function ExperienceSection() {
  return (
    <div>
      <SectionHeader
        eyebrow="Career Journey"
        title="Professional"
        accent="Experience"
        subtitle="A decade of building production software, leading delivery, and improving systems at scale."
        icon={BriefcaseBusiness}
      />

      <div className="relative mx-auto max-w-6xl space-y-6">
        <div className="absolute bottom-10 left-5 top-10 w-px bg-gradient-to-b from-brand via-brand-blue/70 to-transparent md:left-8" />
        {timelineData.map((item, index) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            viewport={{ once: true, amount: 0.12 }}
            className="relative pl-12 md:pl-20"
          >
            <div className="absolute left-[14px] top-10 z-10 h-3.5 w-3.5 rounded-full border-2 border-[#b58cff] bg-[#151338] shadow-[0_0_18px_rgba(137,92,255,0.95)] md:left-[26px]" />
            <div className="glass-panel group relative overflow-hidden rounded-[1.5rem] border-white/10 p-5 transition duration-300 hover:border-brand/40 sm:p-6 lg:p-7">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/80 to-transparent" />
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="flex items-start gap-4">
                  <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-xl border border-white/10 bg-white/5">
                    <Image src={item.logo} alt={item.company} fill sizes="96px" className="object-cover" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-soft">
                      {item.company}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-semibold text-white sm:text-2xl">
                      {item.role}
                    </h3>
                  </div>
                </div>
                <span className="w-fit rounded-full border border-brand/25 bg-brand/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-brand-soft">
                  {item.type}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <span className="meta-pill">
                  <CalendarDays className="h-4 w-4" />
                  {item.period}
                </span>
                <span className="meta-pill">
                  <MapPin className="h-4 w-4" />
                  {item.location}
                </span>
                <span className="meta-pill">
                  <Building2 className="h-4 w-4" />
                  {item.company}
                </span>
              </div>

              <ul className="mt-5 grid gap-3 text-[14px] leading-6 text-slate-300 sm:text-[15px] lg:grid-cols-2">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3">
                    <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand shadow-[0_0_9px_rgba(123,97,255,0.9)]" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  )
}

export function SkillsSection() {
  return (
    <div>
      <SectionHeader
        eyebrow="Technical Toolkit"
        title="Skills &"
        accent="Technologies"
        subtitle="A practical toolkit for building modern products across the interface, platform, cloud, and AI layers."
        icon={BrainCircuit}
      />

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {skillsData.map((group, index) => {
          const Icon = group.icon
          return (
            <motion.article
              key={group.category}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.05 }}
              viewport={{ once: true }}
              className="glass-panel group rounded-[1.4rem] p-5 transition duration-300 hover:-translate-y-1 hover:border-brand/40 sm:p-6"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand/25 bg-brand/10 shadow-[0_0_22px_rgba(123,97,255,0.16)]">
                  <Icon className="h-5 w-5 text-brand-soft" strokeWidth={1.7} />
                </div>
                <h3 className="font-display text-lg font-semibold leading-tight text-white">
                  {group.category}
                </h3>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-white/[0.045] px-3 py-1.5 text-[13px] font-medium text-slate-300 transition group-hover:border-brand/20 group-hover:text-white"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.article>
          )
        })}
      </div>
    </div>
  )
}

export default function AboutMe() {
  return (
    <div className="space-y-28">
      <AboutSection />
      <div id="experience">
        <ExperienceSection />
      </div>
      <div id="skills">
        <SkillsSection />
      </div>
    </div>
  )
}
