
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const images = [
  "/images/coporate.webp",
  "/images/meet.webp",
  "/images/conf.webp",
];

export default function HeroCarousel() {
  const [hovered, setHovered] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-[107vh] overflow-hidden">
      {images.map((img, index) => (
        <Image
          key={index}
          src={img}
          alt={`Hero ${index + 1}`}
          fill
          priority={index === 0}
          className={`object-cover transition-opacity duration-1000 ${
            index === currentIndex ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}

      {/* HERO SECTION */}
      <section className="relative  w-full h-[107vh]">

        <motion.div
          initial={{ opacity: 1 }}
          animate={{
            scale: hovered ? 1.09 : 1,
            backgroundColor: hovered
              ? "rgba(0,0,0,0.6)"
              : "rgba(0,0,0,0.35)",
          }}
          transition={{
            duration: 1.2,
            ease: [0.16, 1, 0.3, 1],
          }}
          onHoverStart={() => setHovered(true)}
          onHoverEnd={() => setHovered(false)}
          onTap={() => setHovered((prev) => !prev)}
          className="
                      absolute 
bottom-0 right-0
            w-[95vw] sm:w-[85vw] md:w-[55vw] lg:w-[30vw] xl:w-[30vw]
            min-h-[140px] sm:min-h-[140px] md:min-h-[60px]
            rounded-tl-3xl
            px-4 py-4 sm:px-6 sm:py-5 md:px-8 md:py-0 lg: lg:py-3
            border border-white/15
            backdrop-blur-md
            bg-[rgba(0,0,0,0.35)]
            z-20
          "
        >
          <h1 className="font-medium text-white text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl leading-tight">
            Experience Events Like Never Before.
          </h1>

          <motion.p
            animate={{
              opacity: hovered ? 1 : 0,
              height: hovered ? "auto" : 0,
              marginTop: hovered ? "0.75rem" : 0,
            }}
            transition={{ duration: 0.3 }}
            className="text-white/80 text-sm md:text-base overflow-hidden"
          >
            We plan, design, and manage every detail of your event with unmatched
            creativity and precision — ensuring your celebration feels effortless
            and unforgettable.
          </motion.p>

<button
  className="
    group relative inline-flex items-center justify-between
    h-9 min-w-[120px]
    rounded-full
 px-2 py-2 
    overflow-hidden
    bg-[linear-gradient(135deg,#2A2A2A_0%,#111111_55%,#050505_100%)]
    shadow-[0_10px_20px_rgba(0,0,0,0.5)]
  "
>
  <div className="pointer-events-none absolute inset-0">
   
  </div>

  <span className="relative z-10 text-[11px] font-medium tracking-wide text-white">
    Plan Your Event
  </span>

  <div
    className="
      relative z-10 ml-2 flex h-6 w-6 items-center justify-center
      rounded-full bg-white
      shadow-[0_0_0_1px_rgba(255,255,255,0.6),0_6px_10px_rgba(0,0,0,0.45)]
      
    "
  >
    <svg viewBox="0 0 24 24"
      fill="none"
      stroke="#111111"
      className="h-3.5 w-3.5"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  </div>
</button>
        </motion.div>

      </section>
    </div>
  );
}
