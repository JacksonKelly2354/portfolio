import FadeIn from "./FadeIn";

const categories = [
  {
    label: "Languages",
    tags: ["Python", "JavaScript / TypeScript", "R", "C++", "SQL", "HTML / CSS"],
  },
  {
    label: "ML / AI / CV",
    tags: [
      "PyTorch",
      "Neural Networks",
      "RAG",
      "LLMs",
      "OpenCV",
      "OpenSfM",
      "OpenSplat",
      "Chroma",
      "scikit-learn",
    ],
  },
  {
    label: "Web & Frameworks",
    tags: [
      "React",
      "Next.js",
      "FastAPI",
      "Node.js",
      "PowerApps",
      "Power Automate",
    ],
  },
  {
    label: "Tools & DevOps",
    tags: ["Git", "Docker", "REST APIs", "Agile / Scrum", "Linux", "Vercel"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-6 border-t border-edge">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <p className="text-sm font-mono text-accent tracking-widest uppercase mb-3">
            Skills
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-12">
            What I work with
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat, i) => (
            <FadeIn key={cat.label} delay={i * 0.08}>
              <div className="bg-card border border-edge rounded-xl p-5 h-full hover:border-slate-600 transition-colors">
                <p className="text-xs font-mono text-slate-500 uppercase tracking-widest mb-4">
                  {cat.label}
                </p>
                <div className="flex flex-wrap gap-2">
                  {cat.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded-full border border-glow/30 text-glow bg-glow/5"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
