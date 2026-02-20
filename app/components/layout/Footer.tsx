"use client";
import Image from "next/image";
import { FaInstagram, FaYoutube, FaTwitter, FaFacebookF } from "react-icons/fa";
import { MdEmail, MdLocationOn, MdPhone } from "react-icons/md";

export default function Footer() {
  return (
    <footer className="relative w-full  bg-[rgba(30, 28, 26, 1)] text-white pt-20 pb-10 px-6 md:px-20 overflow-hidden font-sans">
      
      {/* Top Content Grid */}
      <div className="relative z-20 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
        
        {/* Left Section */}
        <div className="space-y-8">
          <div className="flex flex-col gap-4">
            <Image
              src="/images/sutra.webp" // Ensure path is correct
              alt="Sutra Logo"
              width={80}
              height={50}
              className="object-contain"
            />
            
            {/* Subscription Form */}
            <div className="flex items-center gap-2">
              <input
                type="email"
                placeholder="Example@com"
                className="w-54 px-6 py-3 rounded-full bg-[#262626] text-sm text-white placeholder-gray-200 outline-none border border-transparent focus:border-gray-600 transition"
              />
             {/* <div className="relative mt-16 mb-10 pointer-events-none select-none"> */}
  
   <button className="px-6 py-3 rounded-full bg-gradient-to-r from-[#ff7e21] to-[#f25c05] text-sm font-medium hover:opacity-90 transition mt-2 sm:mt-0">
                Join for free
              </button>
  
{/* </div> */}

            </div>
          </div>

          {/* Social Icons */}
          <div className="flex gap-2 ">
            <SocialIcon><FaInstagram size={18} className="" /></SocialIcon>
            <SocialIcon><FaYoutube size={18} /></SocialIcon>
            <SocialIcon><FaTwitter size={18} /></SocialIcon>
            <SocialIcon><FaFacebookF size={18} /></SocialIcon>
          </div>
        </div>

        {/* Right Section */}
        <div className="space-y-6 md:justify-self-end text-left w-full md:w-auto">
          <h3 className="text-2xl font-light  text-[rgba(255, 255, 255, 1)]  tracking-wide mb-8">Contacts Us Now</h3>

          <div className="space-y-5">
            <div className="flex items-center gap-4 text-[rgba(255, 255, 255, 1)]">
              <MdEmail className="text-xl" />
              <span className="text-[15px]">info@sutraa.in</span>
            </div>

            <div className="flex items-center gap-4 text-[rgba(255, 255, 255, 1)]">
              <MdPhone className="text-xl" />
              <span className="text-[15px]">+91 9267994991</span>
            </div>

            <div className="flex items-start gap-4 text-[rgba(255, 255, 255, 1)]">
              <MdLocationOn className="text-xl mt-1" />
              <span className="text-[15px] leading-relaxed">
                C-24, Sector 2, Noida, Uttar Pradesh - 201301
              </span>
            </div>
          </div>
        </div>
      </div>


 <div className="relative mt-16 mb-10 pointer-events-none select-none">
  
  <div className="relative z-5 overflow-hidden h-[5vw]">
    <h1 className="text-center text-[14vw] font-normal leading-none tracking-tight text-[rgba(255, 255, 255, 1)]">
      SUTRA 360
    </h1>
  </div>

  <div className="relative overflow-hidden h-[5vw] -mt-[0.03vw]">
    <div className="-mt-[5.2vw]">
      <h1 className="text-center text-[14vw] font-normal leading-none tracking-tight text-[rgba(255, 255, 255, 1)] opacity-50 blur-[10px] md:blur-[5px]">
        SUTRA 360
      </h1>
    </div>
  </div>
  
</div>




      {/* Copyright */}
      <div className="relative z-20 text-center text-[10px]  tracking-[0.2em] text-gray-200">
        Copyright 2025 @ SUTRA 360 all rights reserved
     </div>
    </footer>
  );
}

 function SocialIcon({ children }: { children: React.ReactNode }) {
  return (
     <div className=" h-9 w-9
    flex items-center justify-center
    rounded-full
    border
    border-[rgba(150,150,150,1)]
    text-gray-300
    hover:border-white
    hover:text-white
    transition">
{children}
    </div>
   );
}

