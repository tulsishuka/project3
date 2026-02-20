export default function GlowText() {
  return (
    <div className="relative mt-16 mb-10 pointer-events-none select-none">
      <div className="relative z-10 overflow-hidden h-[5vw]">
        <h1 className="text-center text-[14vw] font-normal leading-none tracking-tight text-white">
          SUTRA 360
        </h1>
      </div>

      <div className="relative overflow-hidden h-[5vw] -mt-[0.03vw]">
        <div className="-mt-[5.2vw]">
          <h1 className="text-center text-[14vw] font-normal leading-none tracking-tight text-white opacity-50 blur-[10px] md:blur-[5px]">
            SUTRA 360
          </h1>
        </div>
      </div>
      
    </div>
  );
}
