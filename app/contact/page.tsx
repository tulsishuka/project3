"use client";

import { Mail, Phone, MapPin } from "lucide-react";
import Navbar from "../components/layout/Navbar";
import Image from "next/image";
import Footer from "../components/layout/Footer";

export default function ContactPage() {
  return (
    <>
      <Navbar />
   
      <section className="relative min-h-screen py-12 md:py-24 px-6 md:px-12 lg:px-24 bg-gradient-to-br from-[#FFEFE1] via-[#FFF6EB] to-[#FFFFFF]">

        <div className="max-w-7xl mx-auto mt-10">
          
          {/* MAIN GRID: Info and Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24 items-start relative z-10">
            
            {/* LEFT – CONTACT INFO */}
            <div className="lg:col-span-7 pt-4">
              <h1 className="text-[48px] md:text-[64px] font-medium text-[#111111] leading-tight mb-6">
                Contact Us
              </h1>
              <p className="text-[18px] md:text-[20px] text-[#111111] opacity-80 leading-relaxed max-w-[580px] mb-12">
                Get in touch with Sutraa Events for bookings, event inquiries,
                vendor partnerships, or creative collaborations. Our team is
                always ready to assist you.
              </p>

              <div className="space-y-10">
                <div className="flex items-start gap-4">
                  <div className="mt-1 opacity-70">
                    <Mail size={24} strokeWidth={2.5} className="w-[23px] h-[17px] text-gray-700"/>
                  </div>
                  <div>
                    <p className="text-[18px] font-medium text-black opacity-70 leading-none mb-2">Email</p>
                    <p className="text-[22px] md:text-[24px] font-medium text-[#1C1C1C]">info@sutraa.in</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="mt-1 opacity-70">
                    <Phone size={24} strokeWidth={2.5} className="w-[33px] h-[17px] text-gray-700" />
                  </div>
                  <div>
                    <p className="text-[18px] font-medium text-black opacity-70 leading-none mb-2">Phone</p>
                    <p className="text-[15px] md:text-[24px] font-medium text-[#1C1C1C]">+91 9267994991</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="mt-1 opacity-70">
                    <MapPin size={24} strokeWidth={2.5} className="w-[23px] h-[17px] text-gray-700"/>
                  </div>
                  <div>
                    <p className="text-[18px] font-medium text-black opacity-70 leading-none mb-2">Address</p>
                    <p className="text-[22px] md:text-[24px] font-medium text-[#1C1C1C] leading-snug max-w-[400px]">
                      C-24, Sector-2, Noida, Uttar Pradesh - 201301
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT – FORM CARD */}
            <div className="lg:col-span-5 bg-[#FFEFE1] rounded-[32px] p-8 md:p-10 shadow-sm border border-white/40">
              <h3 className="text-[24px] font-medium text-black mb-2">
                Send Us Your Requirement
              </h3>
              <p className="text-[14px] text-gray-600 mb-8">
                Please select the type of inquiry so we can assist you better.
              </p>

              <form className="space-y-4 flex flex-col bg-[rgba(255, 241, 229, 1)]">
                <div className="relative">
                  <select className="w-full bg-white rounded-[12px] px-4 py-4 text-[15px] outline-none text-gray-500 appearance-none shadow-sm">
                    <option className="text-black">Inquiry Type</option>
                    <option>Wedding</option>
                    <option>Corporate Event</option>
                    <option>Brand Activation</option>
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
                    <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                      <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                    </svg>
                  </div>
                </div>

                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full bg-white rounded-[12px] px-4 py-4 text-[15px] outline-none text-gray-700 shadow-sm placeholder:text-gray-400"
                />

                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full bg-white rounded-[12px] px-4 py-4 text-[15px] outline-none text-gray-700 shadow-sm placeholder:text-gray-400"
                />

                <input
                  type="text"
                  placeholder="Phone / WhatsApp"
                  className="w-full bg-white rounded-[12px] px-4 py-4 text-[15px] outline-none text-gray-700 shadow-sm placeholder:text-gray-400"
                />

                <textarea
                  placeholder="Tell us about your event!"
                  rows={4}
                  className="w-full min-h-[146px] bg-white rounded-[12px] px-4 py-4 text-[15px] outline-none resize-none text-gray-700 shadow-sm placeholder:text-gray-400"
                />

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full sm:w-[177px] h-[51px] bg-[#F05B10] hover:bg-[#d94d0a] transition-colors text-white rounded-[25.07px] text-[15px] font-medium shadow-md"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* BOTTOM SECTION */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center pt-20">
            <div className="relative w-full aspect-[16/10] md:aspect-[16/9] rounded-[32px] overflow-hidden shadow-sm ring-8 ring-white/50">
              <Image
                src="/images/Image.webp"
                alt="Map View"
                fill
                className="object-cover"
              />
            </div>

            <div>
              <p className="text-[16px] font-bold text-black tracking-wide mb-4">Our Location</p>
              <h2 className="text-[40px] md:text-[48px] text-black mb-8 leading-tight">
                Connecting Near and Far
              </h2>

              <div className="text-[18px] md:text-[20px] text-[#111111] opacity-90 space-y-1">
                <p>Sutraa Events</p>
                <p>E-3, First Floor, Sector 63</p>
                <p>Noida, Uttar Pradesh</p>
                <p>India</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Footer/>
    </>
  );
}