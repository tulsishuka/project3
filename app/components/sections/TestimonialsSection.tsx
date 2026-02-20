import Image from "next/image";
const ThirdSection = () => {
  const cards = [
    {
            image: "/ThirdImage/Man.webp",

      title: "Corporate Events",
      body:
        "End-to-end planning and execution of professional corporate events that strengthen brand presence and create lasting impact.",
    },


    {
                    image: "/ThirdImage/Celebration.webp",

      title: "Engagement & Internal Experiences",
      body:
        "Thoughtfully designed experiences that motivate teams, strengthen culture, and foster meaningful employee engagement.",
    },


    {
                    image: "/ThirdImage/vq.webp",

      title: "Experimental & Marketing Events",
      body:
        "Immersive, high-impact events designed to engage audiences, amplify brand stories, and drive meaningful customer connections.",
    },



    {
                    image: "/ThirdImage/community.webp",

      title: "Exhibitions & Mice",
      body:
        "Strategic planning and execution of exhibitions, meetings, incentives, conferences, and events that deliver scale, precision, and impact.",
    },
  ];

  return (


 <section className="w-full bg-[#0F0F0F] px-4 py-14 md:py-20 flex justify-center">
      <div className="w-full max-w-7xl flex flex-col items-center">

        <div className="flex flex-col items-center text-center mb-14">

          {/* Button */}
          <div className="mb-4">
           

         
<div className="flex justify-start">
  <button
    className="relative px-6 py-3 rounded-full text-gray-600
    border border-orange-300
    bg-[linear-gradient(to_right,rgba(255,255,255,1)_0%,rgba(255,237,223,1)_100%)]

    overflow-hidden"
  >
    {/* cover half of top border */}
    <span className="absolute top-0 left-1/2 w-1/2 h-[2px] bg-orange-50"></span>

    Who We Do
  </button>
</div>



          </div>

          {/* Heading */}
          <h2 className="text-[rgba(255, 255, 255, 0.83)] font-normal font-Haas text-3xl sm:text-4xl md:text-5xl lg:text-[62px] leading-tight md:leading-[76px] max-w-4xl mb-4">
        
 
            Crafting Digital Experiences <br className="hidden sm:block" />
            That Stand Out
          </h2>

        

       <p
  className="
    max-w-[998px]  /* controls line length */
    mx-auto        /* center horizontally */
    px-4
    font-haas font-medium
    text-[18px]
    leading-[28px]
    tracking-normal
    text-center
    text-white/60
  "
>
  We craft immersive events that engage and captivate audiences by
  blending creativity with strategy—delivering impactful experiences
  from brand activations to corporate events, exhibitions, and
  influencer meets.
</p>

        </div>

        <div className="flex flex-col lg:flex-row w-full gap-10 items-stretch">

          {/* Cards */}
          <div className="flex flex-col gap-6 flex-1 items-center lg:items-start">
            {cards.map((item) => (
              <div
                key={item.title}
              
className="
 w-full max-w-[493px] 
    bg-[#0a0a0a] 
    
    bg-gradient-to-r from-white/[0.08] via-transparent to-white/[0.08]
    
    p-6 
    rounded-[45px] 
    
    
    
    /* Premium inner glow/shadow */
    shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]
    
    flex flex-col gap-2
    transition-all duration-500
    hover:border-white/20 hover:scale-[1.01]
   
  "

              >
                {/* Icon */}
                <div className="w-12 h-12 mb-4 rounded-full bg-white/10 flex items-center justify-center">
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={24}
                    height={24}
                  />
                </div>

                {/* Title */}
                <h3 className=" font-haas font-medium text-white font-medium    text-lg md:text-[22px] leading-[25.71px] mb-2">
                  {item.title}
                </h3>

                {/* Body */}
                <p className="font-haas font-medium   text-white/60 text-sm md:text-base leading-relaxed">
                  {item.body}
                </p>
              </div>

       
            ))}
</div>
          {/* Video */}
          <div className="flex flex-1">
            <div className="
              relative
              w-full
              min-h-[280px]
              sm:min-h-[360px]
              lg:min-h-full
              bg-[#565656]
              rounded-[32px]
              flex items-center justify-center
              shadow-lg
            ">
              <button
                aria-label="Play Video"
                className="h-16 w-16 rounded-full bg-white flex items-center justify-center shadow-md"
              >
                <span
                  className="ml-1 inline-block w-5 h-5"
                  style={{
                    borderStyle: "solid",
                    borderWidth: "10px 0 10px 16px",
                    borderColor: "transparent transparent transparent #565656",
                  }}
                />
              </button>
            </div>
          </div>

        </div>
                

      </div>
    </section>
  );
};

export default ThirdSection;
