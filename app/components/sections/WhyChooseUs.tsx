
"use client";

import Image from "next/image";

export default function WhyChooseUs() {
  return (
    <section className="bg-white w-[100%] py-24 px-6 md:px-12 lg:px-24 overflow-hidden">
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
        
        {/* LEFT CONTENT */}
        <div className="flex flex-col items-start">
          <div className="mb-10">
           
            <button className=" w-[140px] h-[50px] rounded-full border border-orange-200 bg-gradient-to-r from-white to-[#ffeddf] text-[#505050] font-medium">
           Why Choose Us
          </button>
        

          </div>

           
        <h2 className="
  text-2xl sm:text-3xl md:text-[44px] lg:text-[54px]  /* scales text size */
  font-normal 
  text-[#141414] 
  tracking-[-0.03em] 
  mb-8
  w-full md:w-4/5 lg:w-[44vw]  /* width scales with screen */
  max-w-4xl  /* prevents it from stretching too much */
">
  Crafting Moments, Creating Lasting Impressions
</h2>




          {/* Description: Professional line-height and color */}
          <p className="text-[#505050] font-Haas text-[17px] md:text-[19px] leading-[1.6] mb-12 max-w-[560px]">
            At Sutra, we combine artistic vision with flawless execution to
            create immersive experiences. Every event is treated as a unique
            story—curated with premium design, detailed planning, and
            world-class hospitality.
          </p>

          {/* Bullet Points with exact icon spacing */}
          <div className="space-y-7">
            <FeatureItem text="Tailor-made Concepts & Luxury Themes" />
            <FeatureItem text="End-to-End Production & Management" />
            <FeatureItem text="Expert Hospitality & Professional Coordination" />
          </div>
        </div>

       

        <div className="relative w-full  flex justify-center">
  <Image
    src="/images/women.webp"
    alt="Celebration and impressions"
    width={400}   
    height={500}  
    className="object-cover rounded-[40px] md:rounded-[60px] shadow-[0_32px_64px_-15px_rgba(0,0,0,0.15)] transition-transform duration-1000 hover:scale-105"
    priority
  />
</div>


      </div>
    </section>
  );
}

function FeatureItem({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-5 group">
      {/* Icon Container: Fixed size to prevent the 650px width issue */}
      <div className="flex-shrink-0 w-7 h-7 relative transition-transform duration-300 group-hover:scale-110">
        <Image
          src="/images/vector.webp"
          alt="icon"
          fill
          className="object-contain"
        />
      </div>
      <span className="text-[#141414] text-[17px] md:text-[20px] font-medium tracking-tight">
        {text}
      </span>
    </div>
  );
}


