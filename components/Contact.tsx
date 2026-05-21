import { Mail } from "lucide-react";
import GitHubIcon from "./GitHubIcon";
import LinkedInIcon from "./LinkedInIcon";
import FadeIn from "./FadeIn";

export default function Contact() {
  return (
    <section id="contact" className="py-28 px-6 border-t border-edge">
      <div className="max-w-5xl mx-auto text-center">
        <FadeIn>
          <p className="text-sm font-mono text-accent tracking-widest uppercase mb-3">
            Contact
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-4">
            Let&apos;s connect
          </h2>
          <p className="text-slate-400 mb-12 max-w-md mx-auto">
            Open to new grad SWE roles. Reach out and I&apos;ll get back to you.
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a
              href="https://github.com/JacksonKelly2354"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 px-5 py-3 rounded-lg border border-edge bg-card hover:border-accent/50 hover:bg-accent/5 transition-all"
            >
              <GitHubIcon size={18} className="text-slate-400 group-hover:text-accent transition-colors" />
              <span className="text-slate-400 group-hover:text-slate-100 text-sm transition-colors">
                JacksonKelly2354
              </span>
            </a>

            <a
              href="https://www.linkedin.com/in/jacksonlkelly/"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 px-5 py-3 rounded-lg border border-edge bg-card hover:border-accent/50 hover:bg-accent/5 transition-all"
            >
              <LinkedInIcon size={18} className="text-slate-400 group-hover:text-accent transition-colors" />
              <span className="text-slate-400 group-hover:text-slate-100 text-sm transition-colors">
                jacksonlkelly
              </span>
            </a>

            <a
              href="mailto:jal.kelly23@gmail.com"
              className="group flex items-center gap-3 px-5 py-3 rounded-lg border border-edge bg-card hover:border-accent/50 hover:bg-accent/5 transition-all"
            >
              <Mail size={18} className="text-slate-400 group-hover:text-accent transition-colors" />
              <span className="text-slate-400 group-hover:text-slate-100 text-sm transition-colors">
                jal.kelly23@gmail.com
              </span>
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
