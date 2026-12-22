
import {
  Code2,
  Bug,
  Database,
  Globe,
  Brain,
  Monitor,
  Video,
  Clapperboard,
  Palette,
  Server,
  Terminal,
  Languages,
  Play,
} from "lucide-react";

import { skills } from "@/data/portfolio";

const getSkillIcon = (skill: string) => {
  const name = skill.toLowerCase();

  if (name.includes("python")) return Terminal;
  if (name.includes("django") || name.includes("reflex")) return Server;
  if (name.includes("testing") || name.includes("playwright")) return Bug;
  if (name.includes("api")) return Globe;
  if (name.includes("mysql") || name.includes("access")) return Database;
  if (name.includes("react") || name.includes("javascript")) return Code2;
  if (name.includes("html") || name.includes("css")) return Monitor;
  if (name.includes("java") || name === "c" || name === "c++") return Code2;
  if (name.includes("linux") || name.includes("windows")) return Monitor;
  if (name.includes("ai")) return Brain;
  if (name.includes("google flow")) return Play;
  if (name.includes("capcut")) return Clapperboard;
  if (name.includes("canva")) return Palette;
  if (name.includes("video")) return Video;
  if (name.includes("language")) return Languages;

  return Code2;
};

export default function Skills() {
  return (
    <section id="skills" className="section-padding bg-[#0d0d19]">
      <div className="container-width">
        <p className="text-sm font-semibold uppercase tracking-widest text-purple-400">
          What I Work With
        </p>

        <h2 className="mt-3 text-4xl font-bold">
          Technical Skills
          <span className="text-purple-500">.</span>
        </h2>

        <p className="mt-4 max-w-2xl leading-7 text-gray-400">
          My expertise in software development, testing, AI tools
          and creative video production.
        </p>

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {skills.map((skill) => {
            const Icon = getSkillIcon(skill);

            return (
              <div
                key={skill}
                className="group rounded-xl border border-white/10 bg-[#11111f] p-5 text-center transition-all duration-300 hover:-translate-y-2 hover:border-purple-500/50 hover:bg-purple-500/[0.06]"
              >
                <Icon
                  size={27}
                  strokeWidth={1.7}
                  className="mx-auto mb-4 text-purple-400 transition group-hover:scale-110"
                />

                <p className="text-sm font-medium text-gray-300 group-hover:text-purple-300">
                  {skill}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
