
// "use client";

// import { useState, useEffect } from "react";
// import Image from "next/image";

// // Import your sections
// import HeroCarousel from "./components/HeroCarousel";
// import AboutSection from "./components/AboutSection";
// import ThirdSection from "./components/ThirdSection";
// import Journey from "./components/FourthSection";
// import CaseStudyHero from "./components/FifthSection";
// import WhyChooseUs from "./components/Trust";
// import ProjectsPage from "./components/Lallu";
// import EventFormSection from "./components/FormSection";
// import Footer from "./components/Footer";
// import TestimonialsSection from "./components/Testimonial";
// // import Team from "./components/Team";
// export default function HomePage() {
//   const [showCards, setShowCards] = useState(false);
//   const [eventSelected, setEventSelected] = useState(false);
//   const [showCardContent, setShowCardContent] = useState(false);


//   useEffect(() => {
//     const timer = setTimeout(() => setShowCards(true), 5000);
//     return () => clearTimeout(timer);
//   }, []);


//   useEffect(() => {
//   const cardTimer = setTimeout(() => {
//     setShowCards(true);

//     // ⏳ show card content after another 3 seconds
//     const contentTimer = setTimeout(() => {
//       setShowCardContent(true);
//     }, 1500);

//     return () => clearTimeout(contentTimer);
//   }, 1500); // cards appear after 3s

//   return () => clearTimeout(cardTimer);
// }, []);

//   const cards = [
//     {
//       title: "Crafting Memorable Events",
//       subtitle:
//         "From Corporate Conferences And MICE Programs To Weddings And Experiential Brand Activations, Explore How Sutraa Designs Unforgettable Events.",
//       type: "event",
//       image: "/Cards/card.webp",
//     },
//     {
//       title: "Delivering Onsite Surveys",
//       subtitle:
//         "Discover Our Large-Scale Survey Execution Capabilities, Including Government Programs, Insurance Assessments, Field Research, And Data-Driven Outreach.",
//       type: "survey",
//       image: "/Cards/card2.webp",
//       url: "https://website2.com", // external site
//     },
//   ];

//   const handleCardClick = (card) => {
//     if (card.type === "event") {
//       setEventSelected(true); 
//     } else if (card.type === "survey") {
//       window.location.href = card.url; 
//     }
//   };

//   if (eventSelected) {
//     return (
//       <>
//         <HeroCarousel />
//         <AboutSection />
//         <ThirdSection />
//         <Journey />
//         <CaseStudyHero />
//         <TestimonialsSection />
//         <WhyChooseUs />
//         <ProjectsPage />
//         {/* <Team /> */}
//         <EventFormSection />
//         <Footer />
//       </>
//     );
//   }

//   // Otherwise → show hero + cards selection
//   return (
//     <div
//       className="relative flex flex-col items-center justify-center min-h-screen text-white px-4 overflow-hidden"
//       style={{
//         background:
//           "radial-gradient(83.5% 83.5% at 50% -8.69%, #454545 0%, #1E1C1A 100%)",
//       }}
//     >
     

//       <div
//   className={`absolute inset-0 flex flex-col items-center justify-center text-center transition-opacity duration-700  ${
//     showCards ? "opacity-0 pointer-events-none" : "opacity-100"
//   }`}
// >
//   {/* Main Heading */}
//   <div className="flex items-center justify-center">
//     <h1
//       className="
//         font-neue font-medium text-white text-center tracking-[0.02em]
//         text-[8vw] leading-[10vw]

//         sm:text-[10vw] sm:leading-[12vw]
//         md:text-[12vw] md:leading-[14vw]
//         lg:text-[140px] lg:leading-[210px]
//         xl:text-[180px] xl:leading-[270px]
//         2xl:text-[215px] 2xl:leading-[325px]
//       "
//     >
//       SUTRA 360
//     </h1>
//   </div>

//   {/* Subtitle */}
//   <div
//     className="
//       flex items-center justify-center
//       mt-[-3vw]

