import Image from "next/image";
import { socialLinks } from "./lib/config";

export default function Page() {
  return (
    <main className="main">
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

      <section className="panel tools">
        <div className="panel-header">
          <h2>LANGUAGES AND TOOLS</h2>
        </div>
        <div className="not-prose space-y-3">
          <div>
            <p className="font-bold mb-1">Bioinformatics Tools</p>
            <div className="pill-row">
              <span className="pill">Nextflow</span>
              <span className="pill">conda</span>
              <span className="pill">HPC</span>
              <span className="pill">FastQC</span>
              <span className="pill">MultiQC</span>
              <span className="pill">Trimmomatic</span>
              <span className="pill">Filtlong</span>
              <span className="pill">STAR</span>
              <span className="pill">Bowtie2</span>
              <span className="pill">SAMtools</span>
              <span className="pill">bedtools</span>
              <span className="pill">deepTools</span>
              <span className="pill">HOMER</span>
              <span className="pill">VERSE</span>
              <span className="pill">DESeq2</span>
              <span className="pill">edgeR</span>
              <span className="pill">Seurat</span>
              <span className="pill">fgsea</span>
              <span className="pill">Flye</span>
              <span className="pill">Pilon</span>
              <span className="pill">QUAST</span>
              <span className="pill">BUSCO</span>
              <span className="pill">Prokka</span>
              <span className="pill">BLAST</span>
              <span className="pill">HMMER</span>
              <span className="pill">Clustal</span>
              <span className="pill">PyMOL</span>
            </div>
          </div>
          <div>
            <p className="font-bold mb-1">Programming & Data Science</p>
            <div className="pill-row">
              <span className="pill">Python</span>
              <span className="pill">pandas</span>
              <span className="pill">NumPy</span>
              <span className="pill">scipy</span>
              <span className="pill">scikit-learn</span>
              <span className="pill">statsmodels</span>
              <span className="pill">Matplotlib</span>
              <span className="pill">R</span>
              <span className="pill">ggplot2</span>
              <span className="pill">dplyr</span>
              <span className="pill">tidyr</span>
              <span className="pill">Jupyter Notebooks</span>
              <span className="pill">MATLAB</span>
              <span className="pill">Agentic Coding</span>
            </div>
          </div>
          <div>
            <p className="font-bold mb-1">Web Development</p>
            <div className="pill-row">
              <span className="pill">HTML</span>
              <span className="pill">CSS</span>
              <span className="pill">JavaScript</span>
              <span className="pill">TypeScript</span>
              <span className="pill">Next.js</span>
              <span className="pill">Tailwind CSS</span>
              <span className="pill">Vercel</span>
            </div>
          </div>
          <div>
            <p className="font-bold mb-1">Infrastructure & Security</p>
            <div className="pill-row">
              <span className="pill">Proxmox VE</span>
              <span className="pill">Linux/Unix</span>
              <span className="pill">Bash</span>
              <span className="pill">SSH</span>
              <span className="pill">tmux</span>
              <span className="pill">TCP/IP</span>
              <span className="pill">DNS/DHCP</span>
              <span className="pill">Docker</span>
              <span className="pill">Git</span>
            </div>
          </div>
          <div>
            <p className="font-bold mb-1">Other</p>
            <div className="pill-row">
              <span className="pill">LaTeX</span>
            </div>
          </div>
        </div>
      </section>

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
