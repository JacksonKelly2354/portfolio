import FadeIn from "./FadeIn";

const jobs = [
  {
    company: "Federal Reserve Board",
    role: "Software Developer Intern",
    period: "May 2025 – Aug. 2025",
    location: "Washington, D.C.",
    bullets: [
      "Engineered an automated ingestion pipeline that used an internal LLM to generate dataset summaries from metadata, converting summaries into vector embeddings stored in Chroma to build a semantically searchable dataset index.",
      "Built a semantic dataset discovery tool using FAISS to match user query embeddings against indexed dataset summaries, passing retrieved results and the original query to an LLM to generate contextual responses for Federal Reserve researchers, replacing manual documentation search with conversational data discovery.",
      "Developed a dataset exploration interface with a RAG-powered chat scoped to individual datasets, maintaining multi-turn conversation history and generating contextual responses via an internal LLM API.",
    ],
    tags: ["Python", "FastAPI", "RAG", "LLMs", "Chroma", "FAISS", "SQL"],
  },
  {
    company: "United Parcel Service",
    role: "Software Engineer Intern",
    period: "June 2024 – Aug. 2024",
    location: "Singapore",
    bullets: [
      "Delivered a full-stack IT request management system using Microsoft PowerApps and Power Automate, modernizing a manual email-based workflow for UPS's Asia-Pacific region; scoped, designed, and shipped end-to-end within a 10-week internship.",
      "Participated in sprint planning and weekly stakeholder reviews to deliver incremental updates and maintain alignment with project requirements across an Agile development cycle.",
    ],
    tags: ["PowerApps", "Power Automate", "Full-Stack", "Agile"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-28 px-6 border-t border-edge">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <p className="text-sm font-mono text-accent tracking-widest uppercase mb-3">
            Experience
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-12">
            Where I&apos;ve worked
          </h2>
        </FadeIn>

        <div className="space-y-6">
          {jobs.map((job, i) => (
            <FadeIn key={job.company} delay={i * 0.1}>
              <div className="bg-card border border-edge rounded-xl p-6 hover:border-slate-600 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 mb-4">
                  <div>
                    <h3 className="text-slate-100 font-semibold text-lg">{job.company}</h3>
                    <p className="text-accent text-sm">{job.role}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-slate-400 text-sm">{job.period}</p>
                    <p className="text-slate-500 text-xs">{job.location}</p>
                  </div>
                </div>
                <ul className="space-y-2 mb-4">
                  {job.bullets.map((b, j) => (
                    <li key={j} className="text-slate-400 text-sm leading-relaxed flex gap-3">
                      <span className="text-glow mt-1.5 shrink-0">▸</span>
                      {b}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {job.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2.5 py-1 rounded-full border border-edge text-slate-400 bg-page"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </FadeIn>
          ))}

          {/* Education */}
          <FadeIn delay={0.2}>
            <div className="bg-card border border-edge rounded-xl p-6 hover:border-slate-600 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1">
                <div>
                  <h3 className="text-slate-100 font-semibold text-lg">University of Florida</h3>
                  <p className="text-accent text-sm">B.S. Computer Science · Minor in Statistics</p>
                  <p className="text-slate-400 text-sm mt-1">
                    Honors Program &nbsp;·&nbsp; AI Fundamentals and Applications Certificate
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p className="text-slate-400 text-sm">May 2026</p>
                  <p className="text-slate-500 text-xs">Gainesville, FL</p>
                  <p className="text-glow text-sm font-medium mt-1">GPA: 3.88</p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
