import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { mountMascots } from '../motion/mascots';
import './mascots.css';

/* Seam mascots (S2 -> S3): Clawd (the Claude Code CLI critter, from its startup block art), a Codex character drawn from
   the Codex logo (cloud shape, ">_" mark, #B1A7FF -> #7A9DFF -> #3941FF; OpenAI ships no official mascot) and the RIZM
   block (the favicon mark with legs). The layer is portalled into .rz and laid over the seam svg box, because .s3 clips
   its overflow and the jumps rise above the section top into S2's navy. Decorative only: aria-hidden, no pointer events. */

function Clawd() {
  return (
    <svg viewBox="1 0 16 10" shapeRendering="crispEdges">
      <g className="mz-legs-a" fill="#D97757"><rect x="4" y="8" width="1" height="2" /><rect x="11" y="8" width="1" height="2" /></g>
      <g className="mz-legs-b" fill="#D97757"><rect x="6" y="8" width="1" height="2" /><rect x="13" y="8" width="1" height="2" /></g>
      <path d="M3 0H15V4H17V6H15V8H3V6H1V4H3Z" fill="#D97757" />
      <g className="mz-eyes" fill="#141413"><rect x="5" y="2" width="1" height="2" /><rect x="12" y="2" width="1" height="2" /></g>
    </svg>
  );
}

function Codex() {
  return (
    <svg viewBox="2.6 2.8 18.8 21">
      <defs><linearGradient id="mz-cx-g" gradientUnits="userSpaceOnUse" x1="12" x2="12" y1="3" y2="21">
        <stop stopColor="#B1A7FF" /><stop offset=".5" stopColor="#7A9DFF" /><stop offset="1" stopColor="#3941FF" />
      </linearGradient></defs>
      <g className="mz-legs-a" fill="#3941FF"><rect x="8.1" y="18.6" width="2.3" height="5.2" rx="1.1" /></g>
      <g className="mz-legs-b" fill="#3941FF"><rect x="13.6" y="18.6" width="2.3" height="5.2" rx="1.1" /></g>
      <path fill="url(#mz-cx-g)" d="M9.064 3.344a4.578 4.578 0 012.285-.312c1 .115 1.891.54 2.673 1.275.01.01.024.017.037.021a.09.09 0 00.043 0 4.55 4.55 0 013.046.275l.047.022.116.057a4.581 4.581 0 012.188 2.399c.209.51.313 1.041.315 1.595a4.24 4.24 0 01-.134 1.223.123.123 0 00.03.115c.594.607.988 1.33 1.183 2.17.289 1.425-.007 2.71-.887 3.854l-.136.166a4.548 4.548 0 01-2.201 1.388.123.123 0 00-.081.076c-.191.551-.383 1.023-.74 1.494-.9 1.187-2.222 1.846-3.711 1.838-1.187-.006-2.239-.44-3.157-1.302a.107.107 0 00-.105-.024c-.388.125-.78.143-1.204.138a4.441 4.441 0 01-1.945-.466 4.544 4.544 0 01-1.61-1.335c-.152-.202-.303-.392-.414-.617a5.81 5.81 0 01-.37-.961 4.582 4.582 0 01-.014-2.298.124.124 0 00.006-.056.085.085 0 00-.027-.048 4.467 4.467 0 01-1.034-1.651 3.896 3.896 0 01-.251-1.192 5.189 5.189 0 01.141-1.6c.337-1.112.982-1.985 1.933-2.618.212-.141.413-.251.601-.33.215-.089.43-.164.646-.227a.098.098 0 00.065-.066 4.51 4.51 0 01.829-1.615 4.535 4.535 0 011.837-1.388z" />
      <g className="mz-eyes" fill="#fff">
        <path d="M8.462 9.23a.637.637 0 00-1.106.631l1.272 2.224-1.266 2.136a.636.636 0 101.095.649l1.454-2.455a.636.636 0 00.005-.64L8.462 9.23z" />
      </g>
      <path fill="#fff" d="M12.546 13.909a.637.637 0 000 1.272h3.636a.637.637 0 100-1.272h-3.636z" />
    </svg>
  );
}

function Rizm() {
  return (
    <svg viewBox="-1 -1 34 37.6">
      <g className="mz-legs-a"><rect x="8" y="29" width="4" height="7" rx="1.6" fill="#0b1026" stroke="#f5f3ee" strokeWidth="1.2" /></g>
      <g className="mz-legs-b"><rect x="20" y="29" width="4" height="7" rx="1.6" fill="#0b1026" stroke="#f5f3ee" strokeWidth="1.2" /></g>
      <rect className="mz-rim" x="0" y="0" width="32" height="32" rx="7" fill="#0b1026" stroke="#f5f3ee" strokeWidth="1.4" />
      <path fill="#f5f3ee" d="M6 6H26V26H16V16H6V6Z" />
      <rect x="6" y="18.9" width="7.1" height="7.1" rx="1.4" fill="#8b5cf6" />
      <g className="mz-look"><g className="mz-eyes" fill="#0b1026"><rect x="9.6" y="8.6" width="2.8" height="4.8" rx="1.4" /><rect x="19.6" y="8.6" width="2.8" height="4.8" rx="1.4" /></g></g>
    </svg>
  );
}

const ACTORS: { n: 'claude' | 'codex' | 'rizm'; C: () => React.ReactElement }[] = [
  { n: 'rizm', C: Rizm }, { n: 'claude', C: Clawd }, { n: 'codex', C: Codex },
];

export function Mascots() {
  const anchor = useRef<HTMLSpanElement>(null);
  const layer = useRef<HTMLDivElement>(null);
  const [host, setHost] = useState<HTMLElement | null>(null);
  useEffect(() => { setHost(anchor.current?.closest<HTMLElement>('.rz') ?? null); }, []);
  useEffect(() => {
    const sec = anchor.current?.closest<HTMLElement>('section');
    if (!host || !sec || !layer.current) return undefined;
    return mountMascots(layer.current, sec, host);
  }, [host]);
  const art = (
    <div className="mz" ref={layer} aria-hidden="true">
      {ACTORS.map(({ n, C }) => (
        <div key={n} className={`mz-a mz-${n}`} data-a={n} data-s="off">
          <div className="mz-face"><div className="mz-sq"><div className="mz-bob"><C /></div></div></div>
        </div>
      ))}
      <i className="mz-cube" />
      <svg className="mz-spark" viewBox="-12 -12 24 24">
        <g stroke="#f5f3ee" strokeWidth="2" strokeLinecap="round"><path d="M0-10V-5M0 5V10M-10 0H-5M5 0H10" /></g>
        <g stroke="#b79bff" strokeWidth="1.6" strokeLinecap="round"><path d="M-7-7L-4-4M4 4L7 7M-7 7L-4 4M4-4L7-7" /></g>
      </svg>
      <svg className="mz-dizzy" viewBox="-14 -6 28 12">
        <g fill="#f5d77a"><path d="M-10-3l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" /><path d="M10-3l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" /></g>
        <path fill="#b79bff" d="M0 1l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" />
      </svg>
    </div>
  );
  return <><span ref={anchor} hidden />{host ? createPortal(art, host) : null}</>;
}
