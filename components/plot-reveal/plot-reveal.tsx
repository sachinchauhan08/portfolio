'use client';

import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import "./plot-reveal.css";
import { measure, type Plot } from "./measure";
import { PlotLayer } from "./plot-layer";

export type PlotStage = "measuring" | "plotting" | "morphing" | "waiting" | "resolving" | "done";
export type PlotPhase = "sketch" | "real";

const PhaseContext = createContext<PlotPhase>("real");

export const usePlotPhase = () => useContext(PhaseContext);

export type PlotRevealProps = {
  ready?: boolean;
  label?: string;
  annotate?: boolean;
  morph?: boolean;
  className?: string;
  children: ReactNode;
  onStageChange?: (stage: PlotStage) => void;
};

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const nextFrame = () => new Promise((r) => requestAnimationFrame(() => r(null)));

export const PlotReveal = ({ ready = true, label, annotate = true, morph = false, className, children, onStageChange }: PlotRevealProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<PlotStage>("measuring");
  const [phase, setPhase] = useState<PlotPhase>(morph ? "sketch" : "real");
  const [plot, setPlot] = useState<Plot | null>(null);
  const [target, setTarget] = useState<Plot | null>(null);
  const [drawn, setDrawn] = useState(false);
  const [morphed, setMorphed] = useState(!morph);
  const stageListener = useRef(onStageChange);

  useEffect(() => {
    stageListener.current = onStageChange;
  }, [onStageChange]);

  useEffect(() => {
    stageListener.current?.(stage);
  }, [stage]);

  const measureLabelled = useCallback(
    (root: HTMLElement) => {
      const measured = measure(root);
      return annotate ? measured : { ...measured, items: measured.items.map((it) => ({ ...it, label: "" })) };
    },
    [annotate],
  );

  useEffect(() => {
    let alive = true;
    (async () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        await nextFrame();
        if (!alive) return;
        setPhase("real");
        setStage("done");
        return;
      }
      await Promise.race([document.fonts.ready, wait(1200)]);
      await nextFrame();
      if (!alive || !rootRef.current) return;
      setPlot(measureLabelled(rootRef.current));
      setStage("plotting");
    })();
    return () => {
      alive = false;
    };
  }, [measureLabelled]);

  useLayoutEffect(() => {
    if (!morph || phase !== "real" || !plot || target || !rootRef.current) return;
    setTarget(measureLabelled(rootRef.current));
  }, [morph, phase, plot, target, measureLabelled]);

  const handleDrawn = useCallback(() => {
    setDrawn(true);
    if (!morphed) {
      setStage("morphing");
      setPhase("real");
    } else {
      setStage(ready ? "resolving" : "waiting");
    }
  }, [morphed, ready]);

  const handleMorphed = useCallback(() => {
    setMorphed(true);
    setStage(ready ? "resolving" : "waiting");
  }, [ready]);

  useEffect(() => {
    if (drawn && morphed && ready && stage === "waiting") {
      queueMicrotask(() => setStage("resolving"));
    }
  }, [drawn, morphed, ready, stage]);
  const handleDone = useCallback(() => setStage("done"), []);

  return (
    <div ref={rootRef} data-plot-state={stage} className={cn("plot-root relative isolate", className)}>
      <PhaseContext.Provider value={phase}>
        <div className="plot-content">{children}</div>
      </PhaseContext.Provider>
      {plot && stage !== "done" && (
        <PlotLayer
          plot={plot}
          target={target}
          label={label}
          ready={ready && morphed}
          morph={morph}
          onDrawn={handleDrawn}
          onMorphed={handleMorphed}
          onDone={handleDone}
        />
      )}
    </div>
  );
};
