
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { HiMenu, HiX } from "react-icons/hi";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showNavbar, setShowNavbar] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = 700; 
      if (window.scrollY > heroHeight) {
        setShowNavbar(false);
      } else {
        setShowNavbar(true);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-[14px] left-1/2 -translate-x-1/2 z-50 w-full px-4 md:px-0 justify-center flex transition-opacity duration-500 ${
        showNavbar ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      <nav className="w-full md:w-[1240px] h-[66px] flex items-center justify-between px-6 bg-[rgba(12,12,12,0.42)] backdrop-blur-md rounded-[60px]">
        {/* <Image
          src="/images/sutra.webp"
          className="px-4 py-1"
          alt="Logo"
          width={90}
          height={100}
        /> */}
        <h2 className="text-xl">NexaWorks</h2>

        <ul className="hidden md:flex h-10 font-helvetica font-normal gap-10 text-[16px] leading-[14.5px] tracking-normal text-center flex items-center justify-center">
          <li className="text-orange-400 font-helvetica">
            <Link href="/">HOME</Link>
          </li >
          <li className="font-normal  ">
            <Link href="/about">SERVICE </Link>
          </li>
          <li>
            <Link href="/work">PORTFOLIO</Link>
          </li>
          <li>
            <Link href="/contact">CONTACT</Link>
          </li>
        </ul>

     
<Link
  href="/contact"

 className="
    hidden md:inline-flex items-center gap-2
    h-[50px]
    px-2
    rounded-full
    font-helvetica font-normal
    text-[14px] leading-[14.5px] tracking-normal
    text-[#222222]
    bg-[linear-gradient(135deg,#FFE7CC_0%,#FFF7EE_55%,#FFFFFF_100%)]
  "

>
  <span className="whitespace-nowrap ">
    Contact Us Now
  </span>

  <span className="
    flex items-center justify-center
    w-[41.44px] h-[41.44px]
    bg-[#222222] text-white
    rounded-full 
    font-semibold
  ">
    →
  </span>
</Link>

        <div className="md:hidden flex items-center">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? (
              <HiX className="w-8 h-8 text-white" />
            ) : (
              <HiMenu className="w-8 h-8 text-white" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-transparent backdrop-blur-md rounded-[20px] mt-4 py-4 px-4 w-[90%] mx-auto flex flex-col gap-4 text-white text-center transition-opacity duration-500">
          <Link href="/" onClick={() => setIsOpen(false)} className="text-orange-400">
            HOME
          </Link>
          <Link href="/about" onClick={() => setIsOpen(false)}>
            ABOUT US
          </Link>
          <Link href="/work" onClick={() => setIsOpen(false)}>
            OUR WORK
          </Link>
          <Link href="/contact" onClick={() => setIsOpen(false)}>
            CONTACT
          </Link>
          {/* <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="mt-2 flex items-center justify-center gap-2 bg-white text-black px-3 py-1.5 rounded-full text-xs md:text-sm font-medium hover:bg-gray-200 transition"
          >
            Contact Us Now
            <span className="flex items-center justify-center w-8 h-8 bg-[rgba(34,34,34,1)] text-white rounded-full text-sm md:text-base">
              →
            </span>
          </Link> */}
        </div>
       
      )}
    </header>
  );
}
