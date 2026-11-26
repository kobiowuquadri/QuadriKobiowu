import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { projects } from '../../data/projectsData';
import { ProjectCard } from '../../components/Projects/Projects';

const filters = [
  "All",
  "Backend",
  "Mobile",
  "Websites",
  "Full Software",
  "Education"
];

const getProjectGroups = (project) => {
  const tech = project.technologies.join(" ").toLowerCase();
  const role = project.role.toLowerCase();
  const title = project.title.toLowerCase();
  const category = (project.category || "").toLowerCase();
  const groups = ["All"];

  if (category.includes("backend") || role.includes("backend") || tech.includes("node") || tech.includes("express")) {
    groups.push("Backend");
  }

  if (
    category.includes("mobile") ||
    role.includes("mobile") ||
    Boolean(project.appStoreLink) ||
    Boolean(project.playStoreLink) ||
    tech.includes("react native") ||
    tech.includes("flutter") ||
    tech.includes("expo")
  ) {
    groups.push("Mobile");
  }

  if (
    category.includes("website") ||
    category.includes("web platform") ||
    role.includes("frontend") ||
    role.includes("website") ||
    tech.includes("html") ||
    tech.includes("css") ||
    title.includes("website")
  ) {
    groups.push("Websites");
  }

  if (project.contributions?.some((item) => item.toLowerCase().includes("entire software") || item.toLowerCase().includes("entire product"))) {
    groups.push("Full Software");
  }

  if (category.includes("community") || role.includes("instructor") || tech.includes("education") || title.includes("kodelift")) {
    groups.push("Education");
  }

  return groups;
};

const ProjectsPage = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => getProjectGroups(project).includes(activeFilter));
  }, [activeFilter]);

  return (
    <main className="min-h-screen bg-primary-bg text-primary-text pb-20">
      <section className="shell pt-16">
        <motion.div
          className="mb-10 max-w-4xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="eyebrow mb-4"><span className="eyebrow-line" />Portfolio</p>
          <h1 className="mb-5 text-5xl font-semibold tracking-tighter md:text-7xl">Projects<span className="text-accent">.</span></h1>
          <p className="max-w-2xl text-base leading-relaxed text-secondary-text sm:text-lg">
            A broader look at products, platforms, mobile apps, backend systems,
            websites, and community work I have built or contributed to.
          </p>
        </motion.div>

        <div className="mb-10 flex flex-wrap gap-3" role="group" aria-label="Filter projects">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full border px-4 py-2 text-sm font-mono transition-colors duration-300 ${
                activeFilter === filter
                  ? "border-accent bg-accent text-primary-bg"
                  : "border-border-color bg-secondary-bg text-secondary-text hover:border-accent hover:text-accent"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="project-grid">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </main>
  );
};

export default ProjectsPage;
