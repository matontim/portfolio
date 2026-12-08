export interface Project {
  title: string;
  year: number;
  description: string;
  slug: string;
}

export const projects: Project[] = [
  {
    title: "Secure Genomics Pipeline",
    year: 2026,
    description:
      "Bioinformatics workflow using Python and R for quality control, normalization, PCA, and differential expression analysis.",
    slug: "secure-genomics-pipeline",
  },
  {
    title: "StudyDesk",
    year: 2026,
    description:
      "Full-stack productivity application currently in deployment, focused on API integration, frontend-backend communication, and user-centered design.",
    slug: "study-desk",
  },
  {
    title: "Homelab",
    year: 2026,
    description:
      "Segmented security lab on a single Proxmox host: OPNsense firewall, three VLANs, a honeypot, a log stack, and an enterprise network.",
    slug: "homelab",
  },
];