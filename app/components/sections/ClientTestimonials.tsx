
"use client";

import { useEffect, useState, useRef } from "react";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

type Testimonial = {
  name: string;
  text: string;
  date: string;
  avatar: string;
};

const testimonials: Testimonial[] = [
  {
    name: "Kelloggs",
    text: "Sutra's team took care of everything: from concept to coordination. Our annual conference was executed immaculately, and guests are still talking about it! We are looking forward to partnering with sutra for upcoming every single event to enhance the grace.",
    date: "01:06 PM Apr 12, 2025",
    avatar: "/images/cartoon.png",
  },
  {
    name: "ICICI Lombard",
    text: "Their attention to detail is unmatched. The offsite created by Sutra was both inspiring and deeply intentional.",
    date: "01:06 PM May 22, 2025",
    avatar: "/FifthSection/man1.png",
  },
  {
    name: "Corporate Brand Activation",
    text: "From planning to live execution, the Sutra team was professional, creative and dependable.",
    date: "01:06 PM Apr 12, 2025",
    avatar: "/FifthSection/man2.png",
  },
  {
    name: "Kelloggs",
    text: "Sutra's team took care of everything: from concept to coordination. Our annual conference was executed immaculately, and guests are still talking about it!",
    date: "01:06 PM Apr 12, 2025",
    avatar: "/FifthSection/man3.png",
  },
   

];

export default function TestimonialsSection() {
  const [activeImage, setActiveImage] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const clickNext = () => {
    setActiveImage((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const clickPrev = () => {
    setActiveImage((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  useEffect(() => {
    if (containerRef.current) {
      const scrollPosition = activeImage * 420;
      containerRef.current.scrollTo({
        left: scrollPosition,
        behavior: "smooth",
      });
    }
  }, [activeImage]);

  return (

<section className="py-16 md:py-24 px-4 overflow-hidden bg-gradient-to-br from-[rgba(35,39,45,1)] via-[rgba(22,22,22,0.95)] to-[rgba(22,22,22,1)]">
  <div className="max-w-[1440px] mx-auto">

    {/* HEADER */}
    <div className="text-center mb-12 md:mb-20">
      <button className="w-[120px] md:w-[137px] h-[44px] md:h-[50px] rounded-full bg-gradient-to-r from-white to-[#ffeddf] text-[#505050] font-medium">
        Testimonials
      </button>

      <h2 className="text-white text-3xl sm:text-4xl md:text-6xl font-normal mt-6 md:mt-8">
        What Our Clients Say About Us
      </h2>
    </div>

    {/* SLIDER CONTAINER */}
    <div className="relative px-0 sm:px-6 md:px-16">

      {/* ARROWS (hide on small screens) */}
      <button
        onClick={clickPrev}
        className="hidden md:flex absolute left-0 top-1/2 -translate-y-1/2 z-20
        w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/5 border border-white/10
        text-white items-center justify-center shadow-lg
        hover:bg-white/10 transition-all duration-200 hover:scale-105"
      >
        <ChevronLeft size={28} />
      </button>

      <button
        onClick={clickNext}
        className="hidden md:flex absolute right-0 top-1/2 -translate-y-1/2 z-20
        w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/5 border border-white/10
        text-white items-center justify-center shadow-lg
        hover:bg-white/10 transition-all duration-200 hover:scale-105"
      >
        <ChevronRight size={28} />
      </button>

      {/* CARDS */}
      <div ref={containerRef}>
        {(() => {
          const groups: Testimonial[][] = [];
          for (let i = 0; i < testimonials.length; i += 4) {
            groups.push(testimonials.slice(i, i + 4));
          }

          return groups.map((group, groupIdx) => (
            <div
              key={groupIdx}
              className="w-full min-h-screen md:h-[80vh] flex justify-center items-center px-2"
            >
              <div className="
                flex flex-col lg:flex-row
                gap-6 lg:gap-8
                items-center justify-center
              ">

                {/* LEFT */}
                <div
                  className={`
                    w-full sm:w-[320px] lg:w-[400px]
                    h-auto lg:h-[520px]
                    transition-all duration-500 shadow-xl
                    ${activeImage === groupIdx * 4 ? "scale-100 opacity-100 z-10" : "opacity-80 scale-95"}
                  `}
                >
                  <TestimonialCard data={group[0] || testimonials[0]} />
                </div>

                {/* CENTER */}
                <div className="flex flex-col gap-4 md:gap-6">
                  <div
                    className={`
                      w-full sm:w-[360px] lg:w-[450px]
                      transition-all duration-500 shadow-xl
                      ${activeImage === groupIdx * 4 + 1 ? "scale-100 opacity-100 z-10" : "opacity-80 scale-95"}
                    `}
                  >
                    <TestimonialCard data={group[1] || testimonials[1]} />
                  </div>

                  <div
                    className={`
                      w-full sm:w-[360px] lg:w-[450px]
                      transition-all duration-500 shadow-xl
                      ${activeImage === groupIdx * 4 + 2 ? "scale-100 opacity-100 z-10" : "opacity-80 scale-95"}
                    `}
                  >
                    <TestimonialCard data={group[2] || testimonials[2]} />
                  </div>
                </div>

                {/* RIGHT */}
                <div
                  className={`
                    w-full sm:w-[320px] lg:w-[400px]
                    h-auto lg:h-[520px]
                    transition-all duration-500 shadow-xl
                    ${activeImage === groupIdx * 4 + 3 ? "scale-100 opacity-100 z-10" : "opacity-80 scale-95"}
                  `}
                >
                  <TestimonialCard data={group[3] || testimonials[3]} />
                </div>

              </div>
            </div>
          ));
        })()}
      </div>
    </div>
  </div>
</section>

  );
}

function TestimonialCard({ data }: { data: Testimonial }) {
  return (
    <div className="
      w-full h-full flex flex-col justify-between p-8
      bg-gradient-to-b from-[rgba(40,40,43,1)] via-[rgba(31,31,31,0.98)] to-[rgba(31,31,31,1)]
      backdrop-blur-[20px] border border-white/12 rounded-[28px]
      shadow-[0_25px_50px_rgba(0,0,0,0.6)]
      hover:shadow-[0_35px_70px_rgba(0,0,0,0.8)]
      transition-all duration-500 hover:-translate-y-2
    ">
      <div className="flex items-start gap-4">
        <div className="relative w-14 h-14 rounded-full overflow-hidden">
          <Image
            src={data.avatar}
            alt={data.name}
            fill
            className="object-cover rounded-full"
          />
        </div>
        <div className="min-w-0 flex-1 pt-0.5">
          <p className="text-white text-[15px] font-medium leading-tight truncate mb-2">
            — Client: {data.name}
          </p>
          <div className="flex gap-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={13}
                strokeWidth={1.5}
                className="text-[#d4a373] fill-[#d4a373]"
              />
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 mt-6 mb-8">
        <p className="text-white/85 text-[15px] leading-[1.55] line-clamp-6">
          {data.text}
        </p>
      </div>

      <div className="flex justify-end">
        <p className="text-white/30 text-[13px] font-medium tracking-[0.8px] uppercase">
          {data.date}
        </p>
      </div>
    </div>
  );
}

