// components/home/HeroIntro.tsx
type Props = {
  hidden: boolean;
};

export default function HeroIntro({ hidden }: Props) {
  return (
    <div
      className={`absolute inset-0 flex flex-col items-center justify-center text-center transition-opacity duration-700 ${
        hidden ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Title */}
      <h1
        className="
          font-neue font-medium text-white tracking-[0.02em]
          text-[8vw] leading-[10vw]
          sm:text-[10vw] sm:leading-[12vw]
          md:text-[12vw] md:leading-[14vw]
          lg:text-[140px] lg:leading-[210px]
          xl:text-[180px] xl:leading-[270px]
          2xl:text-[215px] 2xl:leading-[325px]
        "
      >
        SUTRA 360
      </h1>

      {/* Subtitle */}
      <p
        className="
          mt-[-3vw] font-neue font-medium tracking-[0.02em] text-white/80
          text-[3vw] leading-[3.5vw]
          sm:text-[3.2vw] sm:leading-[3.8vw]
          md:text-[3.5vw] md:leading-[4vw]
          lg:text-[20px] lg:leading-[24px]
          xl:text-[22px] xl:leading-[26px]
          2xl:text-[26px] 2xl:leading-[28px]
        "
      >
        Choose how you want to explore our expertise
      </p>
    </div>
  );
}
