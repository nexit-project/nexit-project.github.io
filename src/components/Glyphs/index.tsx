import React from 'react';
import styles from './styles.module.css';

const slab = (y: number) => `M60 ${y - 22}L104 ${y}L60 ${y + 22}L16 ${y}Z`;

// Layers settle on top of each other
export function Stack() {
  return (
    <svg className={styles.glyph} viewBox="0 0 120 100" aria-hidden="true">
      {[74, 56, 38].map((y, i) => (
        <path key={y} className={styles.slab} style={{'--i': i}} d={slab(y)}
          fill={['#22232c', '#3f4150', '#6d7083'][i]} stroke="#000" strokeWidth="1.5" />
      ))}
    </svg>
  );
}

// Changes from FreeBSD keep flowing into the nexit line
export function Merge() {
  return (
    <svg className={styles.glyph} viewBox="0 0 120 100" fill="none" aria-hidden="true">
      <path d="M6 72H114" stroke="#6d7083" strokeWidth="3" />
      <path className={styles.branch} d="M20 72C36 72 34 30 52 30H114" pathLength="1" stroke="#ffc35c" strokeWidth="3" />
      <path d="M66 72C78 72 74 30 88 30" stroke="#6d7083" strokeWidth="3" />
      <circle className={styles.along} r="5" fill="#f3f4f9" />
    </svg>
  );
}

// Packages drop into place
export function Boxes() {
  const at = [[60, 66], [38, 55], [82, 55], [60, 44]];
  return (
    <svg className={styles.glyph} viewBox="0 0 120 100" aria-hidden="true">
      {at.slice().sort((a, b) => a[1] - b[1]).map(([x, y], i) => (
        <g key={`${x}${y}`} className={styles.box} style={{'--i': i}}>
          <path d={`M${x} ${y - 22}l20 11l-20 11l-20 -11z`} fill={i === 3 ? '#ffd98a' : '#7a7d90'} />
          <path d={`M${x - 20} ${y - 11}l20 11v22l-20 -11z`} fill={i === 3 ? '#e8953a' : '#454756'} />
          <path d={`M${x + 20} ${y - 11}l-20 11v22l20 -11z`} fill={i === 3 ? '#8f4f20' : '#22232c'} />
        </g>
      ))}
    </svg>
  );
}
