"use client";
import { useState, useEffect } from "react";

export default function HeroCarousel() {
  const slides = [
    {
      id: 1,
      title: "Empowering the Next Generation of Afghan Students",
      desc: "Education is more than books and classrooms—it’s hope, opportunity, and the foundation for a brighter tomorrow. With your support, we are giving Afghan youth the tools they need to learn, grow, and lead their communities toward a better future.",
      img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80",
    },
    {
      id: 2,
      title: "Creating Pathways to Brighter Futures",
      desc: "Every child deserves the chance to dream big and achieve their goals. By supporting education and vital resources, you are helping Afghan children overcome barriers and step confidently into a future full of possibilities.",
      img: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80",
    },
    {
      id: 3,
      title: "Together, We Can Transform Lives Through Education",
      desc: "When communities unite to support education, the impact is life-changing. From classrooms to career opportunities, every contribution brings Afghan children closer to a world where knowledge, dignity, and hope are within their reach.",
      img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto slide every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="relative w-full min-h-[93vh] overflow-hidden">
      {/* Slides wrapper */}
      <div
        className="flex transition-transform duration-700 ease-in-out h-full"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slides.map((slide) => (
          <div
            key={slide.id}
            className="w-full flex-shrink-0 relative h-[93vh]"
            style={{
              backgroundImage: `url(${slide.img})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/20"></div>

            {/* Content */}
            <div className="relative z-20 h-full flex flex-col justify-center items-start px-6 md:px-20 text-white">
              <h1 className="text-3xl md:text-6xl font-extrabold mb-6 leading-tight drop-shadow-lg">
                {slide.title}
              </h1>
              <p className="max-w-2xl text-base md:text-xl leading-relaxed mb-6 drop-shadow-md">
                {slide.desc}
              </p>
        
            </div>
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="absolute inset-y-0 left-0 flex items-center z-30">
        <button
          onClick={prevSlide}
          className="bg-black/50 text-white text-2xl px-3 py-2 hover:bg-black/70 transition"
        >
          &#10094;
        </button>
      </div>
      <div className="absolute inset-y-0 right-0 flex items-center z-30">
        <button
          onClick={nextSlide}
          className="bg-black/50 text-white text-2xl px-3 py-2 hover:bg-black/70 transition"
        >
          &#10095;
        </button>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-6 w-full flex justify-center gap-3 z-30">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`w-3 h-3 rounded-full ${
              i === currentIndex ? "bg-blue-600" : "bg-white/60"
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
}
