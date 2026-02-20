
"use client";

import { useState } from "react";
import { teamMembers, Member } from "@/app/data/teamData";
import TeamCard from "./TeamCard";
import { MemberModal } from "../sections/MemberModal"; // adjust path if needed

export default function Team() {
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);

  return (
    <section className="bg-white py-24 px-6 lg:px-24">
      {/* Heading */}
      <div className="max-w-5xl mb-16">
        <h2 className="text-[40px] md:text-[56px] font-medium leading-tight text-black">
          Meet The Creative Force
          <br />
          Behind Every Show
        </h2>

        <p className="mt-4 max-w-xl text-gray-700">
          Meet the people whose expertise, dedication, and artistic vision ensure
          every Sutraa event is crafted with care, elegance, and a deep
          understanding of our audience.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {teamMembers.map((member) => (
          <TeamCard
            key={member.id}
            member={member}
            onClick={() => setSelectedMember(member)} // pass handler to card
          />
        ))}
      </div>

      {/* Member Modal */}
      <MemberModal
        member={selectedMember}
        onClose={() => setSelectedMember(null)}
      />
    </section>
  );
}
