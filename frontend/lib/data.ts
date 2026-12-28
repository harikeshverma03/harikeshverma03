export const SCHOLAR_URL = "https://scholar.google.com/citations?user=O2O9ogUAAAAJ&hl=en";

// Source: Google Scholar profile (snapshot). Update when the profile changes.
export const scholarStats = { citations: 46, hIndex: 3, i10Index: 2 };

export type Publication = {
  title: string;
  authors: string;
  venue: string;
  year: number;
  citations: number;
  summary: string;
  tags: string[];
};

export const publications: Publication[] = [
  {
    title: "A machine learning-based image classification of silicon solar cells",
    authors: "H. Verma, S.V. Siruvuri, P.R. Budarapu",
    venue: "International Journal of Hydromechatronics, 7(1), 49–66",
    year: 2024,
    citations: 22,
    summary:
      "Machine-learning image classification applied to silicon solar cells to identify cell condition and defects from images.",
    tags: ["Machine Learning", "Computer Vision", "Solar Cells"],
  },
  {
    title: "Fracture strength of Graphene at high temperatures: data driven investigations supported by MD and analytical approaches",
    authors: "S. Varma Siruvuri, H. Verma, B. Javvaji, P.R. Budarapu",
    venue: "International Journal of Mechanics and Materials in Design, 18(4), 743–767",
    year: 2022,
    citations: 18,
    summary:
      "A data-driven study of graphene fracture strength at high temperatures, supported by molecular dynamics simulations and analytical models.",
    tags: ["Data-driven", "Molecular Dynamics", "Materials"],
  },
  {
    title: "Deep learning-based optimization of piezoelectric vibration energy harvesters",
    authors: "A.M. Menon, T.R. Kopparthi, P. Omprakash, H. Verma, A. Haldar, et al.",
    venue: "AIAA SCITECH 2022 Forum, paper 2142",
    year: 2022,
    citations: 6,
    summary:
      "Deep learning used to optimise the design of piezoelectric vibration energy harvesters.",
    tags: ["Deep Learning", "Optimization", "Energy Harvesting"],
  },
];

export type Project = {
  title: string;
  description: string;
  tags: string[];
  href?: string;
  kind: "Research" | "Engineering";
};

export const projects: Project[] = [
  ...publications.map<Project>((p) => ({
    title: p.title,
    description: p.summary,
    tags: p.tags,
    href: SCHOLAR_URL,
    kind: "Research",
  })),
  {
    title: "Personal site & home-lab platform",
    description:
      "This site: a Next.js frontend with a Go backend exposing live system metrics, served through nginx and shipped as multi-arch Docker images with CI deployment.",
    tags: ["Next.js", "Go", "Docker", "nginx", "CI/CD"],
    href: "https://github.com/harikeshverma03/",
    kind: "Engineering",
  },
];
