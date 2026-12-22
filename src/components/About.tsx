
// import { profile } from "@/data/portfolio";
import { Code2, Target, Lightbulb, Video } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="section-padding">
      <div className="container-width">
        <p className="text-sm font-semibold uppercase tracking-widest text-purple-400">
          Get to know me
        </p>

        <h2 className="mt-3 text-4xl font-bold">
          About Me<span className="text-purple-500">.</span>
        </h2>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div>
            <p className="leading-8 text-gray-400">
              I am a QA Engineer with around 2 years of experience
              in software development and testing. I have hands-on
              experience with Python, Django and Reflex applications,
              along with basic React.js, manual testing, application
              testing and API testing.
            </p>

            <p className="mt-4 leading-8 text-gray-400">
              I am interested in exploring AI models and applying
              them to practical software workflows. I also bring
              academic experience as an Assistant Professor in
              Computer Science.
            </p>
          </div>

          <div className="grid gap-4">
            {[
              {
                icon: Code2,
                title: "Development",
                text: "Python, Django, Reflex and basic React.js",
              },
              {
                icon: Target,
                title: "Software Testing",
                text: "Manual, Application, API and Functional Testing, Playwright",
              },
              {
                icon: Lightbulb,
                title: "AI & Learning",
                text: "AI model exploration and testing, continuous technical learning",
              },
              {
                icon: Video,
                title: "AI Video Editing & Creative Tools",
                text: "AI-powered video creation, editing and promotional content using Google Flow, CapCut and Canva.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="glass-card flex gap-4 rounded-xl p-5"
              >
                <item.icon className="shrink-0 text-purple-400" />

                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-1 text-sm text-gray-400">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
