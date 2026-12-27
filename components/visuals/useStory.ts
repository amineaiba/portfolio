import { useEffect, useRef, useState } from "react";

// How long each step stays on screen. The progress line in visuals.css uses
// the same number (it gets it from ProjectVisual as --step-ms).
export const STEP_MS = 4600;

// Plays a picture's story, one time, in 3 steps.
//   step 0      = the opening frame, before the story starts
//   step 1 to 3 = the story. Step 3 is the result, and it stays on screen.
//
// The first render is always step 3. So visitors without JavaScript, and
// visitors who asked for less motion, see the finished picture.
export function useStory() {
  const ref = useRef<HTMLDivElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);
  const [step, setStep] = useState(3);
  const [playing, setPlaying] = useState(false);

  // On load: go back to the opening frame, then play when half of the picture
  // is on screen.
  useEffect(() => {
    if (!ref.current || lessMotion()) return;
    setStep(0);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setPlaying(true);
        observer.disconnect(); // only once
      },
      { threshold: 0.5 }
    );
    observer.observe(ref.current);
    observerRef.current = observer;
    return () => observer.disconnect();
  }, []);

  // While playing: wait, then go to the next step. Step 3 is the end.
  useEffect(() => {
    if (!playing || step === 3) return;
    const timer = setTimeout(() => setStep(step + 1), step === 0 ? 500 : STEP_MS);
    return () => clearTimeout(timer);
  }, [playing, step]);

  // A press on a step button. Step 1 plays the story again from the start.
  // Steps 2 and 3 jump there and stay.
  function goTo(target: number) {
    observerRef.current?.disconnect(); // the visitor chose: no autoplay later
    const replay = target === 1 && !lessMotion();
    setStep(replay ? 0 : target);
    setPlaying(replay);
  }

  return { ref, step, playing, goTo };
}

function lessMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
