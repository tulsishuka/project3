

"use client";

import Image from "next/image";
import GlowText from "./GlowText";

type Props = {
  showCards: boolean;
  showCardContent: boolean;
  onArrowClick: () => void;
};

const cards = [
  {
    title: "Crafting Memorable Events",
    subtitle:
      "From Corporate Conferences And MICE Programs To Weddings And Experiential Brand Activations, Explore How Sutraa Designs Unforgettable Events.",
    image: "/Cards/card.webp",
  },
  {
    title: "Delivering Onsite Surveys",
    subtitle:
      "Discover Our Large-Scale Survey Execution Capabilities, Including Government Programs, Insurance Assessments, Field Research, And Data-Driven Outreach.",
    image: "/Cards/card2.webp",
  },
];

export default function SelectionCards({
  showCards,
  showCardContent,
  onArrowClick,
}: Props) {
  return (
    <div
      className={`flex flex-col items-center transition-all duration-800 ${
        showCards
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-6 pointer-events-none"
      }`}
    >
      <div className="w-full max-w-5xl px-4 sm:px-0 mt-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className="
                group
                w-full
                rounded-[32px]
                bg-[#EBEBEB]
                overflow-hidden
                flex flex-col
                transition-all duration-500 ease-out
                hover:-translate-y-3
                hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)]
              "
            >
              {/* Image */}
              <div className="relative w-full h-[260px] sm:h-[280px]">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Content */}
              <div
                className={`flex items-center justify-between gap-4 sm:gap-6 px-5 sm:px-8 pt-6 sm:pt-8 pb-8 sm:pb-10 flex-1
                  transition-all duration-700 ease-out
                  ${
                    showCardContent
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-6"
                  }
                `}
              >
                <div className="flex-1">
                  <h3 className="text-[20px] sm:text-[24px] md:text-[28px] font-medium text-[#1A1A1A] mb-3 leading-tight">
                    {card.title}
                  </h3>

                  <p className="text-[16px] sm:text-[15px] md:text-[15px] leading-relaxed text-gray-700">
                    {card.subtitle}
                  </p>
                </div>

                {/* ARROW BUTTON */}
                <button
                  onClick={(e) => {
                    e.stopPropagation(); // 🔥 critical
                    onArrowClick();
                  }}
                  className="
                    hidden sm:flex
                    items-center justify-center
                    w-14 h-14
                    rounded-full
                    bg-white
                    text-[#1A1A1A]
                    flex-shrink-0
                    transition-all duration-300
                    group-hover:bg-black
                    group-hover:text-white
                  "
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="
                      transition-transform duration-300
                      group-hover:translate-x-0.5
                      group-hover:-translate-y-0.5
                    "
                  >
                    <line x1="7" y1="17" x2="17" y2="7" />
                    <polyline points="7 7 17 7 17 17" />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <GlowText/>
    </div>
  );
}

