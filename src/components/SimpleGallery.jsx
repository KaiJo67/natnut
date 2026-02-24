import { useState, useRef, useEffect } from 'react';
import './Gallery.css';

export default function SimpleGallery({ items = [] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef(null);

  useEffect(() => {
    if (trackRef.current) {
      trackRef.current.style.transform = `translateX(${-activeIndex * 100}%)`;
    }
  }, [activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  if (!items.length) return <div>No items</div>;

  return (
    <div className="simple-gallery-container">
      <div className="gallery-track-wrapper">
        <div className="gallery-track" ref={trackRef}>
          {items.map((item, idx) => (
            <div key={idx} className="gallery-item">
              {item.isVideo ? (
                <video
                  src={item.image}
                  controls
                  loop
                  muted
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
              ) : (
                <img
                  src={item.image}
                  alt={item.text}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
              )}
              <div className="gallery-label">{item.text}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <button className="gallery-nav prev" onClick={handlePrev}>
        ←
      </button>
      <button className="gallery-nav next" onClick={handleNext}>
        →
      </button>

      {/* Counter */}
      <div className="gallery-counter">
        {activeIndex + 1} / {items.length}
      </div>
    </div>
  );
}
