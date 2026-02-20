
// team/TeamCard.tsx
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Member } from "@/app/data/teamData";

type Props = {
  member: Member;
  onClick: () => void; // click handler to open modal
};

export default function TeamCard({ member, onClick }: Props) {
  return (
    <div className="relative aspect-[1/1.2] w-full max-w-[380px] rounded-[32px] bg-[#57387C] overflow-hidden group">
      
      {/* 1. The Arch Background Layer */}
      <div className="absolute inset-0 flex justify-center items-end">
        <div 
          className="w-[85%] h-[85%] rounded-t-full bg-gradient-to-t from-[#F05B10] via-[#57387C] to-transparent opacity-90"
          style={{
            background: 'linear-gradient(0deg, rgba(240,91,16,1) 0%, rgba(87,56,124,1) 50%, rgba(87,56,124,0) 100%)'
          }}
        />
      </div>

      {/* 2. Person Image */}
      <div className="absolute inset-0 z-10 flex items-end justify-center">
        <Image
          src={member.image}
          alt={member.name}
          width={400}
          height={500}
          className="object-contain w-full h-[95%] transition-transform duration-500 group-hover:scale-105"
          priority
        />
      </div>

      {/* 3. Glassmorphism Info Bar */}
      <div className="absolute bottom-4 left-4 right-4 z-20 flex items-center justify-between bg-white/10 backdrop-blur-xl border border-white/20 rounded-[24px] p-4 shadow-2xl">
        <div className="flex flex-col min-w-0">
          <span className="text-black text-[18px] font-semibold leading-tight truncate">
            {member.name}
          </span>
          <span className="text-black/90 text-[13px] font-medium leading-tight mt-1 truncate">
            {member.role}
          </span>
        </div>

        {/* Arrow Button */}
        <button
          onClick={onClick} // triggers parent modal
          className="flex-shrink-0 w-11 h-11 rounded-full bg-white flex items-center justify-center transition-all duration-300 hover:bg-[#F05B10] hover:scale-110 group/btn shadow-lg"
        >
          <ArrowRight 
            size={20} 
            className="text-black group-hover/btn:text-white transition-colors" 
            strokeWidth={2.5}
          />
        </button>
      </div>
    </div>
  );
}
