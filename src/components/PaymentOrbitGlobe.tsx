"use client";

import React from "react";
import { Globe } from "./ui/globe";

const paymentLogos = [
  {
    id: "mada",
    href: "/mada-logo.png",
    path: "#orbit-mada",
    width: 108,
    height: 48,
    dur: "18s",
    begin: "-4s",
  },
  {
    id: "visa",
    href: "/visa-logo.jpg",
    path: "#orbit-visa",
    width: 104,
    height: 46,
    dur: "22s",
    begin: "-11s",
  },
  {
    id: "mastercard",
    href: "/mastercard-logo.jpg",
    path: "#orbit-mastercard",
    width: 100,
    height: 48,
    dur: "20s",
    begin: "-15s",
  },
  {
    id: "stc-pay",
    href: "/stc-pay-logo.jpg",
    path: "#orbit-stc-bank",
    width: 114,
    height: 50,
    dur: "25s",
    begin: "-6s",
  },
  {
    id: "tamara",
    href: "/tamara-logo.png",
    path: "#orbit-tamara",
    width: 112,
    height: 48,
    dur: "21s",
    begin: "-13s",
  },
  {
    id: "tabby",
    href: "/tabby-logo-1.png",
    path: "#orbit-tabby",
    width: 118,
    height: 52,
    dur: "19s",
    begin: "-7s",
  },
];

interface PaymentOrbitGlobeProps {
  lang?: "en" | "ar";
}

export const PaymentOrbitGlobe: React.FC<PaymentOrbitGlobeProps> = () => {
  return (
    <div className="absolute bottom-0 left-1/2 h-[min(150vw,760px)] w-[min(150vw,760px)] sm:h-[min(118vw,1180px)] sm:w-[min(118vw,1180px)] -translate-x-1/2 translate-y-1/2 pointer-events-none select-none">
      {/* Restrained Violet Atmospheric Horizon Glow behind the exposed top edge of the globe */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[90%] rounded-full bg-[#8B5CF6]/14 blur-[100px] pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] rounded-full bg-[#A78BFA]/10 blur-[70px] pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="payment-orbit-scene">
        <div className="payment-globe-visual">
          <Globe />
        </div>

        <svg
          className="payment-orbit-paths"
          viewBox="0 0 1000 1000"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
        >
          <defs>
            <path id="orbit-mada" d="M 95 470 C 220 210, 620 150, 890 390" />
            <path id="orbit-visa" d="M 125 405 C 370 145, 695 170, 900 455" />
            <path id="orbit-mastercard" d="M 70 500 C 300 290, 650 240, 930 385" />
            <path id="orbit-stc-bank" d="M 160 515 C 310 155, 690 135, 855 500" />
            <path id="orbit-tamara" d="M 105 435 C 250 330, 695 205, 910 440" />
            <path id="orbit-tabby" d="M 185 465 C 405 105, 625 205, 835 425" />
          </defs>

          {paymentLogos.map((logo) => (
            <g key={logo.id} className="payment-orbit-logo">
              <image
                href={logo.href}
                width={logo.width}
                height={logo.height}
                x={-logo.width / 2}
                y={-logo.height / 2}
                preserveAspectRatio="xMidYMid meet"
              >
                <animateMotion
                  dur={logo.dur}
                  repeatCount="indefinite"
                  begin={logo.begin}
                  rotate="0"
                >
                  <mpath href={logo.path} />
                </animateMotion>

                <animate
                  attributeName="opacity"
                  values="0;1;1;1;0"
                  keyTimes="0;0.08;0.46;0.88;1"
                  dur={logo.dur}
                  repeatCount="indefinite"
                  begin={logo.begin}
                />
              </image>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
};
