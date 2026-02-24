import { useNavigate } from "react-router-dom";
import CircularGallery from "./CircularGallery";
import "./Gallery.css";

function generateNataImages() {
  const images = [];
  for (let i = 1; i <= 55; i++) {
    // Skip video files: 22, 23, 24, 28, 30, 33
    if (![22, 23, 24, 28, 30, 33].includes(i)) {
      images.push({
        image: `/nata/${i}.jpeg`,
        text: `❤️`
      });
    }
  }
  return images;
}

export default function Gallery() {
  const navigate = useNavigate();
  const nataImages = generateNataImages();

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        backgroundColor: "#000",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden"
      }}
    >
      {/* Dither Background */}
      <svg
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          zIndex: 0
        }}
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <filter id="dither">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.8"
              numOctaves="4"
              result="noise"
              seed="2"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="8"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
          <linearGradient id="ditherGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#600080" />
            <stop offset="50%" stopColor="#000000" />
            <stop offset="100%" stopColor="#800040" />
          </linearGradient>
        </defs>
        <rect width="1200" height="800" fill="url(#ditherGrad)" filter="url(#dither)" />
      </svg>

      {/* Back Button */}
      <button
        onClick={() => navigate("/menu")}
        style={{
          position: "absolute",
          top: "20px",
          left: "20px",
          zIndex: 10,
          padding: "10px 20px",
          backgroundColor: "rgba(255, 105, 180, 0.8)",
          color: "white",
          border: "none",
          borderRadius: "25px",
          cursor: "pointer",
          fontSize: "16px",
          fontWeight: "bold",
          transition: "all 0.3s ease"
        }}
        onMouseEnter={(e) =>
          (e.target.style.backgroundColor = "rgba(255, 105, 180, 1)")
        }
        onMouseLeave={(e) =>
          (e.target.style.backgroundColor = "rgba(255, 105, 180, 0.8)")
        }
      >
        ← Back
      </button>

      {/* Gallery */}
      <div
        style={{
          flex: 1,
          width: "100%",
          height: "100%",
          position: "relative",
          zIndex: 5
        }}
      >
        <CircularGallery
          items={nataImages}
          bend={3}
          textColor="#ffffff"
          borderRadius={0.05}
          scrollSpeed={2}
          scrollEase={0.05}
        />
      </div>
    </div>
  );
}
