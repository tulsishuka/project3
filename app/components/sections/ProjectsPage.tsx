


"use client";
import Image from "next/image";

const projects = [
  {
    title: "KRISHI MELA' JHARKHAND 2024",
    description: `A Pradhan Mantri Fasal Bima Yojna Awareness Program. Jharkhand's Chief Minister, Mr. Arjun Munda, inaugurated the Krishi Mela, with a focus on raising farmer awareness about the PMFBY Scheme. ICICI Lombard chose us as their go-to partner to set up an interactive booth at the event, alongside other insurers.`,
    mission: `To directly engage with 500+ farmers, sparking vital conversations about the scheme's benefits.`,
    image: "/images/society3.webp",
  },
  {
    title: "TATA AIG GENERAL INSURANCE - Insurance Awareness Workshop 2024",
    description: `TATA AIG, a leader in Maharashtra's general insurance, hosted its first Sarpanch Workshop in Radha Nagari, Kolhapur, as part of IRDAI's State Insurance Plan. With over 50+ Sarpanches in attendance, we executed a range of tasks, from venue selection, sending e-invites to door-to-door outreach and tele-calling.`,
    mission: `To educate local Sarpanches on insurance awareness and IRDAI’s State Insurance Plan.`,
    image: "/images/society2.webp",
  },
  {
    title: "RURAL MARKETING - ICICI LOMBARD – 2022-23",
    description: `During 2022-2023 and 2023-2024, we spearheaded a series of dynamic Below-the-Line (BTL) marketing campaigns for ICICI Lombard under the Pradhan Mantri Fasal Bima Yojna across Maharashtra and Karnataka. Through interactive activities and direct farmer interactions, we effectively raised awareness and facilitated enrollment.`,
    mission: `To raise awareness and enroll farmers in PMFBY through interactive BTL campaigns.`,
    image: "/images/society.webp",
  },
];

export default function ProjectsPage() {
  return (
    <section className="bg-white py-24 px-6 md:px-12 lg:px-24">
   

      <div className="flex flex-col items-center justify-center text-center max-w-[100vw] md:max-w-[1200px] mx-auto mb-16 px-4">
  <button className="px-8 md:px-11 py-3 rounded-full text-gray-600 border border-orange-300 
    bg-gradient-to-r from-orange-100 to-white 
    hover:from-orange-200 hover:to-gray-100 transition mb-5">
    Our Work
  </button>

  <h2 className="text-3xl md:text-5xl lg:text-6xl font-medium leading-snug text-black">
    From Concept To Celebration, Where Your Dreams Take Center Stage
  </h2>
</div>


      {/* PROJECTS */}
      <div className="space-y-24 max-w-[1200px] mx-auto">
        {projects.map((project, index) => (
          <div
            key={index}
            className={`flex flex-col lg:flex-row items-center gap-8 ${
              index % 2 !== 0 ? "lg:flex-row-reverse" : ""
            }`}
          >
           
            <div className="w-full lg:w-1/2">
  <Image
    src={project.image}
    alt={project.title}
    width={600}   
    height={400}  
    className="rounded-xl object-cover w-full h-auto lg:h-[42vh]"
  />
</div>


            <div className="lg:w-1/2 text-left">
              <h3 className="text-xl md:text-4xl font-Haas font-medium text-black mb-3">
                {project.title}
              </h3>
              <p className="text-gray-700 mb-3 font-Haas"><span className="font-semibold text-black">Description:</span>{project.description}</p>
              {project.mission && (
                <p className="text-gray-700 italic">
                  <strong className="font-semibold text-black">Our mission:</strong> {project.mission}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* VIEW MORE BUTTON */}
      <div className="mt-16 text-center">
       
       

<button
  className="
    inline-flex items-center gap-3
    px-3 py-2 rounded-full
    text-[15px] font-medium text-gray-800
    bg-gradient-to-r from-orange-100 via-white to-gray-50
    hover:from-orange-200 hover:via-white hover:to-gray-100
    shadow-sm hover:shadow-md
    
  "
>
  <span>View More</span>

  <span
    className="
      flex items-center justify-center
      w-9 h-9 md:w-9 md:h-9

      rounded-full
      
      bg-[#222222]
      text-white text-base font-bold
    "
  >
    ↓
  </span>
</button>



      </div>
    </section>
  );
}
