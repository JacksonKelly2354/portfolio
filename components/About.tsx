import Image from "next/image";
import FadeIn from "./FadeIn";

export default function About() {
  return (
    <section id="about" className="py-28 px-6">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <p className="text-sm font-mono text-accent tracking-widest uppercase mb-3">
            About
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-12">
            A bit about me
          </h2>
        </FadeIn>

        <div className="flex flex-col md:flex-row gap-12 items-start">
          <FadeIn className="flex-1 space-y-5">
            <p className="text-slate-300 leading-relaxed">
              I&apos;m a Computer Science graduate from the University of Florida, with a minor
              in Statistics and a certificate in AI Fundamentals and Applications. I care about
              building software that innovates and solves real problems, whether that&apos;s automating a
              manual workflow, making sense of unstructured data, or reconstructing a 3D scene
              from raw video.
            </p>
            <p className="text-slate-300 leading-relaxed">
              At the{" "}
              <span className="text-slate-100 font-medium">Federal Reserve Board</span>, I built
              a RAG application that lets analysts find relevant datasets through semantic search
              and then query them in plain English, replacing a manual documentation workflow
              with conversational data discovery.
            </p>
            <p className="text-slate-300 leading-relaxed">
              Interning at{" "}
              <span className="text-slate-100 font-medium">UPS in Singapore</span>, I
              scoped, designed, and shipped a full-stack IT management system end-to-end in ten
              weeks.
            </p>
            <p className="text-slate-300 leading-relaxed">
              I&apos;m looking for software engineering roles where the problems are hard and the
              code ships. I work across the stack, Python backends, React frontends, ML pipelines,
              and I take projects from idea to deployed. I have a strong academic foundation (3.88 GPA), an instinct to reach for 
              the right tool, a disciplined and proactive approach, and a track record of collaborative
              development and leadership.
            </p>
          </FadeIn>

          <FadeIn delay={0.15} className="md:w-56 shrink-0 flex justify-center md:justify-start">
            <div className="relative w-48 h-48 rounded-2xl overflow-hidden border border-edge">
              <Image
                src="/photo.jpg"
                alt="Jackson Kelly"
                fill
                className="object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
