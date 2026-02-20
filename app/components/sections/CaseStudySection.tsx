
import React from "react";
import { ArrowRight, Star } from "lucide-react";
import Image from "next/image";

const CaseStudyHero = () => {
  return (
    <section className="bg-white py-12 md:py-20 px-6 lg:px-20 font-sans w-full mx-auto overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        
        <div className="flex flex-col gap-6 md:gap-8">
          {/* Trusted badge */}
          <div className="inline-flex items-center gap-2 w-fit px-4 py-2 rounded-full border border-black/10 bg-gray-50/50">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="font-sans font-medium text-[11px] md:text-[13px] tracking-wider text-black/60 uppercase ">
              Trusted by leading brands across India
            </span>
          </div>

          <h1 className="font-sans text-4xl md:text-5xl lg:text-[56px] font-medium text-black leading-[1.1] max-w-[590px]">
            Turning Brand Vision into High-Impact Experiences
          </h1>

          <p className="font-sans text-lg md:text-xl leading-relaxed text-black/70 max-w-[580px]">
            We partner with some of the country&apos;s most respected brands to
            deliver end-to-end event solutions — blending strategic thinking,
            creative excellence, and operational precision.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button className="h-[54px] px-10 flex items-center justify-center rounded-full bg-gradient-to-b from-[#FF8235] to-[#F05B10] text-white font-semibold text-[16px] tracking-tight shadow-[0_15px_35px_-8px_rgba(240,91,16,0.5)] border-t border-white/25 transition-all duration-300 hover:brightness-110 active:scale-95">
              Explore Our Work
            </button>

            <button className="group flex items-center gap-6 h-[54px] pl-8 pr-1.5 rounded-full bg-white transition-all duration-300 relative overflow-hidden border border-[#F05B10]/20 shadow-[0_10px_30px_-10px_rgba(240,91,16,0.15)] hover:shadow-[0_20px_40px_-10px_rgba(240,91,16,0.25)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,_#FFD8BE_0%,_#FFF5ED_30%,_#FFFFFF_70%)] opacity-100" />
              <span className="relative z-10 font-semibold text-[16px] text-[#1A1A1A] tracking-tight">
                View All Clients
              </span>
              <div className="relative z-10 w-[42px] h-[42px] flex items-center justify-center bg-[#1A1A1A] rounded-full transition-all duration-300 group-hover:bg-[#F05B10] group-hover:scale-105 shadow-sm">
                <ArrowRight size={20} className="text-white transition-transform duration-300 group-hover:translate-x-0.5" />
              </div>
            </button>
          </div>

          {/* Social Proof */}
          <div className="pt-4 flex flex-col">
            <div className="flex text-[#FDB022]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-8 h-8 md:w-10 md:h-10" fill="currentColor" />
              ))}
            </div>
            <div className="flex -space-x-3 mt-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="relative w-10 h-10 rounded-full border-2 border-white overflow-hidden bg-gray-200">
                  <Image src={`/FifthSection/man${i}.webp`} alt={`User ${i}`} fill className="object-cover" />
                </div>
              ))}
            </div>
          </div>
        </div>

 
<div className="max-w-[500px] rounded-[40px] shadow-2xl overflow-hidden relative bg-[#FFF7F0] border border-[#F6DACC]">
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_#F6DACC_0%,_transparent_65%)] opacity-90 pointer-events-none"></div>
  
  <div className="absolute top-0 left-0 w-full h-[300px] bg-[radial-gradient(circle_at_top_right,_#FFEFDF_0%,_transparent_80%)] opacity-70 pointer-events-none"></div>

  <div className="relative z-10">
    <div className="p-2">
      <div className="rounded-[30px] overflow-hidden shadow-lg border border-[#F6DACC]/30">
        <Image
          src="/FifthSection/mengroup.webp"
          alt="Kelloggs Event"
          width={800}
          height={500}
          className="w-full h-[240px] object-cover"
        />
      </div>
    </div>

    {/* Content Section */}
    <div className="px-8 pb-10 pt-4">
      {/* Branding Row */}
      <div className="flex items-center gap-4">
        <div className="w-[120px] flex-shrink-0"> 
          <Image
            src="/FifthSection/kell.webp"
            alt="Kellogg's Logo"
            width={120}
            height={40}
            className="w-full h-auto object-contain"
          />
        </div>
        
        {/* Separator matches the warmer theme */}
        <span className="text-[#666666] text-[13px] font-normal italic leading-tight ">
          A Sales Conference, Crafted to Perfection
        </span>
      </div>

      <p className="text-black/90 text-[15px] mt-2 leading-relaxed font-normal">
        We had the privilege of organizing KELLOGG’s Sales Conference for the North region, themed “North Ke Dabaang.” Sutra delivered a complete end-to-end solution — from venue sourcing, stage design, and thematic branding to crafting all event collaterals and managing the entire show flow.
      </p>

      <h4 className="font-medium mt-8 text-[#1A1A1A] text-[18px]">
        Our scope
      </h4>

      {/* Scope Grid with orange-tinted checkmarks */}
      <ul className="grid grid-cols-2 gap-x-6 gap-y-4 mt-4 text-[13px] text-gray-800">
        <li className="flex items-start text-gray-700 gap-2 leading-tight">
          <span className="text-gray-700 font-black text-[15px]">✓</span>
          Creative content & motion graphics
        </li>
        <li className="flex items-start text-gray-700 gap-2 leading-tight">
          <span className="text-gray-700 font-black text-[15px]">✓</span>
          On-ground operations & show management
        </li>
        <li className="flex items-start gap-2 text-gray-700 leading-tight">
          <span className="text-gray-700 font-black text-[15px]">✓</span>
          Guest registration & hospitality
        </li>
        <li className="flex items-start text-gray-700 gap-2 leading-tight">
          <span className="text-gray-700 font-black text-[15px]">✓</span>
          Post-event coverage
        </li>
      </ul>
    </div>
  </div>
</div>
   </div>
    </section>
  );
};

export default CaseStudyHero;

