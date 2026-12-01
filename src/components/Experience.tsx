"use client";

import { FadeIn, StaggerContainer, StaggerItem } from "./AnimatedSection";

type Experience = {
  role: string;
  company: string;
  type: string;
  period: string;
  description: string[];
};

type Education = {
  institution: string;
  degree: string;
  period: string;
};

type Certification = {
  name: string;
  issuer: string;
  year: string;
  image: string;
};

const experiences: Experience[] = [
  {
    role: "Team leader",
    company: "PT. Cita Boga Sejawat",
    type: "Full-time",
    period: "October 2026 - Now",
    description: [
      "Lead and coordinate operational staff team to ensure smooth daily operations.",
      "Manage team performance, task delegation, and workflow efficiency.",
      "Responsible for team communication and reporting to management.",
    ],
  },
  {
    role: "Research Intern",
    company: "BRIN (National Research and Innovation Agency)",
    type: "Internship",
    period: "February 2026 - July 2026",
    description: [
      "Conducted research at the Research Center for Data Science and Information, Knowledge Data and Engineering division.",
      "Assisted in data processing and analysis tasks supporting ongoing research projects.",
      "Collaborated with researchers to document and organize research findings.",
          ],
  },
  {
    role: "Various Part-time Jobs",
    company: "Multiple Companies",
    type: "Part-time",
    period: "2023 - 2026",
    description: [
      "Daily Worker (DW) - Lazada Logistics (Nov 2023)",
      "Counter Frontliner - Tropikana (Apr 2025)",
      "Production - Laukita Bersama (Mar 2026)",
    ],
  },
];

const typeColor: Record<string, string> = {
  Internship: "bg-purple-50 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300",
  "Full-time": "bg-blue-50 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300",
  "Part-time": "bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
};

