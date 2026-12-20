import React from 'react';

/** The RIZM glass cube art (Figma AI render, own brand art), feathered the way the Figma mask does it
 *  (radial: solid to `solid`, transparent at the edge). Light art multiplies onto the cream field; dark art is normal.
 *  Two <img> (light/dark); the hidden one is display:none so the browser never fetches it. */
export function CubeArt({ solid = 72, inset = 0, eager, flip, art = 'cube' }: { solid?: number; inset?: number; eager?: boolean; flip?: boolean; art?: 'cube' | 'blocks' | 'flower' }) {
  const st: React.CSSProperties = { inset: `${inset}%` };
  return (
    <span className={`cube-art${flip ? ' is-flip' : ''}`} style={{ ['--solid' as string]: `${solid}%` }}>
      <img className="th-l" src={`/v5/art/${art}-light.webp`} alt="" style={st} width={1024} height={1024} decoding="async" loading={eager ? 'eager' : 'lazy'} {...(eager ? { fetchPriority: 'high' as const } : {})} />
      <img className="th-d" src={`/v5/art/${art}-dark.webp`} alt="" style={st} width={1024} height={1024} decoding="async" loading="lazy" />
    </span>
  );
}

/** A small floating cube (Figma "floating mini cube"): the cube art in a soft round mask (solid to 45 %), optional
 *  blur for depth of field. Outer = parallax (data-depth), inner = idle float (data-float). Sizes in design px. */
export function MiniCube({ x, y, size, rot = 0, blur = 0, depth = 30, float = 10, t = true }: { x: number; y: number; size: number; rot?: number; blur?: number; depth?: number; float?: number; t?: boolean }) {
  return (
    <span className="deco mini" style={{ left: `${x / 10}rem`, top: `${y / 10}rem`, width: `${size / 10}rem`, height: `${size / 10}rem` }}
      data-depth={depth} {...(t ? { 'data-t': '5', 'data-g': '3' } : {})}>
      <span className="mini-in" data-float={float} style={{ transform: `rotate(${rot}deg)`, filter: blur ? `blur(${blur / 10}rem)` : undefined }}>
        <CubeArt solid={45} />
      </span>
    </span>
  );
}
