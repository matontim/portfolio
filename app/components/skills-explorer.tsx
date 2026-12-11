"use client";

import Image from "next/image";
import { useState } from "react";
import { skillGroups as groups } from "../lib/skills";


// Callout pins sit on the diagram by percentage so they scale with the image.
const pins = [
  {
    label: "Lab & Bioinformatics",
    groups: ["Wet Lab", "Bioinformatics Tools"],
    style: { top: "17%", left: "5%" },
  },
  {
    label: "Full Stack Software Engineering",
    groups: ["Full Stack Software Engineering"],
    style: { top: "6%", left: "30%" },
  },
  {
    label: "Programming and Data Science",
    groups: ["Programming & Data Science"],
    style: { top: "89%", left: "22%" },
  },
  {
    label: "Proxmox & Homelab",
    groups: ["Infrastructure & Security"],
    style: { top: "12%", right: "3%" },
  },
] as const;

export default function SkillsExplorer() {
  const [active, setActive] = useState<string | null>(null);
  const toggle = (label: string) =>
    setActive((cur) => (cur === label ? null : label));
  const activePin = pins.find((p) => p.label === active);
  const visible = activePin
    ? groups.filter((g) => (activePin.groups as readonly string[]).includes(g.name))
    : groups;

  return (
    <>
      <section className="panel diagram">
        <div className="panel-header">
          <h2>THE WORKSTATION</h2>
        </div>
        <div className="not-prose">
          <p className="kicker diagram-hint">
            Click a label to filter the skills below
          </p>
          <div className="diagram-stage">
            <Image
              src="/workstation-diagram.jpg"
              alt="Illustration of a laboratory microscope beside a desktop computer workstation"
              width={1152}
              height={863}
              unoptimized
            />
            {pins.map((p) => (
              <button
                key={p.label}
                type="button"
                className={`callout-pin${active === p.label ? " active" : ""}`}
                style={p.style}
                aria-pressed={active === p.label}
                onClick={() => toggle(p.label)}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="panel tools" id="tools">
        <div className="panel-header">
          <h2>LANGUAGES AND TOOLS</h2>
          {active && (
            <button
              type="button"
              className="callout-pin clear-filter"
              onClick={() => setActive(null)}
            >
              Show all ✕
            </button>
          )}
        </div>
        <div className="not-prose space-y-3">
          {visible.map((g) => (
            <div key={g.name}>
              <p className="font-bold mb-1">{g.name}</p>
              <div className="pill-row">
                {g.pills.map((p) => (
                  <span key={p} className="pill">{p}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
