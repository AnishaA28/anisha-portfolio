
import { projects } from "@/data/portfolio";

export default function Projects() {
  return (
    <section id="projects" className="section-padding bg-[#0d0d19]">
      <div className="container-width">
        <p className="text-sm font-semibold uppercase tracking-widest text-purple-400">
          What I've Worked On
        </p>

        <h2 className="mt-3 text-4xl font-bold">
          Featured Projects
          <span className="text-purple-500">.</span>
        </h2>

        <p className="mt-4 max-w-2xl leading-7 text-gray-400">
          Professional and academic projects showcasing my
          development, testing and creative skills.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group rounded-2xl border border-white/10 bg-[#11111f] p-7 transition-all duration-300 hover:-translate-y-2 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-900/10"
            >
              <p className="text-sm font-medium text-purple-400">
                {project.category}
              </p>

              <h3 className="mt-4 text-xl font-bold leading-7 text-white transition group-hover:text-purple-300">
                {project.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-gray-400">
                {project.description}
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-1.5 text-xs text-purple-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
