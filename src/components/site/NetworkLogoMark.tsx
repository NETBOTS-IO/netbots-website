import { cn } from "@/lib/utils";
import { NETBOTS_EDGES, NETBOTS_NODES } from "./networkLogoGeometry";

export function NetworkLogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1000 1000"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      <g stroke="currentColor" strokeWidth={32} strokeLinecap="round">
        {NETBOTS_EDGES.map((edge, idx) => (
          <line key={idx} x1={edge.x1} y1={edge.y1} x2={edge.x2} y2={edge.y2} />
        ))}
      </g>
      <g fill="currentColor">
        {NETBOTS_NODES.map((node, idx) => (
          <circle key={idx} cx={node.cx} cy={node.cy} r={node.r} />
        ))}
      </g>
    </svg>
  );
}

/**
 * Lightweight, GPU-composited animated right-anchored watermark for dark `ink-glow` panels.
 */
export function DarkPanelWatermark({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute -right-12 top-1/2 -translate-y-1/2 select-none text-brand opacity-[0.075] [mask-image:radial-gradient(circle_at_center,black_22%,transparent_72%)] sm:-right-8",
        className,
      )}
    >
      <NetworkLogoMark className="watermark-breathe size-[22rem] sm:size-[28rem] lg:size-[32rem]" />
    </div>
  );
}
