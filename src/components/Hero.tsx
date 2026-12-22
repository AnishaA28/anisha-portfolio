
"use client";

import {
  Code2,
  Terminal,
  Server,
  Database,
  CheckCircle2,
  ArrowUpRight,
  Bug,
  Brain,
} from "lucide-react";

import { profile } from "@/data/portfolio";
import { motion } from "framer-motion";

const tools = [
  { name: "Python", icon: Terminal },
  { name: "Django", icon: Server },
  { name: "Reflex", icon: Database },
  { name: "API Testing", icon: CheckCircle2 },
  { name: "Playwright", icon: Bug },
  { name: "AI Model Testing", icon: Brain },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pt-24"
    >
      <div className="absolute right-0 top-20 h-80 w-80 rounded-full bg-purple-600/20 blur-[120px]" />

      <div className="container-width relative grid items-center gap-16 py-20 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-purple-400">
            Hello, I'm
          </p>

          <h1 className="text-6xl font-bold sm:text-7xl">
            {profile.name}
            <span className="text-purple-500">.</span>
          </h1>

          <h2 className="mt-5 text-2xl font-semibold text-gray-300">
            {profile.role}
          </h2>

          <p className="mt-6 max-w-xl leading-8 text-gray-400">
            {profile.summary}
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="flex items-center gap-2 rounded-lg bg-purple-600 px-6 py-3 font-medium hover:bg-purple-500"
            >
              View My Work <ArrowUpRight size={18} />
            </a>

            <a
              href="#contact"
              className="rounded-lg border border-white/20 px-6 py-3 hover:border-purple-400"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-10 flex gap-6 text-sm text-gray-400">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-400"
            >
              GitHub
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-purple-400"
            >
              LinkedIn
            </a>

            <a
              href={`mailto:${profile.email}`}
              className="hover:text-purple-400"
            >
              Email
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="rounded-2xl border border-purple-500/20 bg-[#11111f] p-7 shadow-2xl shadow-purple-900/20"
        >
          <div className="mb-8 flex items-center justify-between">
            <div>
              <p className="text-xs tracking-widest text-purple-400">
                PROFILE OVERVIEW
              </p>
              <h3 className="mt-2 text-2xl font-bold">
                Professional Profile
              </h3>
            </div>

            <Code2 size={34} className="text-purple-400" />
          </div>

          <div className="rounded-xl border border-white/10 bg-[#080812] p-5 font-mono text-sm">
            <p className="mb-4 text-gray-500">// anisha.py</p>
            <p className="text-purple-400">class Anisha:</p>
            <p className="mt-3 pl-5 text-gray-300">
              role = "QA Engineer"
            </p>
            <p className="mt-2 pl-5 text-gray-300">
              development = ["Python", "Django", "Reflex"]
            </p>
            <p className="mt-2 pl-5 text-gray-300">
              testing = ["Manual", "API", "Functional"]
            </p>
            <p className="mt-2 pl-5 text-green-400">
              experience = "2 Years"
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3">
            {tools.map((tool) => (
              <div
                key={tool.name}
                className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-3"
              >
                <tool.icon size={18} className="text-purple-400" />
                <span className="text-sm text-gray-300">
                  {tool.name}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-between border-t border-white/10 pt-5">
            <span className="text-sm text-gray-400">Experience</span>
            <span className="font-semibold text-purple-400">
              {profile.experience}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
