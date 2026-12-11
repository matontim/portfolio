export const skillGroups = [
  {
    "name": "Programming & Data Science",
    "pills": [
      "Python",
      "pandas",
      "NumPy",
      "scipy",
      "scikit-learn",
      "statsmodels",
      "Matplotlib",
      "R",
      "ggplot2",
      "dplyr",
      "tidyr",
      "Jupyter Notebooks",
      "MATLAB",
      "Agentic Coding"
    ]
  },
  {
    "name": "Full Stack Software Engineering",
    "pills": [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "Next.js",
      "Tailwind CSS",
      "Vercel"
    ]
  },
  {
    "name": "Infrastructure & Security",
    "pills": [
      "Proxmox VE",
      "Linux/Unix",
      "Bash",
      "SSH",
      "tmux",
      "TCP/IP",
      "DNS/DHCP",
      "Docker",
      "Git"
    ]
  },
  {
    "name": "Bioinformatics Tools",
    "pills": [
      "Nextflow",
      "conda",
      "HPC",
      "FastQC",
      "MultiQC",
      "Trimmomatic",
      "Filtlong",
      "STAR",
      "Bowtie2",
      "SAMtools",
      "bedtools",
      "deepTools",
      "HOMER",
      "VERSE",
      "DESeq2",
      "edgeR",
      "Seurat",
      "fgsea",
      "Flye",
      "Pilon",
      "QUAST",
      "BUSCO",
      "Prokka",
      "BLAST",
      "HMMER",
      "Clustal",
      "PyMOL"
    ]
  },
  {
    "name": "Wet Lab",
    "pills": [
      "LIMS",
      "Clinical Chemistry Analyzers"
    ]
  },
  {
    "name": "Other",
    "pills": [
      "LaTeX"
    ]
  }
] as const;

export const toolCount = skillGroups.reduce((n, g) => n + g.pills.length, 0);
