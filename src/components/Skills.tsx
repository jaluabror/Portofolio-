import { FadeIn, StaggerContainer, StaggerItem } from "@/components/AnimatedSection";

const skillGroups = [
  {
    category: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML/CSS"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express", "PostgreSQL", "Prisma", "REST API"],
  },
  {
    category: "DevOps & Tools",
    skills: ["Git", "Docker", "Vercel", "Linux", "CI/CD"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-6xl mx-auto px-6">
        <FadeIn className="mb-14 text-center">
        {/* Header */}
        <div className="mb-14 text-center">
          <p className="text-blue-600 font-semibold text-sm uppercase tracking-widest mb-2">
            What I Work With
          </p>
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white">Tech Stack</h2>
          <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            Technologies and tools I use to build full-stack applications.
          </p>
        </div>
        </FadeIn>
        <StaggerContainer className="grid md:grid-cols-3 gap-8">
          {skillGroups.map((group) => (
            <StaggerItem key={group.category}>
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-5 pb-3 border-b border-slate-100 dark:border-slate-700">{group.category}</h3>
                <ul className="space-y-3">
                  {group.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                      <span className="w-2 h-2 rounded-full bg-blue-500 flex-shrink-0" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}