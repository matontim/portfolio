import Link from "next/link";

const CARDS = [
  {
    href: "/projects/homelab-logs",
    src: "/projects/homelab/vlan-10.jpg",
    alt: "VLAN 10, Services: ELK / Wazuh, Collab, Dashboard, and Tailscale. Project: Logs (planned). Opens the Logs page.",
  },
  {
    href: "/projects/homelab-honeypot",
    src: "/projects/homelab/vlan-20.jpg",
    alt: "VLAN 20, Attack: Kali, Metasploit, and Practice Cowrie. Project: Honeypot (planned). Opens the Honeypot page.",
  },
  {
    href: "/projects/homelab-enterprise",
    src: "/projects/homelab/vlan-30.jpg",
    alt: "VLAN 30, Enterprise: hosts to be decided. Project: Enterprise network (under construction). Opens the Enterprise page.",
  },
];

export function VlanLayout() {
  return (
    <div className="vlan-card-list">
      {CARDS.map((c) => (
        <Link key={c.href} href={c.href} className="vlan-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={c.src} alt={c.alt} />
        </Link>
      ))}
    </div>
  );
}
