
import { Briefcase } from "lucide-react";
import { experience } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="container-width">
        <p className="text-sm font-semibold uppercase tracking-widest text-purple-400">
          My Journey
        </p>

        <h2 className="mt-3 text-4xl font-bold">
          Experience<span className="text-purple-500">.</span>
        </h2>

        <div className="mt-12 space-y-6">
          {experience.map((item) => (
            <div
              key={item.company}
              className="glass-card rounded-2xl p-7"
            >
              <div className="flex gap-5">
                <Briefcase className="mt-1 shrink-0 text-purple-400" />

                <div>
                  <h3 className="text-xl font-bold">
                    {item.role}
                  </h3>

                  <p className="mt-2 text-purple-400">
                    {item.company}
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    {item.duration}
                  </p>

                  <p className="mt-4 leading-7 text-gray-400">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