//       sm:mt-[-3.5vw]
//       md:mt-[-4vw]
//       lg:mt-[-24px]
//       xl:mt-[-32px]
//       2xl:mt-[-40px]
//     "
//   >
//     <p
//       className="
//         font-neue font-medium text-center tracking-[0.02em] text-white/80
//         text-[3vw] leading-[3.5vw]

//         sm:text-[3.2vw] sm:leading-[3.8vw]
//         md:text-[3.5vw] md:leading-[4vw]
//         lg:text-[20px] lg:leading-[24px]
//         xl:text-[22px] xl:leading-[26px]
//         2xl:text-[26px] 2xl:leading-[28px]
//       "
//     >
//       Choose how you want to explore our expertise
//     </p>
//   </div>
//  </div>




// <div
//   className={`flex flex-col items-center transition-all duration-800 ${
//     showCards
//       ? "opacity-100 translate-y-0"
//       : "opacity-0 translate-y-6 pointer-events-none"
//   }`}
// >
//   {/* cards */}
//   <div className="w-full max-w-5xl px-4 sm:px-0 mt-12">
//     <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
//       {cards.map((card, idx) => (
//         <button
//           key={idx}
//           onClick={() => handleCardClick(card)}
//           className="
//             group
//             w-full
//             rounded-[32px]
//             bg-[#EBEBEB]
//             overflow-hidden
//             text-left
//             flex flex-col
//             transition-all duration-500 ease-out
//             hover:-translate-y-3
//             hover:shadow-[0_20px_40px_rgba(0,0,0,0.3)]
//           "
//         >
//           <div className="relative w-full h-[260px] sm:h-[280px]">
//             <Image
//               src={card.image}
//               alt={card.title}
//               fill
//               className="object-cover"
//               sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 560px"
//               priority
//             />
//           </div>

//           <div
//             className={`flex items-center justify-between gap-4 sm:gap-6 px-5 sm:px-8 pt-6 sm:pt-8 pb-8 sm:pb-10 flex-1
//               transition-all duration-700 ease-out
//               ${
//                 showCardContent
//                   ? "opacity-100 translate-y-0"
//                   : "opacity-0 translate-y-6"
//               }
//             `}
//           >
//             <div className="flex-1">
//               <h3 className="text-[20px] sm:text-[24px] md:text-[28px] font-medium text-[#1A1A1A] mb-3 leading-tight">
//                 {card.title}
//               </h3>

//               <p className="text-[16px] sm:text-[18px] md:text-[20px] leading-relaxed text-gray-700">
//                 {card.subtitle}
//               </p>
//             </div>

//             <div
//               className="
//                 hidden sm:flex
//                 items-center justify-center
//                 w-14 h-14
//                 rounded-full
//                 bg-white
//                 text-[#1A1A1A]
//                 flex-shrink-0
//                 transition-all duration-300
//                 group-hover:bg-black
//                 group-hover:text-white
//                 self-center
//               "
//             >
//               <svg
//                 width="24"
//                 height="24"
//                 viewBox="0 0 24 24"
//                 fill="none"
//                 stroke="currentColor"
//                 strokeWidth="1.5"
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 className="
//                   transition-transform duration-300
//                   group-hover:translate-x-0.5
//                   group-hover:-translate-y-0.5
//                 "
//               >
//                 <line x1="7" y1="17" x2="17" y2="7" />
//                 <polyline points="7 7 17 7 17 17" />
//               </svg>
//             </div>
//           </div>
//         </button>
//       ))}
//     </div>
//   </div>

//   <div className="relative mt-16 mb-10 pointer-events-none select-none">
//     <div className="relative z-5 overflow-hidden h-[5vw]">
//       <h1 className="text-center text-[14vw] font-normal leading-none tracking-tight text-[rgba(255,255,255,1)]">
//         SUTRA 360
//       </h1>
//     </div>

