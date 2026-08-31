import React from "react";

const DRIFTERS = [
  { left: "4%", top: "18%", y: "-20px", scale: 0.88, duration: "26s", delay: "-9s", opacity: 0.28 },
  { left: "20%", top: "62%", y: "16px", scale: 0.58, duration: "34s", delay: "-19s", opacity: 0.2 },
  { left: "39%", top: "26%", y: "-14px", scale: 0.74, duration: "31s", delay: "-6s", opacity: 0.24 },
  { left: "57%", top: "72%", y: "20px", scale: 0.62, duration: "38s", delay: "-28s", opacity: 0.18 },
  { left: "73%", top: "22%", y: "-18px", scale: 0.92, duration: "29s", delay: "-16s", opacity: 0.3 },
  { left: "91%", top: "54%", y: "14px", scale: 0.52, duration: "36s", delay: "-23s", opacity: 0.18 },
] as const;

export function LivingOrigamiBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_62%,rgba(139,92,246,0.16),transparent_48%)]" />

      {DRIFTERS.map((drifter, index) => (
        <div
          key={index}
          className={`rizm-origami-drifter ${index > 3 ? "rizm-origami-optional" : ""}`}
          style={
            {
              left: drifter.left,
              top: drifter.top,
              "--drift-y": drifter.y,
              "--scale": drifter.scale,
              "--duration": drifter.duration,
              "--delay": drifter.delay,
              "--opacity": drifter.opacity,
            } as React.CSSProperties
          }
        >
          <div className="rizm-origami">
            <span className="rizm-origami-face rizm-origami-core" />
            <span className="rizm-origami-face rizm-origami-left" />
            <span className="rizm-origami-face rizm-origami-right" />
            <span className="rizm-origami-face rizm-origami-tail" />
          </div>
        </div>
      ))}
    </div>
  );
}
