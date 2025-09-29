"use client";
import { useState, useEffect } from "react";

export default function HeroCarousel() {
  const slides = [
    {
      id: 1,
      title: "Empowering Afghan Students",
      desc: "Join us in providing education, resources, and brighter futures for Afghan youth.",
      img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80",
      primaryBtn: "Donate Now",
      secondaryBtn: "Support a Student",
    },
    {
      id: 2,
      title: "Building Brighter Futures",
      desc: "Your support helps Afghan children achieve their dreams through education.",
      img: "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80",
      primaryBtn: "Get Involved",
      secondaryBtn: "Learn More",
    },
    {
      id: 3,
      title: "Together, We Can Change Lives",
      desc: "Education is the most powerful tool for a hopeful and sustainable Afghanistan.",
      img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1740&q=80",
      primaryBtn: "Contribute Today",
      secondaryBtn: "Our Mission",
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

  const showSlide = (index) => {
    setCurrentIndex(index);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  return (
    <div className="relative w-full min-h-[70vh] overflow-hidden">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute top-0 left-0 w-full h-full transition-all duration-1000 ease-in-out ${
            index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
          style={{
            backgroundImage: `linear-gradient(to right, rgba(0,0,0,0.5), rgba(44,122,123,0.4)), url(${slide.img})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="relative z-20 h-full flex flex-col justify-center items-start px-20 text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 drop-shadow-lg">
              {slide.title}
            </h1>
            <p className="max-w-xl text-lg mb-6 drop-shadow-md">{slide.desc}</p>
            <div className="flex gap-4">
              <button className="bg-blue-600 text-white font-semibold px-6 py-3 rounded-full hover:bg-blue-700 transition transform hover:-translate-y-1">
                {slide.primaryBtn}
              </button>
              <button className="border-2 border-white text-white px-6 py-3 rounded-full hover:bg-white hover:text-black transition transform hover:-translate-y-1">
                {slide.secondaryBtn}
              </button>
            </div>
          </div>
        </div>
      ))}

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
            onClick={() => showSlide(i)}
            className={`w-3 h-3 rounded-full ${
              i === currentIndex ? "bg-blue-400" : "bg-white/60"
            }`}
          ></button>
        ))}
      </div>
    </div>
  );
}
