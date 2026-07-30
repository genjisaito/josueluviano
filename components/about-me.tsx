"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Calendar, MapPin, Building2 } from "lucide-react"

export const timelineData = [
  {
    id: 1,
    company: "Quickpath",
    role: "Senior Software Engineer",
    period: "09/2023 – 06/2026",
    location: "San Antonio, Texas, United States (Remote)",
    type: "Full-time",
    logo: "/QuickPath.jpeg",
    skills: [
      "React.js", "Next.js", "TypeScript", "JavaScript", "Node.js", "Express.js",
      "Python", "FastAPI", "PyTorch", "LLM", "Generative AI", "PostgreSQL", "Redis",
      "REST API", "JWT", "AWS", "Docker", "Git", "GitHub", "GitHub Actions",
    ],
    summary: "Led engineering delivery for high-scale SaaS platforms, real-time systems, and AI inference pipelines in a remote senior role.",
    highlights: [
      "Led a team of 6 engineers across system design, sprint planning, code review, and production release cycles in a high-scale SaaS environment",
      "Built real-time auction system supporting concurrent bidding with strong consistency control and low latency event propagation.",
      "Designed distributed backend architecture for a high-traffic analytics platform, improving request pipeline efficiency and reducing processing bottlenecks under peak load",
      "Engineered AI inference pipeline for diffusion-based image generation systems, optimizing prompt processing and reducing inference latency by ~25–30% through batching and GPU utilization improvements",
      "Integrated Demucs based audio separation model into production pipeline, implementing optimized preprocessing and GPU batching to improve throughput and stability in largescale media processing workloads",
      "Improved system performance through multi-layer caching (Redis) and database optimization (PostgreSQL/MySQL indexing, query tuning), significantly improving API response consistency under high concurrency",
    ],
  },
  {
    id: 2,
    company: "Inventive",
    role: "Full-Stack Developer",
    period: "03/2017 – 09/2023",
    location: "Austin, Texas, United States",
    type: "Full-time",
    logo: "/Inventive.jpeg",
    skills: [
      "React.js", "Next.js", "TypeScript", "JavaScript", "Node.js", "Ruby on Rails",
      "Express.js", "NestJS", "PostgreSQL", "MongoDB", "Redis", "REST API", "JWT",
      "AWS", "Docker", "Git", "GitHub", "Jira", "Postman",
    ],
    summary: "Designed and delivered production-scale SaaS platforms across real-time trading, collaboration, and financial systems.",
    highlights: [
      "Designed and delivered multiple production-scale SaaS platforms including real-time trading, collaboration, and financial systems",
      "Developed real-time music collaboration platform using event-driven architecture and WebSocket-based synchronization, improving user engagement by ~30%",
      "Engineered browser-based interactive asset editing system with drag-and-drop rendering engine, reducing content creation time by ~60%",
      "Built secure investment and portfolio management platform with authentication (KYC flow), transaction processing, and analytics dashboards",
      "Designed and implemented microservices (Node.js, FastAPI) for authentication, payments, notifications, and analytics with strong separation of concerns",
      "Optimized backend services through caching strategies, query optimization, and modular API refactoring to improve system stability and scalability",
    ],
  },
  {
    id: 3,
    company: "VisibleOne",
    role: "Junior Web Developer",
    period: "08/2016 – 03/2017",
    location: "New Territories, Hong Kong SAR (Remote)",
    type: "Full-time",
    logo: "/VisibleOne.jpeg",
    skills: [
      "HTML5", "CSS3", "JavaScript", "jQuery", "Bootstrap", "PHP", "MySQL", "WordPress", "Git",
    ],
    summary: "Developed responsive business websites and small e-commerce solutions while collaborating directly with clients.",
    highlights: [
      "Developed responsive business websites and small e-commerce solutions",
      "Developed backend features, integrated MySQL databases, and implemented contact forms, user authentication, and product management functionality.",
      "Maintained production websites by troubleshooting issues, optimizing performance, and applying security and feature updates.",
      "Collaborated directly with clients to gather requirements, provide technical recommendations, and deliver projects on schedule.",
    ],
  },
]

const skillsData = {
  "Programming Languages": [
    { name: "JavaScript (ES6+)", proficiency: 95 },
    { name: "TypeScript", proficiency: 90 },
    { name: "Python", proficiency: 85 },
    { name: "PHP", proficiency: 80 },
  ],
  Frontend: [
    { name: "React.js", proficiency: 95 },
    { name: "Next.js", proficiency: 90 },
    { name: "HTML5", proficiency: 90 },
    { name: "CSS3", proficiency: 90 },
    { name: "Tailwind CSS", proficiency: 92 },
    { name: "Bootstrap", proficiency: 85 },
    { name: "jQuery", proficiency: 75 },
  ],
  Backend: [
    { name: "Node.js", proficiency: 92 },
    { name: "Express.js", proficiency: 90 },
    { name: "NestJS", proficiency: 88 },
    { name: "FastAPI", proficiency: 85 },
    { name: "RESTful APIs", proficiency: 93 },
    { name: "Ruby on Rails", proficiency: 80 },
    { name: "Django", proficiency: 78 },
  ],
  "AI & Machine Learning": [
    { name: "Large Language Models (LLMs)", proficiency: 88 },
    { name: "Generative AI", proficiency: 86 },
    { name: "PyTorch", proficiency: 82 },
    { name: "Demucs", proficiency: 82 },
    { name: "AI Model Integration", proficiency: 87 },
    { name: "Prompt Processing", proficiency: 85 },
    { name: "Inference Pipeline Optimization", proficiency: 83 },
  ],
  Databases: [
    { name: "PostgreSQL", proficiency: 92 },
    { name: "MySQL", proficiency: 90 },
    { name: "MongoDB", proficiency: 85 },
    { name: "Redis", proficiency: 88 },
  ],
  "Cloud & DevOps": [
    { name: "AWS", proficiency: 88 },
    { name: "Docker", proficiency: 90 },
    { name: "GitHub Actions", proficiency: 89 },
    { name: "CI/CD", proficiency: 88 },
  ],
  "Authentication & Security": [
    { name: "JWT", proficiency: 90 },
    { name: "OAuth", proficiency: 85 },
    { name: "Role-Based Access Control (RBAC)", proficiency: 87 },
  ],
  "Tools & Technologies": [
    { name: "Git", proficiency: 93 },
    { name: "GitHub", proficiency: 92 },
    { name: "WebSockets", proficiency: 85 },
    { name: "Jira", proficiency: 86 },
    { name: "Postman", proficiency: 88 },
  ],
  Methodologies: [
    { name: "Agile", proficiency: 90 },
    { name: "Scrum", proficiency: 89 },
    { name: "Code Review", proficiency: 91 },
    { name: "Team Leadership", proficiency: 88 },
    { name: "System Design", proficiency: 87 },
  ],
}

