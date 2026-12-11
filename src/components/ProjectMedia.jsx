
import { useEffect, useState } from "react";

export default function ProjectMedia({
  image,
  images = [],
  video,
  alt = "",
  showVideo = false,
}) {
  const [videoError, setVideoError] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  const imageList = [
    ...(image ? [image] : []),
    ...images,
  ].filter(Boolean);

  const uniqueImages = [...new Set(imageList)];

  useEffect(() => {
    setCurrentImage(0);
    setImageError(false);
    setVideoError(false);
  }, [image, video]);

  // Automatic image slideshow
  useEffect(() => {
    if (showVideo && video && !videoError) return;
    if (uniqueImages.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentImage((previous) =>
        (previous + 1) % uniqueImages.length
      );
    }, 3000);

    return () => clearInterval(timer);
  }, [showVideo, video, videoError, uniqueImages.length]);

  // Show video only in project details
  if (showVideo && video && !videoError) {
    return (
      <video
        src={video}
        className="w-full h-full object-cover"
        controls
        playsInline
        preload="metadata"
        onError={() => {
          console.error("Project video failed to load:", video);
          setVideoError(true);
        }}
      />
    );
  }

  // Show project images
  if (uniqueImages.length > 0 && !imageError) {
    const activeImage = uniqueImages[currentImage];

    return (
      <div className="relative w-full h-full overflow-hidden bg-black">
        <img
          key={activeImage}
          src={activeImage}
          alt={alt}
          className="w-full h-full object-cover transition-opacity duration-700"
          loading="lazy"
          onError={() => {
            console.error("Project image failed to load:", activeImage);
            setImageError(true);
          }}
        />

        {uniqueImages.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
            {uniqueImages.map((_, index) => (
              <span
                key={index}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === currentImage
                    ? "w-6 bg-gold"
                    : "w-1.5 bg-white/50"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="w-full h-full flex items-center justify-center bg-[#080808]">
      <span className="text-xs tracking-widest text-muted">
        PROJECT MEDIA
      </span>
    </div>
  );
}