//     <div className="relative overflow-hidden h-[5vw] -mt-[0.03vw]">
//       <div className="-mt-[5.2vw]">
//         <h1 className="text-center text-[14vw] font-normal leading-none tracking-tight text-[rgba(255,255,255,1)] opacity-50 blur-[10px] md:blur-[5px]">
//           SUTRA 360
//         </h1>
//       </div>
//     </div>
//   </div>
 


// </div>




//     </div>
//   );
// }



// "use client";

// import { useEffect, useState } from "react";
// import HeroIntro from "./components/HeroIntro";
// import SelectionCards from "./components/SelectionCards";

// export default function HomePage() {
//   const [showCards, setShowCards] = useState(false);
//   const [showCardContent, setShowCardContent] = useState(false);
//   const [eventSelected, setEventSelected] = useState(false);

//   useEffect(() => {
//     const t1 = setTimeout(() => setShowCards(true), 1500);
//     const t2 = setTimeout(() => setShowCardContent(true), 3000);
//     return () => {
//       clearTimeout(t1);
//       clearTimeout(t2);
//     };
//   }, []);

//   const handleCardClick = (card: any) => {
//     if (card.type === "event") setEventSelected(true);
//     if (card.type === "survey") window.location.href = card.url;
//   };

//   if (eventSelected) {
//     return <>EVENT FLOW COMPONENTS HERE</>;
//   }

//   return (
//     <div
//       className="relative min-h-screen flex items-center justify-center overflow-hidden"
//       style={{
//         background:
//           "radial-gradient(83.5% 83.5% at 50% -8.69%, #454545 0%, #1E1C1A 100%)",
//       }}
//     >
//       <HeroIntro hidden={showCards} />

     
//       <SelectionCards
//   showCards={showCards}
//   showCardContent={showCardContent}
//   onCardClick={handleCardClick}
// />

//     </div>
//   );
// }













"use client";

import { useEffect, useState } from "react";

// hero
import HeroIntro from "./components/hero/HeroIntro";
import SelectionCards from "./components/hero/SelectionCards";

// website sections
import HeroCarousel from "./components/hero/HeroSection";
import AboutSection from "./components/sections/AboutSection";
import Journey from "./components/sections/JourneySection";
import CaseStudyHero from "./components/sections/CaseStudySection";
import ProjectsPage from "./components/sections/ProjectsPage";
import TestimonialsSection from "./components/sections/TestimonialsSection";
import WhyChooseUs from "./components/sections/WhyChooseUs";
import EventFormSection from "./components/sections/ContactForm";
import Footer from "./components/layout/Footer";
import Team from "./components/Team/Team";

export default function HomePage() {
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [mode, setMode] = useState<"intro" | "website">("intro");

  // ⏳ TIMELINE
  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 1500); // show cards
    const t2 = setTimeout(() => setStep(2), 3000); // show card content

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  // 👉 AFTER ARROW CLICK
  const enterWebsite = () => {
    setMode("website");
  };

  // 🌐 WEBSITE MODE
  if (mode === "website") {
    return (
      <>
        <HeroCarousel />
        <AboutSection />
        <Journey />
        <CaseStudyHero />
        <TestimonialsSection />
        <WhyChooseUs />
        <ProjectsPage />
       <Team/>
        <EventFormSection />
        <Footer />
      </>
    );
  }

  // 🎬 INTRO MODE
  return (
    <div
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background:
          "radial-gradient(83.5% 83.5% at 50% -8.69%, #454545 0%, #1E1C1A 100%)",
      }}
    >
      {/* STEP 0 → HEADING + PARAGRAPH */}
      <HeroIntro hidden={step >= 1} />

      {/* STEP 1 → CARDS, STEP 2 → CARD CONTENT */}
      <SelectionCards
        showCards={step >= 1}
        showCardContent={step >= 2}
        onArrowClick={enterWebsite}
      />
    </div>
  );
}
