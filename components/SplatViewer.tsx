"use client";

import { useEffect, useRef, useState } from "react";

export default function SplatViewer({ url }: { url: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!containerRef.current || !canvasRef.current) return;

    let animationId: number;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let renderer: any = null;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let controls: any = null;
    let mounted = true;

    const init = async () => {
      try {
        const SPLAT = await import("gsplat");
        if (!mounted || !containerRef.current || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const container = containerRef.current;
        canvas.width = container.clientWidth;
        canvas.height = container.clientHeight;

        const scene = new SPLAT.Scene();
        const camera = new SPLAT.Camera();
        const r = new SPLAT.WebGLRenderer(canvas);
        renderer = r;
        r.setSize(container.clientWidth, container.clientHeight);

        const c = new SPLAT.OrbitControls(camera, canvas);
        controls = c;

        await SPLAT.Loader.LoadAsync(url, scene, (p: number) => {
          if (mounted) setProgress(Math.round(p * 100));
        });

        if (!mounted) return;
        setStatus("ready");

        const frame = () => {
          c.update();
          r.render(scene, camera);
          animationId = requestAnimationFrame(frame);
        };
        animationId = requestAnimationFrame(frame);

        const onResize = () => {
          if (!containerRef.current) return;
          r.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight);
        };
        window.addEventListener("resize", onResize);

        return () => window.removeEventListener("resize", onResize);
      } catch {
        if (mounted) setStatus("error");
      }
    };

    init();

    return () => {
      mounted = false;
      cancelAnimationFrame(animationId);
      controls?.dispose();
      renderer?.dispose();
    };
  }, [url]);

  return (
    <div ref={containerRef} className="relative w-full aspect-video rounded-lg overflow-hidden bg-page">
      <canvas ref={canvasRef} className="w-full h-full" />

      {status === "loading" && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-page/80 backdrop-blur-sm">
          <div className="w-40 h-1 rounded-full bg-edge overflow-hidden">
            <div
              className="h-full rounded-full bg-accent transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-slate-400 text-xs font-mono">
            Loading 3D scene… {progress}%
          </p>
        </div>
      )}

      {status === "error" && (
        <div className="absolute inset-0 flex items-center justify-center bg-page/80">
          <p className="text-slate-500 text-sm">3D viewer unavailable</p>
        </div>
      )}

      {status === "ready" && (
        <p className="absolute bottom-3 right-3 text-slate-600 text-xs font-mono pointer-events-none">
          Drag to orbit · Scroll to zoom
        </p>
      )}
    </div>
  );
}
