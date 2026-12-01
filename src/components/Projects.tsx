import { FadeIn, StaggerContainer, StaggerItem } from "@/components/AnimatedSection";

type Project = {
  title: string;
  description: string;
  tags: string[];
  demoUrl?: string;
  repoUrl?: string;
};

const projects: Project[] = [
  {
    title: "Job Recommendation System",
    description:
      "This project addresses the gap within a specific study program at a prominent university; the system functions by analyzing the alignment between the curriculum and job vacancies.",
    tags: ["Next.js", "TypeScript", "Tailwind ","Python"],
    demoUrl: "https://demo.example.com",
    repoUrl: "https://github.com/jaluabror/XAI_Sistem_Rekomendasi_Pekerjaan",
  },
  {
    title: "Personal Finance Tracker",
    description:
      "Personal Finance Tracker is a personal finance management app designed to help you track and manage your financial activities. With a simple dashboard and well organized features, you can monitor your financial situation and understand where your money is going.",
    tags: ["React", "Node.js", "Socket.io", "PostgreSQL"],
    demoUrl: "https://personal-finance-tracker-jyougen.vercel.app/login",
    repoUrl: "https://github.com/jaluabror/Personal_Finance_Tracker",
  },
  // {
  //   title: "API Gateway Service",
  //   description:
  //     "Microservices API gateway with rate limiting, JWT auth, logging, and service discovery built on Express.",
  //   tags: ["Node.js", "Express", "Docker", "Redis"],
  //   repoUrl: "https://github.com/yourusername/api-gateway",
  // },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-white dark:bg-slate-900">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn className="mb-14 text-center">
        <div className="mb-14 text-center">
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-widest mb-2">
            Portfolio
          </p>
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white">Featured Projects</h2>
          <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            A selection of projects I've built from side projects to production apps.
          </p>
        </div></FadeIn>
        
        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center lg:justify-items-stretch">
          {projects.map((project) => (
            <StaggerItem key={project.title}>
              <div
                key={project.title}
                className="flex flex-col border border-slate-100 dark:border-slate-700 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow bg-white dark:bg-slate-900"
              >
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{project.title}</h3>
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed flex-1 mb-5">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tags.map((tag) => (
                  <span
                    key={tag}className="text-xs font-medium px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300"
                    
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex gap-4 mt-auto">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-blue-600 hover:underline"
                  >
                    Live Demo 
                  </a>
                )}
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white"
                    >
                      GitHub 
                    </a>
                  )}
              </div>
            </div>
          </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}