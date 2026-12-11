
import { motion } from "framer-motion";
import ProjectMedia from "./ProjectMedia.jsx";

export default function ClientProjectCard({ project, onOpenDetail }) {
  const projectLink = project.projectUrl || project.liveUrl;
  const projectTags = project.tags || project.technologies || [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -6 }}
      className="group grid overflow-hidden rounded-2xl border border-white/10 bg-[#111111] shadow-lg shadow-black/20 transition-all duration-300 hover:border-amber-400/60 md:grid-cols-2"
    >
      {/* Project preview image only */}
      <button
        type="button"
        onClick={() => onOpenDetail(project)}
        className="aspect-video md:aspect-auto text-left overflow-hidden"
        aria-label={`View details for ${project.title}`}
      >
        <div className="w-full h-full transition-transform duration-500 group-hover:scale-105">
          <ProjectMedia
            image={project.image}
            alt={project.title}
          />
        </div>
      </button>

      {/* Project information */}
      <div className="p-7 flex flex-col justify-center">
        <p className="text-[11px] tracking-[0.16em] text-gold mb-2">
          {project.category?.toUpperCase()}
        </p>

        <h3 className="font-display text-2xl md:text-3xl text-offwhite mb-2">
          {project.title}
        </h3>

        <p className="text-sm text-silver leading-relaxed mb-3">
          {project.description}
        </p>

        {project.role && (
          <p className="text-xs text-muted mb-5">
            {project.role}
          </p>
        )}

        <div className="flex flex-wrap gap-2 mb-6">
          {projectTags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/[0.07] bg-white/[0.035] px-2.5 py-1 text-[11px] text-gray-300"
            >
              {tag}
            </span>
          ))}
        </div>

        {project.metric && (
          <p className="text-xs text-muted mb-5">
            {project.metric}
          </p>
        )}

        {projectLink && (
          <a
            href={projectLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-silver-light hover:text-gold transition-colors w-fit"
          >
            {project.id === "instagram-ai-agent"
              ? "Visit Instagram Profile"
              : "View Live Project"}
            <span>→</span>
          </a>
        )}

        <button
          type="button"
          onClick={() => onOpenDetail(project)}
          className="text-left text-sm text-silver-light hover:text-gold mt-4 w-fit"
        >
          View Details →
        </button>
      </div>
    </motion.div>
  );
}
