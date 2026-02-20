
"use client";
import Image from "next/image";

export default function EventFormSection() {
  return (
    <section className="bg-white px-6 py-16 sm:px-8 md:py-24">
      {/* Heading - Controlled width for better readability */}
      <div className="max-w-[1200px] mx-auto mb-16 md:mb-20">
        <h2 className="text-4xl sm:text-5xl md:text-4xl lg:text-7xl xl:text-[76px] font-medium leading-[1.1] text-[#111111] mb-6 tracking-tight">
          Let’s Bring Your Event Vision
        </h2>
        <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-[700px] leading-relaxed">
          Our all-in-one approach makes it simple to plan, manage, and promote
          events — with on-site execution and guest-first hospitality built in.
        </p>
      </div>

      {/* Main grid - items-stretch ensures columns are equal height */}
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-3 lg:gap-20 items-stretch">
        
       
     
<div className="flex flex-col md:flex-row md:flex-wrap justify-between py-2 md:gap-4 lg:gap-6">
  {/* Feature 1 */}
  <div className="flex flex-col items-start gap-2 mb-4 md:mb-0">
    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#FFEFE1] text-orange-500">
      <Image 
        src="/icons/music.webp" 
        alt="Music Icon" 
        width={32} 
        height={32} 
        className="w-7 h-auto object-contain" 
      />
    </div>
    <div className="flex flex-col gap-2">
      <h3 className="text-xl md:text-[25px] font-medium text-[#111111] leading-tight">
        Plan and market event
      </h3>
      <p className="text-[15px] md:text-[17px] text-gray-600 max-w-[380px] leading-relaxed">
        Streamlined scheduling and targeted promotion tools to reach the right audience.
      </p>
    </div>
  </div>

  {/* Feature 2 */}
  <div className="flex flex-col items-start gap-2 py-4 lg:py-0 mb-4 md:mb-0">
    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#FFEFE1] text-orange-500">
      <Image 
        src="/icons/mans.webp" 
        alt="Management Icon" 
        width={32} 
        height={32} 
        className="w-6 h-auto object-contain" 
      />
    </div>
    <div className="flex flex-col gap-2">
      <h3 className="text-xl md:text-[25px] font-medium text-[#111111] leading-tight">
        Easily manage events on-site
      </h3>
      <p className="text-[15px] md:text-[17px] text-gray-600 max-w-[380px] leading-relaxed">
        Coordination, check-in and technical production handled by our experienced crew.
      </p>
    </div>
  </div>

  {/* Feature 3 */}
  <div className="flex flex-col items-start gap-2">
    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#FFEFE1] text-orange-500">
      <Image 
        src="/icons/group.webp" 
        alt="Group Icon" 
        width={32} 
        height={32} 
        className="w-6 h-auto object-contain" 
      />
    </div>
    <div className="flex flex-col gap-2">
      <h3 className="text-xl md:text-[25px] font-medium text-[#111111] leading-tight">
        Engage with your audience
      </h3>
      <p className="text-[15px] md:text-[17px] text-gray-600 max-w-[380px] leading-relaxed">
        Real-time feedback, immersive activations and hospitality that amplifies guest experience.
      </p>
    </div>
  </div>
</div>



     
        <div className="flex justify-end w-full px-4 md:px-0">
  <div className="w-full max-w-md md:max-w-[550px] rounded-[32px] bg-[#FFEFE1] p-6 md:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.04)]">
    <form className="space-y-6">
      <div>
        <label className="mb-2 block text-sm md:text-[13px] font-medium text-black ml-1">
          Your Name
        </label>
        <input
          type="text"
          className="w-full rounded-2xl border border-[#F8D9BF] bg-white px-4 py-3 md:px-5 md:py-4 text-gray-800 outline-none focus:border-[#F47F2C] focus:ring-1 focus:ring-[#F47F2C] transition-all"
          placeholder=""
        />
      </div>

      <div>
        <label className="mb-2 block text-sm md:text-[13px] font-medium text-black ml-1">
          Email Address
        </label>
        <input
          type="email"
          className="w-full rounded-2xl border border-[#F8D9BF] bg-white px-4 py-3 md:px-5 md:py-4 text-gray-800 outline-none focus:border-[#F47F2C] focus:ring-1 focus:ring-[#F47F2C] transition-all"
          placeholder=""
        />
      </div>

      <div>
        <label className="mb-2 block text-sm md:text-[13px] font-medium text-black ml-1">
          Phone / WhatsApp
        </label>
        <input
          type="text"
          className="w-full rounded-2xl border border-[#F8D9BF] bg-white px-4 py-3 md:px-5 md:py-4 text-gray-800 outline-none focus:border-[#F47F2C] focus:ring-1 focus:ring-[#F47F2C] transition-all"
          placeholder=""
        />
      </div>

      <div>
        <label className="mb-2 block text-sm md:text-[13px] font-medium text-black ml-1">
          Tell us about your event!
        </label>
        <textarea
          rows={4}
          className="w-full rounded-2xl border border-[#F8D9BF] bg-white px-4 py-3 md:px-5 md:py-4 text-gray-800 outline-none resize-none focus:border-[#F47F2C] focus:ring-1 focus:ring-[#F47F2C] transition-all"
          placeholder=""
        />
      </div>

      <div className="pt-2 flex justify-center md:justify-start">
        <button
          type="submit"
          className="w-full md:w-auto inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#FF8A3C] to-[#FF5A1F] px-6 py-3 text-sm md:text-[15px] font-normal text-white shadow-[0_12px_24px_rgba(255,90,31,0.3)] hover:brightness-105 active:scale-[0.98] transition-all"
        >
          Send Message
        </button>
      </div>
    </form>
  </div>
</div>

      </div>
    </section>
  );
}