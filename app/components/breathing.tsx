import { useCallback, useEffect, useRef, useState } from "react";

// A breathing game. A ring grows for the in-breath and shrinks, slower, for the out-breath. Holding the circle (or
// the space bar) fills your own disc; letting go empties it. Keep the disc's edge on the ring and it warms up:
// that is breathing in rhythm. Six breaths, about a minute, then a score.
const INHALE = 4;
const EXHALE = 6;
const CYCLE = INHALE + EXHALE;
const BREATHS = 6;
const TOLERANCE = 0.12; // how far (as a share of a full breath) the disc may drift from the ring and still count
const R_MIN = 22;
const R_MAX = 46;

const ease = (t: number) => 0.5 - Math.cos(Math.PI * t) / 2;
const radius = (progress: number) => R_MIN + (R_MAX - R_MIN) * ease(progress);

type Mode = "idle" | "playing" | "done";

export function Breathing() {
  const [mode, setMode] = useState<Mode>("idle");
  const [inhaling, setInhaling] = useState(true);
  const [breath, setBreath] = useState(1);
  const [inRhythm, setInRhythm] = useState(false);
  const [score, setScore] = useState(0);
  const [holding, setHolding] = useState(false);

  const ring = useRef<SVGCircleElement>(null);
  const disc = useRef<SVGCircleElement>(null);
  const halo = useRef<SVGCircleElement>(null);
  const held = useRef(false);
  const circle = useRef<HTMLButtonElement>(null);
  const modeRef = useRef<Mode>("idle");

  const draw = (guide: number, own: number) => {
    ring.current?.setAttribute("r", String(radius(guide)));
    disc.current?.setAttribute("r", String(radius(own)));
    halo.current?.setAttribute("r", String(radius(own) + 3.5));
  };

  const start = useCallback(() => {
    modeRef.current = "playing";
    setMode("playing");
    setScore(0);
    setBreath(1);
    setInhaling(true);
  }, []);

  const press = () => {
    held.current = true;
    setHolding(true);
    if (modeRef.current !== "playing") start();
  };
  const release = () => {
    held.current = false;
    setHolding(false);
  };

  useEffect(() => {
    if (mode !== "playing") return;
    const t0 = performance.now();
    let last = t0;
    let own = 0;
    let synced = 0;
    let total = 0;
    let lastScoreAt = 0;
    let state = { inhaling: true, breath: 1, inRhythm: false };
    let frame = 0;

    const step = (now: number) => {
      const t = (now - t0) / 1000;
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;

      if (t >= CYCLE * BREATHS) {
        modeRef.current = "done";
        setScore(Math.round((synced / Math.max(total, 0.001)) * 100));
        setMode("done");
        setInRhythm(false);
        draw(0, 0);
        return;
      }

      const into = t % CYCLE;
      const inhale = into < INHALE;
      const guide = inhale ? into / INHALE : 1 - (into - INHALE) / EXHALE;
      own = Math.max(0, Math.min(1, own + (held.current ? dt / INHALE : -dt / EXHALE)));
      const ok = Math.abs(own - guide) < TOLERANCE;
      total += dt;
      if (ok) synced += dt;
      draw(guide, own);

      const next = { inhaling: inhale, breath: Math.floor(t / CYCLE) + 1, inRhythm: ok };
      if (next.inhaling !== state.inhaling) setInhaling(next.inhaling);
      if (next.breath !== state.breath) setBreath(next.breath);
      if (next.inRhythm !== state.inRhythm) setInRhythm(next.inRhythm);
      state = next;
      if (now - lastScoreAt > 250) {
        setScore(Math.round((synced / Math.max(total, 0.001)) * 100));
        lastScoreAt = now;
      }
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [mode]);

  // The space bar holds the circle whenever the circle is on screen, focused or not (Safari does not focus a
  // button on click), and never scrolls the page while it does. Typing in a field, or pressing space on another
  // button or link, keeps its usual meaning. Letting go of the window (another app, a call) lets go too.
  useEffect(() => {
    const el = circle.current;
    if (!el) return;
    let onScreen = false;
    const observer = new IntersectionObserver(([entry]) => (onScreen = entry.isIntersecting), { threshold: 0.6 });
    observer.observe(el);

    const ours = (event: KeyboardEvent) => {
      if (event.code !== "Space" || !onScreen) return false;
      const target = event.target as HTMLElement;
      return target === el || !target.closest("input, textarea, select, button, a, [contenteditable]");
    };
    const onDown = (event: KeyboardEvent) => {
      if (!ours(event)) return;
      event.preventDefault();
      if (!event.repeat) press();
    };
    const onUp = (event: KeyboardEvent) => {
      if (event.code !== "Space" || !held.current) return;
      event.preventDefault();
      release();
    };
    window.addEventListener("keydown", onDown);
    window.addEventListener("keyup", onUp);
    window.addEventListener("blur", release);
    return () => {
      observer.disconnect();
      window.removeEventListener("keydown", onDown);
      window.removeEventListener("keyup", onUp);
      window.removeEventListener("blur", release);
    };
  }, []);

  const stop = () => {
    modeRef.current = "idle";
    setMode("idle");
    setInRhythm(false);
    release();
    draw(0, 0);
  };

  const playing = mode === "playing";

  return (
    <div className="flex flex-col items-center">
      <button
        ref={circle}
        type="button"
        aria-pressed={holding}
        aria-label={playing ? (inhaling ? "Вдих: утримуйте" : "Видих: відпустіть") : "Натисніть і утримуйте, щоб почати"}
        onPointerDown={(event) => {
          event.preventDefault();
          event.currentTarget.setPointerCapture(event.pointerId);
          press();
        }}
        onPointerUp={release}
        onPointerCancel={release}
        onLostPointerCapture={release}
        onContextMenu={(event) => event.preventDefault()}
        className="relative size-[300px] cursor-pointer touch-none select-none rounded-full outline-offset-4 focus-visible:outline-primary/40 [-webkit-tap-highlight-color:transparent] [-webkit-touch-callout:none] sm:size-[360px]"
      >
        <svg viewBox="0 0 100 100" className="absolute inset-0 size-full" aria-hidden>
          <circle cx="50" cy="50" r={R_MAX + 2} fill="var(--surface)" />
          <circle cx="50" cy="50" r={R_MAX} fill="none" stroke="var(--border)" strokeWidth="0.6" strokeDasharray="0.6 2.2" strokeLinecap="round" />
          {/* A soft glow around the disc while it keeps time with the ring. */}
          <circle
            ref={halo}
            cx="50"
            cy="50"
            r={R_MIN + 3.5}
            className={`fill-primary transition-opacity duration-500 ${inRhythm ? "opacity-15" : "opacity-0"}`}
          />
          <circle
            ref={disc}
            cx="50"
            cy="50"
            r={R_MIN}
            className={`transition-[fill] duration-300 ${inRhythm ? "fill-primary" : "fill-[#f1dccd]"}`}
          />
          <circle
            ref={ring}
            cx="50"
            cy="50"
            r={R_MIN}
            fill="none"
            strokeWidth="1"
            className={`stroke-primary transition-opacity duration-300 ${playing ? (inRhythm ? "opacity-0" : "opacity-100") : "opacity-0"}`}
          />
        </svg>

        <span
          className={`absolute inset-0 flex flex-col items-center justify-center text-center transition-colors duration-300 ${inRhythm ? "text-on-primary" : "text-text"}`}
          aria-live="polite"
        >
          {playing ? (
            <>
              <span className="font-display text-3xl font-semibold sm:text-4xl">{inhaling ? "Вдих" : "Видих"}</span>
              <span className="mt-1 text-sm font-medium opacity-75">{inhaling ? "утримуйте" : "відпустіть"}</span>
            </>
          ) : mode === "done" ? (
            <>
              <span className="font-display text-5xl font-semibold">{score}%</span>
              <span className="mt-1 max-w-[9rem] text-sm font-medium leading-snug text-muted">часу в ритмі. Гарна робота 🤍</span>
            </>
          ) : (
            <>
              <span className="font-display text-xl font-semibold leading-tight">Натисніть</span>
              <span className="font-display text-xl font-semibold leading-tight">і тримайте</span>
            </>
          )}
        </span>
      </button>

      <div className="mt-8 flex w-full max-w-xs items-center gap-4">
        <ol className="flex gap-1.5" aria-label={`Подих ${breath} з ${BREATHS}`}>
          {Array.from({ length: BREATHS }, (_, i) => (
            <li
              key={i}
              className={`h-1.5 w-5 rounded-full transition-colors duration-500 ${
                mode === "done" || (playing && i < breath - 1) ? "bg-primary" : playing && i === breath - 1 ? "bg-primary/45" : "bg-border"
              }`}
            />
          ))}
        </ol>
        <p className="ml-auto text-sm font-medium text-muted">
          У ритмі <span className="text-text">{playing || mode === "done" ? `${score}%` : "0%"}</span>
        </p>
      </div>

      <p className="mt-6 h-10 max-w-xs text-center text-sm text-muted">
        {playing ? (
          <button type="button" onClick={stop} className="font-medium underline underline-offset-4 hover:text-text">
            Зупинити
          </button>
        ) : mode === "done" ? (
          "Натисніть на коло, щоб пройти ще раз"
        ) : (
          <>
            <span className="pointer-coarse:hidden">Або утримуйте </span>
            <kbd className="rounded-md bg-surface px-2 py-1 font-sans text-xs font-medium text-text pointer-coarse:hidden">пробіл</kbd>
            <span className="hidden pointer-coarse:inline">Торкніться кола й тримайте палець, поки рамка росте</span>
          </>
        )}
      </p>
    </div>
  );
}
