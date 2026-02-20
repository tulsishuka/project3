
"use client";

import Image from "next/image";

const teamMembers = [
  {
    name: "Padma Iyer",
    role: "Mentor",
    image: "/images/Padma.webp",
  },
  {
    name: "Kaushiki",
    role: "Manager-Operations & CS",
    image: "/images/kaushiki.webp",
  },
  {
    name: "Drishti Rawat",
    role: "Executive-Operations & CS",
    image: "/images/Drishti.webp",
  },
  {
    name: "Naina Roy",
    role: "Deputy Manager BD & CS",
    image: "/images/Naina.webp",
  },
  {
    name: "Nandan Kumar",
    role: "Asst. Manager & BTL",
    image: "/images/Nandan.webp",
  },
  {
    name: "Virendra Kumar Yadav",
    role: "Asst. Manager & BTL",
    image: "/images/Virendra.webp",
  },
];

export default function Team() {
  return (
    <section className="py-24 px-6 md:px-12 lg:px-24 bg-white">
      {/* Heading block */}
      <div className="max-w-[1200px] mx-auto mb-12 md:mb-16 ">
        <h2 className="text-3xl md:text-4xl lg:text-6xl font-medium text-black leading-tight">
          Meet The Creative Force
          <br />
          Behind Every Show
        </h2>
        <p className="mt-4 text-gray-700 max-w-xl text-xl md:text-base font-Haas">
          Meet the people whose expertise, dedication, and artistic vision
          ensure every Sutraa event is crafted with care, elegance, and a deep
          understanding of our audience.
        </p>
      </div>

    
      <div className="max-w-[1100px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 md:gap-10">
  {teamMembers.map((member, idx) => (
    <div key={idx} className="relative rounded-[32px] bg-transparent">
      <div className="relative rounded-[32px] overflow-hidden bg-[#6448B7] h-[320px] md:h-[360px] lg:h-[380px] flex items-center justify-center">
        <div className="absolute inset-0"></div>
        <Image
          src={member.image}
          alt={member.name}
          width={320}
          height={320}
          className="relative z-10 h-[320px] md:h-[360px] lg:h-[380px] w-auto object-contain"
        />

        {/* Name tag on image */}
        <div
          className="absolute left-1/2 -translate-x-1/2 bottom-4
                     w-[82%] rounded-[18px] bg-white/95 backdrop-blur-sm
                     shadow-[0_8px_20px_rgba(0,0,0,0.2)]
                     px-4 py-2.5 flex flex-col items-start z-20"
        >
          <span className="text-sm md:text-[15px] font-semibold text-gray-900 truncate">
            {member.name}
          </span>
          <span className="text-[11px] md:text-[12px] text-gray-600 truncate">
            {member.role}
          </span>
        </div>
      </div>
    </div>
  ))}
</div>

    </section>
  );
}
