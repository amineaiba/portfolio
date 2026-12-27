"use client";

import { useRef, useState } from "react";
import type { Project } from "@/lib/projects";

// The screen recording on a project page, in a frame of the project's color.
// A big play button sits on the poster. It goes away when the video starts,
// then the browser's own controls are enough.
// preload="none": the file is only downloaded after a press on play.
export default function DemoVideo({
  demo,
  world,
  label,
}: {
  demo: NonNullable<Project["demo"]>;
  world: Project["visual"]; // picks the frame color (visuals/visuals.css)
  label: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  function play() {
    setStarted(true);
    videoRef.current?.play();
    videoRef.current?.focus(); // the button disappears: keep the keyboard here
  }

  return (
    <div className={`demo world-${world}`} dir="ltr">
      <div className="relative">
        <video
          ref={videoRef}
          src={demo.src}
          poster={demo.poster}
          width={demo.width}
          height={demo.height}
          controls={started}
          tabIndex={started ? 0 : -1}
          muted
          playsInline
          preload="none"
          aria-label={label}
          className="block h-auto w-full rounded-lg"
          style={{ aspectRatio: `${demo.width} / ${demo.height}` }}
        />
        {!started && (
          <button type="button" onClick={play} className="demo-play">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
              <path d="M6 3.5v17l14-8.5z" />
            </svg>
            <span dir="auto">{label}</span>
          </button>
        )}
      </div>
    </div>
  );
}
