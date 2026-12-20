import React from 'react';
import './mini-cube.css';
import { armMiniFlee } from '../motion/mini-flee';
import { isAr } from '../i18n/lang';

armMiniFlee();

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

/** A small floating cube (Figma "floating mini cube"): a tiny CSS-3D glass cube drawn like the hero cube (3x3 glass
 *  cells per face, violet cell bottom-left of the front face), isolated: no mask, no halo, no shadow (`mini-cube.css`).
 *  Outer = parallax (data-depth) + entrance, middle = pointer dodge (`motion/mini-flee.ts`), inner = idle float
 *  (data-float) + depth-of-field blur. `rot` tilts the cube in the screen plane. Sizes in design px.
 *  On the Arabic page (RTL) the cube mirrors with the layout: x is measured from the right edge. */
export function MiniCube({ x, y, size, rot = 0, blur = 0, depth = 30, float = 10, t = true }: { x: number; y: number; size: number; rot?: number; blur?: number; depth?: number; float?: number; t?: boolean }) {
  return (
    <span className="deco mini" style={{ [isAr ? 'right' : 'left']: `${x / 10}rem`, top: `${y / 10}rem`, width: `${size / 10}rem`, height: `${size / 10}rem`, ['--mc-s' as string]: `${size / 10}rem` }}
      data-depth={depth} {...(t ? { 'data-t': '5', 'data-g': '3' } : {})}>
      <span className="mini-flee">
        <span className="mini-in" data-float={float} style={{ filter: blur ? `blur(${blur / 10}rem)` : undefined }}>
          <span className="mc" style={{ ['--mc-rot' as string]: `${rot}deg` }}>
            <i className="mc-f mc-bk" /><i className="mc-f mc-lf" /><i className="mc-f mc-bt" />
            <i className="mc-f mc-rt" /><i className="mc-f mc-tp" /><i className="mc-f mc-ft" />
          </span>
        </span>
      </span>
    </span>
  );
}
