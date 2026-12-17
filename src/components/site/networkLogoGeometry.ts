export type NetworkEdge = {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  delay: string;
};

export type NetworkNode = {
  cx: number;
  cy: number;
  r: number;
  dx: string;
  dy: string;
  delay: string;
};

export const NETBOTS_EDGES: NetworkEdge[] = [
  // Wave A: Central Diamond
  { x1: 500, y1: 415, x2: 344, y2: 540, delay: "3.00s" },
  { x1: 500, y1: 415, x2: 656, y2: 540, delay: "3.00s" },
  { x1: 344, y1: 540, x2: 500, y2: 665, delay: "3.18s" },
  { x1: 656, y1: 540, x2: 500, y2: 665, delay: "3.18s" },
  // Wave B: Upper & Lower Cross Radiating Edges
  { x1: 500, y1: 415, x2: 180, y2: 200, delay: "3.50s" },
  { x1: 500, y1: 415, x2: 820, y2: 200, delay: "3.50s" },
  { x1: 344, y1: 540, x2: 180, y2: 200, delay: "3.68s" },
  { x1: 656, y1: 540, x2: 820, y2: 200, delay: "3.68s" },
  // Wave C: Mid-Outer Wings & Bottom Support
  { x1: 344, y1: 540, x2: 60, y2: 312, delay: "3.92s" },
  { x1: 656, y1: 540, x2: 940, y2: 312, delay: "3.92s" },
  { x1: 344, y1: 540, x2: 184, y2: 838, delay: "4.10s" },
  { x1: 656, y1: 540, x2: 816, y2: 838, delay: "4.10s" },
  { x1: 500, y1: 665, x2: 184, y2: 838, delay: "4.25s" },
  { x1: 500, y1: 665, x2: 816, y2: 838, delay: "4.25s" },
  // Wave D: Outer Crown, Side Arms & Bottom Apex Stem
  { x1: 500, y1: 72, x2: 375, y2: 203, delay: "4.45s" },
  { x1: 500, y1: 72, x2: 625, y2: 203, delay: "4.45s" },
  { x1: 375, y1: 203, x2: 72, y2: 520, delay: "4.60s" },
  { x1: 625, y1: 203, x2: 928, y2: 520, delay: "4.60s" },
  { x1: 72, y1: 520, x2: 126, y2: 682, delay: "4.65s" },
  { x1: 928, y1: 520, x2: 874, y2: 682, delay: "4.65s" },
  { x1: 500, y1: 665, x2: 500, y2: 928, delay: "4.65s" },
];

export const NETBOTS_NODES: NetworkNode[] = [
  // Inner Diamond Nodes
  { cx: 500, cy: 415, r: 50, dx: "0px", dy: "-520px", delay: "0.80s" },
  { cx: 500, cy: 665, r: 50, dx: "0px", dy: "520px", delay: "0.85s" },
  { cx: 344, cy: 540, r: 50, dx: "-680px", dy: "60px", delay: "0.95s" },
  { cx: 656, cy: 540, r: 50, dx: "680px", dy: "60px", delay: "0.95s" },
  // Middle Ring Nodes
  { cx: 375, cy: 203, r: 46, dx: "-540px", dy: "-420px", delay: "1.25s" },
  { cx: 625, cy: 203, r: 46, dx: "540px", dy: "-420px", delay: "1.25s" },
  { cx: 180, cy: 200, r: 70, dx: "-760px", dy: "-380px", delay: "1.45s" },
  { cx: 820, cy: 200, r: 70, dx: "760px", dy: "-380px", delay: "1.45s" },
  { cx: 184, cy: 838, r: 70, dx: "-740px", dy: "400px", delay: "1.60s" },
  { cx: 816, cy: 838, r: 70, dx: "740px", dy: "400px", delay: "1.60s" },
  // Outer Perimeter & Apex Nodes
  { cx: 60, cy: 312, r: 46, dx: "-840px", dy: "-160px", delay: "1.80s" },
  { cx: 940, cy: 312, r: 46, dx: "840px", dy: "-160px", delay: "1.80s" },
  { cx: 72, cy: 520, r: 70, dx: "-880px", dy: "40px", delay: "1.92s" },
  { cx: 928, cy: 520, r: 70, dx: "880px", dy: "40px", delay: "1.92s" },
  { cx: 126, cy: 682, r: 46, dx: "-820px", dy: "260px", delay: "2.02s" },
  { cx: 874, cy: 682, r: 46, dx: "820px", dy: "260px", delay: "2.02s" },
  { cx: 500, cy: 72, r: 70, dx: "0px", dy: "-620px", delay: "2.12s" },
  { cx: 500, cy: 928, r: 70, dx: "0px", dy: "620px", delay: "2.12s" },
];