function ExperienceCard({ exp, index }: { exp: Experience; index: number }) {
  const isEven = index % 2 === 0;
  const badge = typeColor[exp.type] ?? "bg-slate-100 text-slate-600";

function EducationCard({ edu }: { edu: Education }) {
  return (
    <div className="rounded-xl border p-6">
      <h3 className="font-bold">{edu.institution}</h3>
      <p>{edu.degree}</p>
      <p>{edu.period}</p>
    </div>
  );
}

  if (isEven) {
    return (
      <StaggerItem>
        <div className="relative flex flex-col md:flex-row gap-6 md:gap-10">
          <div className="absolute left-6 md:left-1/2 top-6 w-3 h-3 rounded-full bg-blue-500 border-2 border-white dark:border-slate-800 -translate-x-1.5 z-10" />
          <div className="hidden md:flex md:w-1/2 items-start pt-5 justify-end pr-10">
            <span className="text-sm font-medium text-slate-400 dark:text-slate-500">{exp.period}</span>
          </div>
          <div className="ml-14 md:ml-0 md:w-1/2 md:pl-10">
            <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow">
              <span className={"inline-block text-xs font-semibold px-3 py-1 rounded-full mb-3 " + badge}>{exp.type}</span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">{exp.role}</h3>
              <p className="text-blue-600 dark:text-blue-400 font-medium text-sm mb-1">{exp.company}</p>
              <p className="text-xs text-slate-400 dark:text-slate-500 mb-4 md:hidden">{exp.period}</p>
              <ul className="space-y-1.5">
                {exp.description.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </StaggerItem>
    );
  }

  return (
    <StaggerItem>
      <div className="relative flex flex-col md:flex-row-reverse gap-6 md:gap-10">
        <div className="absolute left-6 md:left-1/2 top-6 w-3 h-3 rounded-full bg-blue-500 border-2 border-white dark:border-slate-800 -translate-x-1.5 z-10" />
        <div className="hidden md:flex md:w-1/2 items-start pt-5 justify-start pl-10">
          <span className="text-sm font-medium text-slate-400 dark:text-slate-500">{exp.period}</span>
        </div>
        <div className="ml-14 md:ml-0 md:w-1/2 md:pr-10">
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow">
            <span className={"inline-block text-xs font-semibold px-3 py-1 rounded-full mb-3 " + badge}>{exp.type}</span>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">{exp.role}</h3>
            <p className="text-blue-600 dark:text-blue-400 font-medium text-sm mb-1">{exp.company}</p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mb-4 md:hidden">{exp.period}</p>
            <ul className="space-y-1.5">
              {exp.description.map((item, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </StaggerItem>
  );
}
    
function EducationCard({ edu }: { edu: Education }) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700">
      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
        {edu.institution}
      </h3>
      <p className="text-blue-600 dark:text-blue-400 font-medium text-sm">
        {edu.degree}
      </p>
      <p className="text-sm text-slate-400 mt-2">{edu.period}</p>
    </div>
  );
}
const educations: Education[] = [
  {
    institution: "Sultan Maulana Hasanuddin State Islamic University Banten",
    degree: "Bachelor of Informatics Engineering",
    period: "2023 - Present",
  },
    {
    institution: "State Islamic Senior High School 1 of Tangerang City",
    degree: "Natural Science",
    period: "2019 - 2022",
  },
];

const certifications: Certification[] = [
  {
    name: "Belajar Dasar Cloud dan Gen AI di AWS",
    issuer: "Dicoding",
    year: "2025",
    image: "/certifications/SC_ClouddanGenAI.png",
  },
  {
    name: "Belajar Back-End Pemula dengan JavaScript",
    issuer: "Dicoding",
    year: "2025",
    image: "/certifications/SC_BelajarBackendenganJS.png",
  },
  {
    name: "Belajar Dasar Pemrograman JavaScript",
    issuer: "Dicoding",
    year: "2025",
    image: "/certifications/SC_BelajarDasarPemrogramanJS.png",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-24 bg-slate-50 dark:bg-slate-800/50">
      <div className="max-w-4xl mx-auto px-6">
        <FadeIn className="mb-14 text-center">
          <p className="text-blue-600 dark:text-blue-400 font-semibold text-sm uppercase tracking-widest mb-2">
            Career
          </p>
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white">Work Experience</h2>
          <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            My professional experience, from internships to full-time employment, showcasing my growth and contributions in the tech industry.
          </p>
        </FadeIn>
        <StaggerContainer className="relative">
          <div className="absolute left-6 top-2 bottom-2 w-px bg-slate-200 dark:bg-slate-700 md:left-1/2" />
          <div className="space-y-10">
            {experiences.map((exp, index) => (
              <ExperienceCard key={index} exp={exp} index={index} />
            ))}
          </div>
        </StaggerContainer>
      </div>
        <div className="max-w-4xl mx-auto px-6 mt-16 text-center">
       <FadeIn className="mb-14 text-center">
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white">Education</h2>
          <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            Currently pursuing a Bachelor's degree in Informatics Engineering at the Faculty of Science and Technology,Sultan Maulana Hasanuddin State Islamic University Banten.
            </p>
        </FadeIn>
     <div className="max-w-4xl mx-auto px-6 mt-16">
  <StaggerContainer className="grid md:grid-cols-2 gap-8">
    {educations.map((edu, index) => (
      <EducationCard key={index} edu={edu} />
    ))}
  </StaggerContainer>
</div>
<div className="max-w-4xl mx-auto px-6 mt-16 text-center"></div>
     <FadeIn className="mb-10 text-center">
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white">Certifications</h2>
          <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            Courses and certifications I have completed
          </p>
        </FadeIn>

        <StaggerContainer className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
  {certifications.map((cert, i) => (
    <StaggerItem key={i}>
      <div
        className="bg-white dark:bg-slate-900 rounded-2xl overflow-hidden shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-md transition-shadow cursor-pointer group"
        onClick={() => window.open(cert.image, "_blank")}
      >
        <div className="aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800">
          <img
            src={cert.image}
            alt={cert.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-4">
          <p className="text-sm font-semibold text-slate-800 dark:text-white leading-snug">{cert.name}</p>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">{cert.issuer} - {cert.year}</p>
        </div>
      </div>
    </StaggerItem>
  ))}
</StaggerContainer>
        </div>
    </section>
  );
}

