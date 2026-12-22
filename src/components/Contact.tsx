
import { Mail } from "lucide-react";
import { profile } from "@/data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="section-padding">
      <div className="container-width mx-auto max-w-3xl text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-purple-400">
          Let's Connect
        </p>

        <h2 className="mt-3 text-4xl font-bold">
          Have an Opportunity?
          <span className="text-purple-500">.</span>
        </h2>

        <p className="mt-6 leading-8 text-gray-400">
          I'm open to opportunities in QA Engineering,
          Software Testing and Python Development.
          Let's connect and discuss how I can contribute
          to your team.
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-flex items-center gap-2 rounded-lg bg-purple-600 px-7 py-3 font-medium hover:bg-purple-500"
        >
          <Mail size={18} />
          Get In Touch
        </a>

        <div className="mt-8 flex justify-center gap-6 text-gray-400">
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
      </div>
    </section>
  );
}
