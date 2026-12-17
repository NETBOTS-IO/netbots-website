"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";

import type { TeamMember } from "@/content/site";
import { cn } from "@/lib/utils";

function TeamSliderCard({
  member,
  isClone,
}: {
  member: TeamMember;
  isClone: boolean;
}) {
  const initials = member.name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <div
      aria-hidden={isClone ? "true" : undefined}
      className="group flex w-[15.5rem] shrink-0 flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-card transition-transform duration-200 hover:-translate-y-1 sm:w-[16.5rem]"
    >
      <div className="aspect-square w-full overflow-hidden bg-ink">
        {member.photo ? (
          <img
            src={member.photo}
            alt={isClone ? "" : `${member.name} - ${member.role} at NetBots`}
            loading="lazy"
            width={512}
            height={512}
            className="size-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="ink-glow flex size-full items-center justify-center text-ink-foreground">
            <span className="font-display text-4xl font-medium tracking-wider text-brand">
              {initials}
            </span>
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <span className="eyebrow text-[0.68rem] text-brand-strong">{member.department}</span>
        <h3 className="mt-1.5 text-lg font-medium text-foreground">{member.name}</h3>
        <p className="mt-1 text-sm leading-snug text-muted-foreground">{member.role}</p>
        {member.bio ? (
          <p className="mt-2.5 line-clamp-4 text-xs leading-relaxed text-muted-foreground">
            {member.bio}
          </p>
        ) : null}
      </div>
    </div>
  );
}

export function TeamCarouselSlider({
  members,
  direction = "left",
  durationSeconds = 44,
}: {
  members: TeamMember[];
  direction?: "left" | "right";
  durationSeconds?: number;
}) {
  const [paused, setPaused] = useState(false);

  const trackClass = direction === "right" ? "marquee-track-right" : "marquee-track-left";

  return (
    <div
      className="relative mt-10 overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Soft edge fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-background to-transparent sm:w-16" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-background to-transparent sm:w-16" />

      <div className="overflow-x-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div
          className={cn(trackClass, "gap-5", paused && "marquee-paused")}
          style={{ animationDuration: `${durationSeconds}s` }}
        >
          {[...members, ...members].map((member, idx) => {
            const isClone = idx >= members.length;
            return (
              <TeamSliderCard
                key={`${member.name}-${idx}`}
                member={member}
                isClone={isClone}
              />
            );
          })}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-end gap-1.5 font-mono text-[11px] text-muted-foreground">
        {paused ? (
          <>
            <Pause className="size-3 text-brand-strong" aria-hidden="true" />
            <span>Paused on hover</span>
          </>
        ) : (
          <>
            <Play className="size-3 text-brand-strong" aria-hidden="true" />
            <span>Hover any card to pause</span>
          </>
        )}
      </div>
    </div>
  );
}
