import React from 'react';
import './block-button.css';

/** The RIZM 3D "block" button (Figma btn/block): a raised face over a darker side, with the 2x2 cell cluster whose
 *  bottom-left cell is lit (the logo mark). Press: the face sinks onto its side. Hover: the lit cell walks the cluster.
 *  Width/size come from the caller (style or class), in rem = design px / 10. */
type Props = { href: string; children: React.ReactNode; width?: number; small?: boolean; external?: boolean; className?: string; onClick?: React.MouseEventHandler };
export function BlockButton({ href, children, width, small, external, className = '', onClick }: Props) {
  return (
    <a
      className={`bb${small ? ' bb--s' : ''} ${className}`}
      href={href}
      style={width ? { width: `${width / 10}rem` } : undefined}
      data-magnetic
      onClick={onClick}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <span className="bb-side" aria-hidden="true" />
      <span className="bb-face">
        <span className="bb-label">{children}</span>
        <span className="bb-cells" aria-hidden="true"><i /><i /><i /><i className="on" /></span>
      </span>
    </a>
  );
}
