
import React from "react";

const steps = [
  {
    number: "01",
    title: "Discover & Immerse",
    description: "We begin by deeply understanding your brand, business objectives, audience mindset, and success metrics. This phase focuses on listening, research, and immersion to ensure the foundation of the experience is aligned with your vision and purpose.",
  },
  {
    number: "02",
    title: "Strategize & Define",
    description: "Insights gathered during discovery are shaped into a clear strategic direction. We define the event's narrative goals, messaging, and experience framework, ensuring every creative decision serves a meaningful objective.",
  },
  {
    number: "03",
    title: "Create with Precision",
    description: "Our creative team develops concepts, designs, and formats that balance originality with practicality. Creativity is aligned with budgets, timelines, and feasibility, transforming ideas into executable, high-impact solutions.",
  },
  {
    number: "04",
    title: "Plan & Integrate",
    description: "We translate strategy and creativity into a detailed operational plan. This includes timelines, logistics, vendor coordination, technical planning, and contingency management—ensuring every moving part works seamlessly together.",
  },
  {
    number: "05",
    title: "Execute the Experience",
    description: "On-ground execution is managed with precision, adaptability, and attention to detail. Our team oversees every element in real time, ensuring smooth delivery, consistent quality, and an engaging experience for all stakeholders.",
  },
  {
    number: "06",
    title: "Measure & Reflect",
    description: "Post-event, we analyze data and gather feedback to measure success against original objectives. This phase provides valuable insights for future growth and continuous improvement.",
  },
];


export default function Journey() {
  return (
    <section className="relative bg-white py-24 px-6 md:px-20 font-sans overflow-hidden">
{/* Light orange spread on left corner */}
<div
  className="pointer-events-none absolute 
  -left-48 top-0 
  w-[520px] h-[520px]
  bg-orange-300/45
  rounded-full 
  blur-[160px]"
></div>


      {/* Header */}
      <div className="max-w-6xl mx-auto mb-20 relative z-10">
        
     
<h2 className="
  mb-6 
  font-[NeueHaasGroteskDisplayPro] 
  font-medium 
  text-black
  text-4xl sm:text-5xl md:text-6xl
  leading-snug md:leading-tight
  max-w-full md:max-w-[708px]
">
  A Thoughtful Journey.<br />
  From Vision to Impact.
</h2>
<p className="
  font-[NeueHaasGroteskDisplayPro] 
  font-normal 
  text-[17px] sm:text-[18px] md:text-[20px] 
  leading-[24px] sm:leading-[26px] md:leading-[28px] 
  text-gray-700
  max-w-full md:max-w-[620px]
">
  Every experience we create follows a refined, end-to-end
  approach—balancing strategy, creativity, and execution to deliver
  meaningful impact.
</p>




      </div>

      <div className="relative max-w-5xl mx-auto">
        
        {/* SVG DOTTED LINE - Aligned to Card Dots */}
        <div className="absolute inset-0 hidden md:block pointer-events-none" aria-hidden="true">
          <svg 
            className="w-full h-full" 
            viewBox="0 0 1000 1350" 
            fill="none" 
            preserveAspectRatio="none"
          >
           
            <path 
              d="M790,25 
                 C 790,170 210,130 210,320 
                 C 210,510 790,470 790,660 
                 C 790,850 210,810 210,1000 
                 C 210,1190 790,1150 790,1340 
                 C 790,1530 210,1490 210,1680" 
              stroke="#D1D5DB" 
              strokeWidth="2" 
              strokeDasharray="8 12" 
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Cards */}
        <div className="relative space-y-24 md:space-y-0">
          {steps.map((step, index) => {
            const isEven = index % 2 === 0;

            return (
              <div
                key={step.number}
                className={`flex flex-col md:flex-row items-center w-full relative z-10 ${
                  isEven ? "md:justify-end" : "md:justify-start"
                } md:-mt-32 first:mt-0`}
              >
                <div
                  className={`relative w-full md:w-[420px] transition-all duration-700 hover:-translate-y-3 md:transform ${
                    isEven ? "md:-rotate-[2deg]" : "md:rotate-[2deg]"
                  }`}
                >
                  <div className="relative bg-white rounded-[3.5rem] pt-14 px-3 pb-3 shadow-[0_25px_60px_rgba(0,0,0,0.12)] border border-gray-100">
                    
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 mt-7 z-20">
                      <div className="relative w-8 h-8 flex items-center justify-center">
                        <div className="absolute inset-0 rounded-full bg-[rgba(217,217,217,1)]" />
                        <div className="w-4 h-4 rounded-full bg-black opacity-60" />
                      </div>
                    </div>

                   
                  <div className="rounded-[3rem] bg-[#F4F4F3] p-10 md:p-12 border border-[#E8E8E7]">
                      <span className="text-[32px] md:text-[36px] font-haas font-light block mb-5 text-black leading-none">
                        {step.number}
                      </span>
                      <h3 className="text-[18px] font-haas  md:text-[20px] font-medium mb-3 text-black tracking-tight">
                        {step.title}
                      </h3>
                      <p className="text-[#6B7280] font-haas text-[13px] md:text-[14px] leading-[1.7] font-medium">
                        {step.description}
                      </p>
                    </div>

                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}