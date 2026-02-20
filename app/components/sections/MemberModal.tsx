
"use client";

import { X } from "lucide-react";
import { Member } from "@/app/data/teamData";

type Props = {
  member: Member | null;
  onClose: () => void;
};

export function MemberModal({ member, onClose }: Props) {
  if (!member) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4">
   
        <div
        className="
          relative max-w-[600px] w-full max-h-[90vh] overflow-y-auto
          rounded-[32px]
          bg-white
          /* Updated gradient for a darker, more spread orange glow from top-right */
          bg-[radial-gradient(circle_at_100%_0%,_#FFD6B0_0%,_#FFE2C8_25%,_#FFF7F0_50%,_#FFFFFF_80%)]
          shadow-[0_32px_90px_rgba(0,0,0,0.25)]
          px-8 md:px-12 py-10 md:py-14
        "
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-8 text-[#111111] hover:opacity-60 transition-opacity"
          aria-label="Close"
        >
          <X size={28} strokeWidth={1.5} />
        </button>

        {/* Header Section */}
        <div className="mb-10">
          <h3 className="text-[40px] md:text-[48px] font-normal tracking-tight text-[#111111] leading-tight">
            {member.name}
          </h3>
          <p className="mt-0 text-lg md:text-xl font-medium text-[#F05B10]">
            {member.role}
          </p>
          <p className="mt-2 text-lg md:text-xl text-[#666666] font-light leading-relaxed">
            {member.bioTitle}
          </p>
        </div>

        {/* Content Sections */}
        <div className="space-y-8 text-[16px] md:text-[18px] leading-[1.7] text-[#444444]">
          {/* Professional Profile */}
          <section>
            <h4 className="text-[22px] md:text-[24px] font-[600] text-[#111111] mb-1">
              Professional Profile
            </h4>
            <p className="font-light">
              {member.profile}
            </p>
          </section>

          {/* Beyond the Role */}
          <section>
            <h4 className="text-[22px] md:text-[24px] font-[600]  text-[#111111] mb-1">
              Beyond the Role
            </h4>
            <p className="font-light">
              {member.beyond}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}