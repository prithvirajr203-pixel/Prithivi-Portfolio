
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function CertificateModal({ cert, onClose }) {
  useEffect(() => {
    if (!cert) return;

    const onKey = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [cert, onClose]);

  return (
    <AnimatePresence>
      {cert && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`${cert.title} certificate preview`}
        >
          {/* Background overlay */}
          <motion.div
            className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.92 }}
            transition={{ duration: 0.3 }}
            className="relative max-w-2xl w-full"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close certificate preview"
              className="absolute -top-11 right-0 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-[#171717] text-gray-300 transition-colors hover:border-amber-400 hover:text-amber-400"
            >
              ✕
            </button>

            {/* Certificate image */}
            <img
              src={cert.image}
              alt={cert.title}
              className="h-auto w-full rounded-2xl border border-white/10 shadow-lg shadow-black/20"
            />

            {/* Certificate information */}
            <p className="text-center text-sm text-silver mt-4">
              {cert.title} — {cert.organization}
            </p>

            {/* Original PDF link */}
            {cert.certificateUrl && (
              <a
                href={cert.certificateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center text-sm text-gold mt-3 hover:underline"
              >
                View Original Certificate PDF →
              </a>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
