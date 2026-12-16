"use client";

import { useState } from "react";
import { profile } from "@/lib/content";

export default function Marquee() {
  const items = [...profile.skills, ...profile.skills];
  const [paused, setPaused] = useState(false);

  return (
    <div
      className={`marquee${paused ? " is-paused" : ""}`}
      aria-hidden
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="marquee-track">
        {items.map((skill, i) => (
          <span key={`${skill}-${i}`}>{skill}</span>
        ))}
      </div>
    </div>
  );
}
