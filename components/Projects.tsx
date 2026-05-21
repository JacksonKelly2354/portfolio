"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import GitHubIcon from "./GitHubIcon";
import FadeIn from "./FadeIn";

const SplatViewer = dynamic(() => import("./SplatViewer"), {
  ssr: false,
  loading: () => (
    <div className="w-full aspect-video rounded-lg bg-page flex items-center justify-center">
      <p className="text-slate-500 text-sm font-mono">Initializing viewer…</p>
    </div>
  ),
});

const projects = [
  {
    title: "3D Gaussian Splatting Pipeline",
    description:
      "Gaussian Splatting is an alternative approach to graphics and 3D scene reconstruction. Rather than meshes, we initialize thousands of tiny Gaussians, which contain information about their position, color, and opacity, and use a machine learning optimization process to reduce photometric error to create a 3D scene render. Our final product was an end-to-end pipeline that takes raw video, runs OpenCV preprocessing, performs sparse 3D reconstruction with OpenSfM, and generates a neural rendering using OpenSplat, all orchestrated through a React + FastAPI interface.",
    tags: ["Python", "React", "FastAPI", "OpenCV", "OpenSfM", "OpenSplat", "WebGL"],
    github: "https://github.com/JacksonKelly2354/CIS4914-gaussian-splatting",
    splat: true,
    screenshot: null,
  },
  {
    title: "CampusSwap",
    description:
      "Facebook Marketplace for University of Florida students. Login is gated to UFL email addresses, creating a student only environment where students can post items for sale, browse listings, and message sellers directly about a specific posting. Built end-to-end by a small team.",
    tags: ["PHP", "MySQL", "Apache", "JavaScript", "HTML / CSS"],
    github: "https://github.com/giulivno/CampusSwap",
    splat: false,
    screenshot: "/CampusSwap.png",
  },
  {
    title: "Multi-Class Image Classifier",
    description:
      "Custom convolutional neural network built from scratch to classify images across 12 object categories. Explored architecture choices, regularization, and augmentation strategies, with analysis of failure modes and class confusion patterns.",
    tags: ["Python", "PyTorch", "Neural Networks", "Computer Vision", "Jupyter"],
    github: "https://github.com/JacksonKelly2354/MLEFinal",
    splat: false,
    screenshot: "/labeledData.png",
  },
  {
    title: "Clinical Outcome Classification",
    description:
      "Classification model built in R on a dataset of 700+ patient records to identify risk factors in support of a diabetes diagnosis. Applied correlation analysis, hypothesis testing, and systematic feature selection across clinical predictors — achieving 81% accuracy on a held-out test set.",
    tags: ["R", "Statistical Modeling", "Classification", "Feature Selection", "Hypothesis Testing"],
    github: "https://github.com/JacksonKelly2354/ProgRProject1",
    splat: false,
    screenshot: "/corrPlot.png",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-28 px-6 border-t border-edge">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <p className="text-sm font-mono text-accent tracking-widest uppercase mb-3">
            Projects
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-12">
            Things I&apos;ve built
          </h2>
        </FadeIn>

        <div className="space-y-6">
          {projects.map((project, i) => (
            <FadeIn key={project.title} delay={i * 0.1}>
              <div className="bg-card border border-edge rounded-xl p-6 hover:border-slate-600 transition-colors">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="text-slate-100 font-semibold text-lg">{project.title}</h3>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-slate-100 transition-colors shrink-0"
                    aria-label="GitHub"
                  >
                    <GitHubIcon size={18} />
                  </a>
                </div>

                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {project.splat && (
                  <div className="mb-5">
                    <SplatViewer url="/splats/gator_high.splat" />
                  </div>
                )}

                {project.screenshot && (
                  <div className="relative w-full aspect-video rounded-lg overflow-hidden mb-5 border border-edge">
                    <Image
                      src={project.screenshot}
                      alt={`${project.title} screenshot`}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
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
