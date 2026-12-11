import Image from "next/image";
import Link from "next/link";
import { socialLinks } from "./lib/config";
import SkillsExplorer from "./components/skills-explorer";
import { toolCount } from "./lib/skills";

export default function Page() {
  return (
    <main className="main">
      <section className="hero-collage">
        <div className="hero-collage-frame">
          <Image
            src="/hero-collage.jpg"
            alt="Collage of a brass microscope, DNA helix, autumn leaf, astrolabe and circuit board"
            width={900}
            height={900}
            unoptimized
            priority
          />
        </div>
        <div className="hero-collage-text">
          <h1 className="hero-display">A Scientist&apos;s Almanac</h1>
          <div className="hero-kicker">Over {toolCount} Tools &middot; Software Engineering &middot; Bioinformatics</div>
          <p>
            Explore Madeline Matonti&apos;s portfolio: clinical chemistry, reproducible
            bioinformatics pipelines, full-stack web tools, and a network security homelab.
          </p>
          <div className="hero-placards">
            <Link href="#tools" className="hero-placard">Browse Skills</Link>
            <Link href="/projects" className="hero-placard">View Projects</Link>
            <Link href="/blog" className="hero-placard">Read the Blog</Link>
          </div>
        </div>
      </section>

      <section className="panel profile">
        <div className="panel-header">
          <h2>PROFILE</h2>
        </div>
        <div className="profile-body">
        <Image
          src="/profile.png"
          alt="Profile photo"
          className="profile-photo"
          style={{ aspectRatio: '1/1' }}
          unoptimized
          width={160}
          height={160}
          priority
        />
      <div className="profile-text">
      <h3 className="prose text-2xl tracking-tight font-bold mb-2">Madeline Matonti, C(ASCP)<sup>CM</sup></h3>
      <p className="role text-sm">Medical Laboratory Scientist at Massachusetts General Hospital</p>
      <p className="role text-sm">Bioinformatics Intern in the Balaj Lab at the Mass General Brigham Dept. of Neurosurgery</p>
      <p className="role text-sm mb-2">M.S. Bioinformatics Student at Boston University</p>
      <hr className="panel-divider" />
      <div className="prose max-w-none bio">
        <p>Hi, I'm Madeline, but you can call me Del. I am a Bioinformatics Master's student and intern with experience in machine learning, workflow automation, and software development. Through research experience, coursework, and independent projects, I build reproducible computational workflows and software tools for biological data analysis.</p>
        <p>I am particularly interested in combining bioinformatics with full-stack web development to create user-friendly tools for data visualization, analysis, and scientific collaboration. I also enjoy the infrastructure side of computing, and I am building a virtualization and network security homelab. My long-term interests include multi-omics data integration, machine learning, drug discovery, and building software that lowers barriers to computational research.</p>
      </div>
      </div>
      </div>
      </section>

      <section className="panel education">
        <div className="panel-header">
          <h2>EDUCATION</h2>
        </div>
        <ul>
          <li className="flex flex-col">
            <span className="font-bold text-sm">
              M.S. Bioinformatics | Boston University
            </span>
            <span className="text-[var(--color-muted)] text-xs">
              Expected 2027
            </span>
          </li>
          <hr className="panel-divider" />
          <li className="flex flex-col">
            <span className="font-bold text-sm">
              B.A. Biochemistry and Molecular Biology | Boston University
            </span>
            <span className="text-[var(--color-muted)] text-xs">
              2024
            </span>
          </li>
        </ul>
      </section>

      <section className="panel certs">
        <div className="panel-header">
          <h2>LICENSES AND CERTIFICATIONS</h2>
        </div>
        <div className="not-prose space-y-3">
          <img width="100" height="100" alt="c-ascp-scientist-in-chemistry" src="https://github.com/user-attachments/assets/4ccde033-1a93-4e97-9ff8-8a62d2be002c" />
          <p className="font-bold mb-1 text-sm">Scientist in Chemistry, C(ASCP)<sup>CM</sup></p>
          <p className="text-[var(--color-muted)] text-xs mb-1">ASCP Board of Certification</p>
          <p className="text-[var(--color-muted)] text-xs">Issued: [May 2026] – Expires: [May 2029]</p>
        </div>
      </section>

      <SkillsExplorer />


      <section className="panel contact">
        <div className="panel-header">
          <h2>CONTACT</h2>
        </div>
        <ul className="flex flex-row gap-4 justify-center">
          <li>
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-button">GitHub
            </a>
          </li>
          <li>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="nav-button">LinkedIn
            </a>
          </li>
          <li>
            <a
              href={socialLinks.email}
              className="nav-button">Email
            </a>
          </li>
        </ul>
      </section>
  </main>
  );
}
