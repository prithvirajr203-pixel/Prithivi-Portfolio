
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function ClientProjectDetail({ project, onClose }) {
  const projectLink = project?.projectUrl || project?.liveUrl;
  const projectTags = project?.technologies || project?.tags || [];
  const projectVideo = project?.video;

  useEffect(() => {
    if (!project) return;

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  useEffect(() => {
    if (project) {
      console.log("PROJECT VIDEO DEBUG:", {
        title: project.title,
        video: project.video,
      });
    }
  }, [project]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          <motion.div
            className="absolute inset-0 bg-black/85 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3 }}
            className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-[#111111] shadow-lg shadow-black/20"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#171717] text-gray-300 transition-colors hover:border-amber-400 hover:text-amber-400"
            >
              ✕
            </button>

            {/* VIDEO OR IMAGE */}
            <div className="aspect-video bg-black overflow-hidden">
              {projectVideo ? (
                <video
                  key={projectVideo}
                  src={projectVideo}
                  className="w-full h-full object-cover"
                  controls
                  playsInline
                  preload="metadata"
                  onLoadedMetadata={() =>
                    console.log("Project video loaded successfully")
                  }
                  onError={(e) =>
                    console.error(
                      "VIDEO LOAD ERROR:",
                      projectVideo,
                      e.currentTarget.error
                    )
                  }
                >
                  Your browser does not support video playback.
                </video>
              ) : project.image ? (
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted">
                  No project media available
                </div>
              )}
            </div>

            {/* PROJECT INFORMATION */}
            <div className="p-7">
              <p className="text-[11px] tracking-[0.16em] text-gold mb-2">
                {project.category?.toUpperCase()}
              </p>

              <h3 className="font-display text-3xl text-offwhite mb-2">
                {project.title}
              </h3>

              <p className="text-sm text-muted mb-4">
                {project.role}
              </p>

              <p className="text-silver leading-relaxed mb-6">
                {project.description}
              </p>

              {project.metric && (
                <p className="border-l-2 border-gold pl-4 text-silver mb-6">
                  {project.metric}
                </p>
              )}

              <p className="text-xs tracking-[0.16em] text-muted mb-4">
                TECHNOLOGIES
              </p>

              <div className="flex flex-wrap gap-2 mb-7">
                {projectTags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/[0.07] bg-white/[0.035] px-3 py-2 text-xs text-gray-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {projectLink && (
                <a
                  href={projectLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-amber-400 px-6 py-3 text-sm font-medium text-black transition-all hover:bg-[#F5C542] hover:shadow-lg hover:shadow-black/20"
                >
                  {project.id === "instagram-ai-agent"
                    ? "Visit OMNERA Instagram Profile"
                    : "View Live Project"}
                  <span>↗</span>
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
