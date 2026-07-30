"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Github, Linkedin, FileText, Download } from "lucide-react"

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
  { name: "Contact", href: "#contact" },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState("Home")

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)

      const sections = navLinks.map((l) => l.href.replace("#", ""))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.getBoundingClientRect().top <= 120) {
          setActive(navLinks[i].name)
          break
        }
      }
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string, name: string) => {
    e.preventDefault()
    const targetId = href.replace("#", "")
    const elem = document.getElementById(targetId)
    elem?.scrollIntoView({ behavior: "smooth" })
    setActive(name)
    setIsOpen(false)
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 border-b transition-all duration-300 ${
        scrolled ? "border-[#22304b]/70 bg-[#060b18]/88 py-3 backdrop-blur-xl" : "border-[#1a263e] bg-[#060b18]/74 py-4 backdrop-blur-md"
      }`}
    >
      <div className="site-shell flex items-center justify-between gap-4">
        <Link
          href="#home"
          className="text-xl md:text-2xl font-display font-bold text-white shrink-0"
          onClick={(e) => scrollToSection(e, "#home", "Home")}
        >
          Josue Luviano<span className="text-[#ff3b3b]">.</span>
        </Link>

        <div className="hidden xl:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`relative text-sm transition-colors duration-300 ${
                active === link.name ? "text-white" : "text-slate-400 hover:text-white"
              }`}
              onClick={(e) => scrollToSection(e, link.href, link.name)}
            >
              {link.name}
              {active === link.name && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute -bottom-[18px] left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-[#ad56ff] to-[#5b6cff]"
                />
              )}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3 shrink-0">
          <a
            href="https://github.com/ironman0801"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-white transition-colors p-1.5"
            aria-label="GitHub"
          >
            <Github size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/josue-luviano-codelover/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-white transition-colors p-1.5"
            aria-label="LinkedIn"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/josue-luviano-codelover/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-400 hover:text-white transition-colors p-1.5"
            aria-label="Resume document"
          >
            <FileText size={18} />
          </a>
          <a
            href="https://www.linkedin.com/in/josue-luviano-codelover/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-brand/60 bg-transparent px-3.5 py-1.5 text-sm text-white hover:bg-brand/10 hover:shadow-glow-sm transition-all"
          >
            Resume
            <Download size={14} />
          </a>
        </div>

        <button
          className="p-1 text-white focus:outline-none xl:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="border-b border-white/5 bg-[#05070a]/95 backdrop-blur-xl xl:hidden"
          >
            <div className="site-shell flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`py-2.5 text-base ${active === link.name ? "text-brand" : "text-slate-300"}`}
                  onClick={(e) => scrollToSection(e, link.href, link.name)}
                >
                  {link.name}
                </a>
              ))}
              <a
                href="https://www.linkedin.com/in/josue-luviano-codelover/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex w-fit items-center gap-2 rounded-lg border border-brand/60 px-4 py-2 text-sm text-white"
              >
                <Download size={14} />
                Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
