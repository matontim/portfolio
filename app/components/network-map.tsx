"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

type NodeDef = {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  tone: "navy" | "teal" | "rust";
  desc: string;
  href?: string;
};

const NODES: NodeDef[] = [
  { id: "internet", x: 20, y: 30, w: 120, h: 64, title: "Internet", tone: "navy",
    desc: "The public internet. Nothing reaches the lab without passing the gateway and the firewall." },
  { id: "gateway", x: 230, y: 30, w: 150, h: 64, title: "ISP Gateway", sub: "ISP edge", tone: "navy",
    desc: "The only device facing the internet. Everything behind it is the lab." },
  { id: "host", x: 480, y: 30, w: 150, h: 64, title: "Proxmox host", sub: "hypervisor", tone: "navy",
    desc: "Runs the firewall and every lab VM. It connects to the gateway over a USB Ethernet adapter." },
  { id: "firewall", x: 720, y: 30, w: 160, h: 64, title: "OPNsense", sub: "firewall VM", tone: "rust",
    desc: "The single point where rules between the home network, the internet, and the lab are enforced." },
  { id: "vmbr0", x: 455, y: 150, w: 200, h: 56, title: "vmbr0", sub: "home-side bridge, host mgmt", tone: "teal",
    desc: "A bridge used only for managing the Proxmox host, kept separate from the lab VLANs." },
  { id: "vmbr1", x: 230, y: 250, w: 650, h: 46, title: "vmbr1 · VLAN-aware virtual trunk", tone: "teal",
    desc: "An internal trunk. VMs are tagged onto VLAN 10, 20, or 30 when they attach to it." },
  { id: "v10", x: 230, y: 340, w: 190, h: 64, title: "VLAN 10", sub: "Services", tone: "navy",
    href: "/projects/homelab-logs",
    desc: "ELK / Wazuh, Collab, Dashboard, Tailscale. Click to open the Logs project." },
  { id: "v20", x: 460, y: 340, w: 190, h: 64, title: "VLAN 20", sub: "Attack", tone: "rust",
    href: "/projects/homelab-honeypot",
    desc: "Kali, Metasploit, and a practice honeypot. Click to open the Honeypot project." },
  { id: "v30", x: 690, y: 340, w: 190, h: 64, title: "VLAN 30", sub: "Enterprise", tone: "teal",
    href: "/projects/homelab-enterprise",
    desc: "Still being designed. Click to open the Enterprise page." },
];

const LINES: { d: string; label?: { x: number; y: number; t: string }; arrow?: boolean }[] = [
  { d: "M140 62 L228 62", arrow: true },
  { d: "M380 62 L478 62", arrow: true, label: { x: 429, y: 52, t: "USB Ethernet" } },
  { d: "M630 62 L718 62", arrow: true },
  { d: "M555 94 L555 148" },
  { d: "M800 94 L800 248", arrow: true },
  { d: "M325 296 L325 338", arrow: true },
  { d: "M555 296 L555 338", arrow: true },
  { d: "M785 296 L785 338", arrow: true },
];

export function NetworkMap() {
  const router = useRouter();
  const [active, setActive] = useState<string | null>(null);
  const current = NODES.find((n) => n.id === active);

  const nodeBody = (n: NodeDef) => (
    <>
      <rect x={n.x} y={n.y} width={n.w} height={n.h} className={`nm-box nm-${n.tone}`} />
      <text x={n.x + n.w / 2} y={n.y + n.h / 2 + (n.sub ? -4 : 5)} textAnchor="middle" className={`nm-title nm-t-${n.tone}`}>
        {n.title}
      </text>
      {n.sub && (
        <text x={n.x + n.w / 2} y={n.y + n.h / 2 + 15} textAnchor="middle" className="nm-sub">
          {n.sub}
        </text>
      )}
    </>
  );

  return (
    <div className="netmap">
      <svg viewBox="0 0 900 430" role="group" aria-label="Interactive network diagram. The three VLAN boxes link to their project pages.">
        <defs>
          <marker id="nm-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" className="nm-arrowhead" />
          </marker>
        </defs>
        {LINES.map((l, i) => (
          <g key={i}>
            <path d={l.d} className="nm-line" markerEnd={l.arrow ? "url(#nm-arrow)" : undefined} />
            {l.label && (
              <text x={l.label.x} y={l.label.y} textAnchor="middle" className="nm-label">
                {l.label.t}
              </text>
            )}
          </g>
        ))}
        {NODES.map((n) => {
          const handlers = {
            onMouseEnter: () => setActive(n.id),
            onMouseLeave: () => setActive(null),
            onFocus: () => setActive(n.id),
            onBlur: () => setActive(null),
          };
          if (n.href) {
            const href = n.href;
            return (
              <a
                key={n.id}
                href={href}
                className={`nm-node nm-link ${active === n.id ? "is-active" : ""}`}
                aria-label={`${n.title}, ${n.sub}. Open the project page.`}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                  e.preventDefault();
                  router.push(href);
                }}
                {...handlers}
              >
                {nodeBody(n)}
              </a>
            );
          }
          return (
            <g
              key={n.id}
              tabIndex={0}
              className={`nm-node ${active === n.id ? "is-active" : ""}`}
              aria-label={`${n.title}. ${n.desc}`}
              {...handlers}
            >
              {nodeBody(n)}
            </g>
          );
        })}
      </svg>
      <p className="nm-info" aria-live="polite">
        {current ? (
          <>
            <strong>{current.title}.</strong> {current.desc}
          </>
        ) : (
          <>Hover or tab to a box for details. The three VLAN boxes are links to their project pages.</>
        )}
      </p>
    </div>
  );
}