export function AboutSection() {
  return (
    <div>
      <h2 className="section-heading font-display">About Me</h2>
      <p className="section-sub mb-12">Who I am and how I build products.</p>
      <div className="flex flex-col md:flex-row-reverse items-center gap-10">
        <div className="md:w-1/3">
          <div className="relative mx-auto h-64 w-64 overflow-hidden rounded-2xl border border-white/10 shadow-glow">
            <Image src="/Josue.png" alt="Josue Luviano portrait" fill className="object-cover" />
          </div>
        </div>
        <div className="md:w-2/3 text-center md:text-left space-y-4 text-slate-300">
          <p className="text-xl text-white font-semibold font-display">Josue Luviano</p>
          <p>
            I design and deploy reliable full-stack products, optimize system performance, and
            integrate Large Language Models and automation into production-ready platforms used by
            modern teams.
          </p>
          <p>
            My experience spans frontend, backend, DevOps, and AI integrations, with a strong focus
            on clean architecture, team leadership, and measurable business impact.
          </p>
          <p>
            I am passionate about building products that are elegant, scalable, and practical for
            real-world customers across global markets.
          </p>
        </div>
      </div>
    </div>
  )
}

export function ExperienceSection() {
  return (
    <div>
      <h2 className="section-heading font-display">Experience</h2>
      <p className="section-sub mb-12">Career path across SaaS, AI, and cloud-native platforms.</p>
      <div className="relative space-y-8">
        <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-brand via-brand-blue to-transparent md:block" />
        {timelineData.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: index * 0.08 }}
            viewport={{ once: true }}
            className={`relative flex flex-col gap-6 md:flex-row ${
              index % 2 === 0 ? "" : "md:flex-row-reverse"
            }`}
          >
            <div className="glass-panel md:w-1/2 rounded-2xl p-6 transition hover:border-brand/40">
              <div className="flex flex-col items-center gap-4 md:flex-row md:items-start">
                <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-white/10">
                  <Image src={item.logo || "/placeholder.svg"} alt={item.company} fill sizes="96px" className="object-cover" />
                </div>
                <div className="text-center md:text-left">
                  <h3 className="text-xl font-bold text-white">{item.role}</h3>
                  <h4 className="text-brand-soft">{item.company}</h4>
                  <div className="mt-2 space-y-1 text-sm text-slate-400">
                    <div className="flex items-center justify-center gap-2 md:justify-start">
                      <Calendar className="h-4 w-4" />
                      <span>{item.period}</span>
                    </div>
                    <div className="flex items-center justify-center gap-2 md:justify-start">
                      <MapPin className="h-4 w-4" />
                      <span>{item.location}</span>
                    </div>
                    <div className="flex items-center justify-center gap-2 md:justify-start">
                      <Building2 className="h-4 w-4" />
                      <span>{item.type}</span>
                    </div>
                  </div>
                </div>
              </div>
              <p className="mt-4 text-sm text-slate-300">{item.summary}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-300">
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap justify-center gap-2 md:justify-start">
                {item.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-brand/20 bg-brand/10 px-3 py-1 text-xs text-brand-soft"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
            <div className="absolute left-1/2 top-8 hidden h-3 w-3 -translate-x-1/2 rounded-full bg-brand shadow-glow-sm md:block" />
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export function SkillsSection() {
  return (
    <div>
      <h2 className="section-heading font-display">Skills</h2>
      <p className="section-sub mb-12">Depth across the stack, from UI to AI inference pipelines.</p>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {Object.entries(skillsData).map(([category, skills]) => (
          <div key={category} className="glass-panel min-h-[360px] rounded-2xl p-6 flex flex-col">
            <h4 className="mb-5 text-center text-lg font-bold text-brand-soft md:text-left">
              {category}
            </h4>
            <div className="flex-1 space-y-3 overflow-y-auto pr-1">
              {skills.map((skill) => (
                <SkillBar key={skill.name} name={skill.name} proficiency={skill.proficiency} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function SkillBar({ name, proficiency }: { name: string; proficiency: number }) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <span className="truncate text-sm font-medium text-slate-300">{name}</span>
        <span className="whitespace-nowrap text-xs font-semibold text-brand-soft">{proficiency}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${proficiency}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-brand to-brand-blue"
        />
      </div>
    </div>
  )
}

export default function AboutMe() {
  return (
    <div className="space-y-24">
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
