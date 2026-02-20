
import Image from "next/image"
import Navbar from "../layout/Navbar";

const AboutSection = () => {
  return (  
<>
<Navbar/>
    <section
  className="
    w-full overflow-x-hidden py-16 md:py-24
  bg-[linear-gradient(90deg,#FFFFFF_0%,#FFF9F4_65%,#FFE8D2_88%,#FFD0A3_100%)]
  "
>
     <div className="container mx-auto px-6 md:px-12 lg:px-20">
        <div className="flex flex-col md:flex-row items-center justify-center gap-12 lg:gap-20 w-full">

          <div className="w-full md:w-1/2 flex justify-center">
            <div className="relative w-full max-w-[480px] rounded-[48px] overflow-hidden shadow-2xl transition-transform duration-500 hover:scale-[1.02]">
              <Image
                src="/images/Girl.webp"
                alt="About Us"
                width={480}
                height={640}
                className="w-full h-auto object-cover"
                priority
              />
            </div>
          </div>

          <div className="w-full md:w-1/2 flex flex-col justify-center gap-6">        
     
<div className="flex justify-start">
  {/* Border gradient wrapper */}
  <div
    className="p-[1.5px] rounded-full
    bg-[linear-gradient(to_right,rgba(255,197,151,1),rgba(255,254,252,1))]"
  >
    {/* Inner button */}
    <button
      className="
        px-6 md:px-8 py-3 rounded-full
        text-gray-600 font-medium
        bg-[linear-gradient(to_right,rgba(255,255,255,1)_0%,rgba(255,245,238,1)_40%,rgba(255,237,223,1)_100%)]
        transition
      "
    >
      Who We Are
    </button>
  </div>
</div>



            <h2 className="font-sans font-normal text-black text-[32px] sm:text-[38px] md:text-[44px] lg:text-[52px] leading-[1.1] tracking-tight">
              We Bring Your Event Vision <br /> To Life Beautifully
            </h2>

            {/* Paragraphs - Muted text with better spacing */}
            <div className="flex flex-col gap-5 text-[#4A4A4A] text-[15px] md:text-[16px] leading-[1.6]">
              <p>
                Founded in 2017, Sutra Marketing and Events LLP set out with a passion for becoming a premier experiential marketing firm. At Sutra, we don’t just host events; we craft experiences that become cherished memories.
              </p>

              <p>
                We focused on designing meaningful experiences for brands and their audiences, combining strategic thinking, crafted creativity, and flawless execution to convert ideas into memorable, measurable outcomes.
              </p>
            </div>

            {/* Bullet List - Icons and spacing from image */}
            <ul className="flex flex-col gap-4 mt-4">
              {[
                "Complete Event Planning, Start to Finish",
                "Signature Designs Tailored to Your Vision",
                "Flawless Execution With a Professional Touch"
              ].map((text, index) => (
                <li key={index} className="flex items-start gap-2 text-[#1A1A1A] font-medium text-[15px]">
                  <div className="mt-1 flex-shrink-0">
                    <Image src="/images/vector.webp" alt="Check" width={18} height={18} />
                  </div>
                  {text}
                </li>
              ))}
            </ul>

          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export default AboutSection;

