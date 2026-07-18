import { useState } from "react";
import styles from "./Gallery.module.css";

interface GalleryProps {
  images: string[];
  alt: string;
}

export function Gallery({ images, alt }: GalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (images.length === 0) {
    return <div className={styles.placeholder}>No photos available</div>;
  }

  return (
    <div className={styles.gallery}>
      <div className={styles.main}>
        <img src={images[activeIndex]} alt={alt} />
      </div>

      {images.length > 1 && (
        <div className={styles.thumbs}>
          {images.map((src, index) => (
            <button
              key={src}
              type="button"
              className={`${styles.thumb} ${index === activeIndex ? styles.thumbActive : ""}`}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show photo ${index + 1} of ${images.length}`}
              aria-current={index === activeIndex}
            >
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
