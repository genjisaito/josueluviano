"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { Calendar, MapPin, Building2 } from "lucide-react"

const timelineData = [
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
  "Frontend": [
    { name: "React.js", proficiency: 95 },
    { name: "Next.js", proficiency: 90 },
    { name: "HTML5", proficiency: 90 },
    { name: "CSS3", proficiency: 90 },
    { name: "Tailwind CSS", proficiency: 92 },
    { name: "Bootstrap", proficiency: 85 },
    { name: "jQuery", proficiency: 75 },
  ],
  "Backend": [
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
  "Databases": [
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
  "Methodologies": [
    { name: "Agile", proficiency: 90 },
    { name: "Scrum", proficiency: 89 },
    { name: "Code Review", proficiency: 91 },
    { name: "Team Leadership", proficiency: 88 },
    { name: "System Design", proficiency: 87 },
  ],
};


export default function AboutMe() {
  return (
    <section id="about-me" className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container px-4 mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
              About Me
            </span>
          </h2>
          {/* Profile Section */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-8 mb-16">
            <div className="md:w-1/3">
              <div className="relative w-64 h-64 mx-auto">
                <Image
                  src="/Josue.png"
                  alt="Josue Luviano portrait"
                  fill
                  className="rounded-lg object-cover shadow-lg"
                />
              </div>
            </div>
            <div className="md:w-2/3">
              <div className="prose prose-invert max-w-none text-center md:text-left">
                {/* Mobile description */}
                <p className="text-lg leading-relaxed md:hidden">
                  I'm Josue Luviano, a Full Stack & AI Developer with 10+ years of experience building scalable web applications, cloud systems, and AI-powered solutions.
                </p>
                {/* Desktop description */}
                <div className="hidden md:block">
                  <p className="text-xl mb-4">
                    <strong>Josue Luviano</strong>
                  </p>
                  <p className="mb-4">
                    I design and deploy reliable full-stack products, optimize system performance, and integrate Large Language Models and automation into production-ready platforms used by modern teams.
                  </p>
                  <p className="mb-4">
                    My experience spans frontend, backend, DevOps, and AI integrations, with a strong focus on clean architecture, team leadership, and measurable business impact.
                  </p>
                  <p className="mb-4">
                    I am passionate about building products that are elegant, scalable, and practical for real-world customers across global markets.
                  </p>
                  <p>
                    Let's <strong>connect</strong> to build intelligent, high-performance solutions that create real value.
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Timeline Section */}
          <div className="mb-20">
            <h3 className="text-2xl md:text-3xl font-bold mb-8 text-center">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
                Experience              </span>
            </h3>
            <div className="relative" style={{ "--timeline-height": `${timelineData.length * 300}px` } as any}>
              {/* Vertical Line (only visible on larger screens) */}
              <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 bg-gradient-to-b from-purple-500 to-pink-500 hidden md:block" style={{ height: `calc(${timelineData.length * 300}px - 4rem)` }}></div>

              {/* Timeline Items */}
              <div className="space-y-8">
                {timelineData.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className={`flex flex-col ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} gap-8 relative`}
                  >
                    {/* Content */}
                    <div className="md:w-1/2 p-6 rounded-2xl border border-white/10 bg-gradient-to-br from-gray-950 via-gray-900 to-black shadow-2xl shadow-purple-950/20 transition duration-300 hover:-translate-y-1 hover:border-purple-400/40">
                      <div className="flex flex-col md:flex-row items-center gap-4">
                        <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-xl shadow-lg shadow-purple-900/30 mb-4 md:mb-0 mx-auto md:mx-0">
                          <Image
                            src={item.logo || "/placeholder.svg"}
                            alt={item.company}
                            fill
                            sizes="112px"
                            className="object-cover"
                          />
                        </div>
                        <div className="text-center md:text-left">
                          <p className="text-xs uppercase tracking-[0.35em] text-purple-200/80">Experience</p>
                          <h3 className="text-xl font-bold text-white">{item.role}</h3>
                          <h4 className="text-lg text-purple-400">{item.company}</h4>
                          <div className="flex items-center justify-center md:justify-start gap-2 text-gray-400 mt-1">
                            <Calendar className="w-4 h-4" />
                            <span className="text-sm">{item.period}</span>
                          </div>
                          <div className="flex items-center justify-center md:justify-start gap-2 text-gray-400">
                            <MapPin className="w-4 h-4" />
                            <span className="text-sm">{item.location}</span>
                          </div>
                          <div className="flex items-center justify-center md:justify-start gap-2 text-gray-400">
                            <Building2 className="w-4 h-4" />
                            <span className="text-sm">{item.type}</span>
                          </div>
                        </div>
                      </div>
                      <p className="mt-4 text-sm text-gray-300/90 text-center md:text-left">{item.summary}</p>
                      {item.highlights && item.highlights.length > 0 && (
                        <ul className="mt-4 space-y-2 text-sm text-gray-200/90 list-disc pl-5 text-left">
                          {item.highlights.map((highlight) => (
                            <li key={highlight}>{highlight}</li>
                          ))}
                        </ul>
                      )}
                      {item.skills.length > 0 && (
                        <div className="flex flex-wrap justify-center md:justify-start gap-2 mt-4">
                          {item.skills.map((skill, skillIndex) => (
                            <span
                              key={skillIndex}
                              className="px-3 py-1 text-sm rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 text-purple-300 border border-purple-500/20"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Timeline Point (hidden on mobile) */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full hidden md:block"></div>

                    {/* Timeline Connector (hidden on mobile) */}
                    {index < timelineData.length && (
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: index != timelineData.length - 1 ? "calc(100% + 50px)" : "100%" }}
                        transition={{ duration: 0.5, delay: (index + 1) * 0.1 }}
                        className="absolute left-1/2 transform -translate-x-1/2 w-0.5 bg-gradient-to-b from-purple-500 to-pink-500 hidden md:block"
                        style={{ top: "0", height: "100px" }}
                      ></motion.div>
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Skills Section */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold mb-8 text-center">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500">
                Skills
              </span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {Object.entries(skillsData).map(([category, skills]) => (
                <div 
                  key={category} 
                  className="p-6 bg-gradient-to-br from-gray-900/50 to-gray-950/30 rounded-2xl backdrop-blur-sm border border-gray-800/50 hover:border-purple-500/30 transition-colors duration-300 min-h-[420px] flex flex-col"
                >
                  <h4 className="text-lg font-bold mb-6 text-purple-400 text-center md:text-left">{category}</h4>
                  <div className="flex-1 overflow-y-auto space-y-3 pr-2 [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-gray-800/20 [&::-webkit-scrollbar-thumb]:bg-purple-500/30 [&::-webkit-scrollbar-thumb]:rounded-full">
                    {skills.map((skill) => (
                      <SkillBar key={skill.name} name={skill.name} proficiency={skill.proficiency} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function SkillBar({ name, proficiency }: { name: string; proficiency: number }) {
  return (
    <div className="mb-2">
      <div className="flex justify-between mb-1.5 items-center gap-2">
        <span className="text-sm text-gray-300 font-medium truncate flex-1">{name}</span>
        <span className="text-xs text-purple-300 font-semibold whitespace-nowrap">{proficiency}%</span>
      </div>
      <div className="h-1.5 bg-gray-700/50 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${proficiency}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
        />
      </div>
    </div>
  )
}
