
import { useState } from "react";
import { motion } from "framer-motion";
import { projects } from "../data/projects.js";
import ProjectCard from "./ProjectCard.jsx";
import ClientProjectDetail from "./ClientProjectDetail.jsx";

export default function ProjectCommandCenter() {
  const [selected, setSelected] = useState(null);

  return (
    <section
      id="projects"
      className="relative border-t border-line py-24"
    >
      <div className="section-max container-px">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="max-w-xl mb-14"
        >
          <p className="text-xs tracking-[0.2em] text-gold mb-3">
            PROJECTS
          </p>

          <h2 className="font-display text-4xl font-bold tracking-tight text-offwhite md:text-5xl">
            <span className="text-amber-400">AI systems</span> I have built
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              onSelect={setSelected}
              index={i}
            />
          ))}
        </div>
      </div>

      <ClientProjectDetail
        project={selected}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}
