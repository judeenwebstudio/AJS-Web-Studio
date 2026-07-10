"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";

import { navLinks } from "@/data/site";
import { useTheme } from "@/components/ThemeProvider";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-black/10 bg-white/70 backdrop-blur-2xl dark:border-white/10 dark:bg-ink/70">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#home" className="group flex items-center gap-3" aria-label="AJS Web Studio home">
          <Image
            src="/images/ajs-web-studio-logo.png"
            alt="AJS Web Studio logo"
            width={48}
            height={48}
            priority
            className="h-12 w-12 rounded-full border border-cobalt/30 object-cover shadow-glow"
          />
          <span className="leading-tight">
            <span className="block text-sm font-semibold tracking-[0.18em] text-ink dark:text-white">AJS</span>
            <span className="block text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">Web Studio</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-slate-600 transition hover:text-cobalt dark:text-slate-300 dark:hover:text-white">
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            className="grid h-11 w-11 place-items-center rounded-lg border border-black/10 bg-white/80 text-ink transition hover:border-cobalt/50 hover:text-cobalt dark:border-white/10 dark:bg-white/10 dark:text-white"
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a href="#contact" className="hidden rounded-lg bg-cobalt px-5 py-3 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:bg-royal sm:inline-flex">
            Get Free Consultation
          </a>
          <button
            onClick={() => setIsOpen((current) => !current)}
            className="grid h-11 w-11 place-items-center rounded-lg border border-black/10 bg-white/80 text-ink lg:hidden dark:border-white/10 dark:bg-white/10 dark:text-white"
            aria-label="Open navigation menu"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-black/10 bg-white/95 px-5 py-5 dark:border-white/10 dark:bg-ink/95 lg:hidden"
          >
            <div className="mx-auto grid max-w-7xl gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
