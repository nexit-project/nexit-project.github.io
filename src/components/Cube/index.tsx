import React, {useState, type PointerEvent} from 'react';
import styles from './styles.module.css';

// The nexit cube with a long beam of light. Same geometry as static/img/logo.svg.
// Every animation starts from a "from" state only, so the finished drawing is what
// people see when motion is turned off.
const DUST = [
  [0.12, 0, 5.5, 2.2], [0.3, 1.1, 6.5, 1.6], [0.48, 2.4, 5, 2.6], [0.62, 0.6, 7, 1.5],
  [0.78, 3.1, 6, 2], [0.9, 1.8, 5.2, 1.4], [0.2, 3.9, 6.8, 1.7], [0.55, 4.6, 5.8, 2.1],
  [0.7, 5.2, 6.2, 1.3], [0.38, 5.8, 5.4, 1.9],
];

export default function Cube({className}: {className?: string}) {
  // null: first load, the door opens by itself. After a click the person is in charge.
  const [open, setOpen] = useState<boolean | null>(null);

  function tilt(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType !== 'mouse') return;
    const el = event.currentTarget;
    const box = el.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    el.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`);
    el.style.setProperty('--ry', `${(x * 12).toFixed(2)}deg`);
  }

  function rest(event: PointerEvent<HTMLButtonElement>) {
    const el = event.currentTarget;
    el.style.setProperty('--rx', '0deg');
    el.style.setProperty('--ry', '0deg');
  }

  const state = open === null ? 'auto' : open ? 'open' : 'closed';

  return (
    <button
      type="button"
      className={`${styles.button} ${className || ''}`}
      data-door={state}
      aria-label={open === false ? 'Open the door' : 'Close the door'}
      onPointerMove={tilt}
      onPointerLeave={rest}
      onClick={() => setOpen(open === false)}>
    <svg className={styles.cube} viewBox="85 72 324 360" aria-hidden="true">
      <defs>
      <linearGradient id="nx-t" gradientUnits="userSpaceOnUse" x1="250.0" y1="80.6" x2="250.0" y2="250.0">
      <stop offset="0" stopColor="#5a5c6c" stopOpacity="1"/>
      <stop offset="1" stopColor="#7a7d90" stopOpacity="1"/>
      </linearGradient>
      <linearGradient id="nx-f" gradientUnits="userSpaceOnUse" x1="103.3" y1="165.3" x2="250.0" y2="419.4">
      <stop offset="0" stopColor="#454756" stopOpacity="1"/>
      <stop offset="1" stopColor="#22232c" stopOpacity="1"/>
      </linearGradient>
      <linearGradient id="nx-s" gradientUnits="userSpaceOnUse" x1="250.0" y1="250.0" x2="396.7" y2="334.7">
      <stop offset="0" stopColor="#24252e" stopOpacity="1"/>
      <stop offset="1" stopColor="#131419" stopOpacity="1"/>
      </linearGradient>
      <linearGradient id="nx-w" gradientUnits="userSpaceOnUse" x1="199.0" y1="253.7" x2="144.8" y2="285.0">
      <stop offset="0" stopColor="#e8953a" stopOpacity="1"/>
      <stop offset="1" stopColor="#7a4520" stopOpacity="1"/>
      </linearGradient>
      <linearGradient id="nx-l" gradientUnits="userSpaceOnUse" x1="230.9" y1="218.7" x2="230.9" y2="345.7">
      <stop offset="0" stopColor="#f0a040" stopOpacity="1"/>
      <stop offset="1" stopColor="#d9832f" stopOpacity="1"/>
      </linearGradient>
      <linearGradient id="nx-i" gradientUnits="userSpaceOnUse" x1="230.9" y1="345.7" x2="176.7" y2="377.0">
      <stop offset="0" stopColor="#b96a28" stopOpacity="1"/>
      <stop offset="1" stopColor="#8f4f20" stopOpacity="1"/>
      </linearGradient>
      <linearGradient id="nx-p" gradientUnits="userSpaceOnUse" x1="176.7" y1="377.0" x2="1.3" y2="680.7">
      <stop offset="0" stopColor="#ffd98a" stopOpacity="1"/>
      <stop offset="0.35" stopColor="#ffc35c" stopOpacity="0.85"/>
      <stop offset="1" stopColor="#ffa62e" stopOpacity="0"/>
      </linearGradient>
      <clipPath id="nx-o">
      <path d="M144.78 358.61L144.78 268.41L144.82 266.62L144.94 264.89L145.13 263.21L145.40 261.58L145.74 260.01L146.16 258.51L146.65 257.08L147.21 255.72L147.85 254.43L148.55 253.23L149.32 252.10L150.16 251.06L151.06 250.10L152.02 249.23L153.04 248.45L154.12 247.77L155.26 247.18L156.44 246.68L157.67 246.28L158.95 245.98L160.28 245.77L161.64 245.67L163.04 245.66L164.47 245.76L165.93 245.95L167.41 246.24L168.92 246.63L170.45 247.12L171.99 247.70L173.54 248.37L175.10 249.14L176.67 250.00L178.23 250.95L179.79 251.98L181.35 253.10L182.89 254.30L184.41 255.58L185.92 256.93L187.41 258.35L188.87 259.85L190.30 261.41L191.70 263.02L193.06 264.70L194.38 266.43L195.66 268.21L196.89 270.03L198.08 271.90L199.21 273.80L200.29 275.73L201.31 277.69L202.28 279.67L203.18 281.67L204.02 283.68L204.79 285.70L205.49 287.72L206.12 289.73L206.69 291.74L207.18 293.74L207.60 295.73L207.94 297.69L208.21 299.62L208.40 301.53L208.51 303.40L208.55 305.22L208.55 395.42Z"/>
      </clipPath>
      </defs>
<path className={styles.right} d="M250.00 250.00L396.66 165.32L396.66 334.68L250.00 419.35Z" fill="url(#nx-s)"/>
      <path className={styles.left} d="M103.34 165.32L250.00 250.00L250.00 419.35L103.34 334.68Z" fill="url(#nx-f)"/>
      <path className={styles.top} d="M250.00 80.65L396.66 165.32L250.00 250.00L103.34 165.32Z" fill="url(#nx-t)"/>
<path className={styles.edges} d="M103.34 165.32L250.00 250.00M250.00 250.00L396.66 165.32M250.00 250.00L250.00 419.35" stroke="#9396aa" strokeOpacity=".55" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
<g className={styles.doorway} clipPath="url(#nx-o)">
      <path d="M144.78 358.61L144.78 268.41L144.82 266.62L144.94 264.89L145.13 263.21L145.40 261.58L145.74 260.01L146.16 258.51L146.65 257.08L147.21 255.72L147.85 254.43L148.55 253.23L149.32 252.10L150.16 251.06L151.06 250.10L152.02 249.23L153.04 248.45L154.12 247.77L155.26 247.18L156.44 246.68L157.67 246.28L158.95 245.98L160.28 245.77L161.64 245.67L163.04 245.66L164.47 245.76L165.93 245.95L167.41 246.24L168.92 246.63L170.45 247.12L171.99 247.70L173.54 248.37L175.10 249.14L176.67 250.00L178.23 250.95L179.79 251.98L181.35 253.10L182.89 254.30L184.41 255.58L185.92 256.93L187.41 258.35L188.87 259.85L190.30 261.41L191.70 263.02L193.06 264.70L194.38 266.43L195.66 268.21L196.89 270.03L198.08 271.90L199.21 273.80L200.29 275.73L201.31 277.69L202.28 279.67L203.18 281.67L204.02 283.68L204.79 285.70L205.49 287.72L206.12 289.73L206.69 291.74L207.18 293.74L207.60 295.73L207.94 297.69L208.21 299.62L208.40 301.53L208.51 303.40L208.55 305.22L208.55 395.42Z" fill="url(#nx-w)"/>
      <path d="M198.99 327.31L198.99 237.11L199.02 235.33L199.14 233.59L199.33 231.91L199.60 230.29L199.94 228.72L200.36 227.22L200.85 225.79L201.41 224.43L202.05 223.14L202.75 221.93L203.52 220.81L204.36 219.76L205.26 218.81L206.22 217.94L207.25 217.16L208.32 216.47L209.46 215.88L210.64 215.39L211.88 214.99L213.16 214.68L214.48 214.48L215.84 214.38L217.24 214.37L218.67 214.46L220.13 214.66L221.61 214.95L223.12 215.34L224.65 215.82L226.19 216.40L227.74 217.08L229.31 217.85L230.87 218.71L232.43 219.65L234.00 220.69L235.55 221.81L237.09 223.01L238.62 224.28L240.13 225.64L241.61 227.06L243.07 228.55L244.50 230.11L245.90 231.73L247.26 233.41L248.58 235.14L249.86 236.92L251.10 238.74L252.28 240.61L253.41 242.51L254.49 244.44L255.52 246.40L256.48 248.38L257.38 250.37L258.22 252.38L258.99 254.40L259.69 256.42L260.33 258.44L260.89 260.45L261.38 262.45L261.80 264.43L262.14 266.39L262.41 268.33L262.60 270.23L262.72 272.10L262.75 273.93L262.75 364.13Z" fill="url(#nx-l)"/>
      <path d="M198.99 327.31L262.75 364.13L208.55 395.42L144.78 358.61Z" fill="url(#nx-i)"/>
      <path className={styles.door} d="M144.78 358.61L144.78 268.41L144.82 266.62L144.94 264.89L145.13 263.21L145.40 261.58L145.74 260.01L146.16 258.51L146.65 257.08L147.21 255.72L147.85 254.43L148.55 253.23L149.32 252.10L150.16 251.06L151.06 250.10L152.02 249.23L153.04 248.45L154.12 247.77L155.26 247.18L156.44 246.68L157.67 246.28L158.95 245.98L160.28 245.77L161.64 245.67L163.04 245.66L164.47 245.76L165.93 245.95L167.41 246.24L168.92 246.63L170.45 247.12L171.99 247.70L173.54 248.37L175.10 249.14L176.67 250.00L178.23 250.95L179.79 251.98L181.35 253.10L182.89 254.30L184.41 255.58L185.92 256.93L187.41 258.35L188.87 259.85L190.30 261.41L191.70 263.02L193.06 264.70L194.38 266.43L195.66 268.21L196.89 270.03L198.08 271.90L199.21 273.80L200.29 275.73L201.31 277.69L202.28 279.67L203.18 281.67L204.02 283.68L204.79 285.70L205.49 287.72L206.12 289.73L206.69 291.74L207.18 293.74L207.60 295.73L207.94 297.69L208.21 299.62L208.40 301.53L208.51 303.40L208.55 305.22L208.55 395.42Z" fill="#3a3c49" stroke="#9396aa" strokeOpacity=".5"/>
      </g>
<path className={styles.beam} d="M144.78 358.61L208.55 395.42L-142.17 597.91L-205.93 561.09Z" fill="url(#nx-p)" />
      <g className={styles.dust}>
        {DUST.map(([at, delay, time, r]) => (
          <circle
            key={at}
            cx={144.78 + 63.77 * at}
            cy={358.61 + 36.81 * at}
            r={r}
            style={{animationDelay: `${2.2 + delay}s`, animationDuration: `${time}s`}}
          />
        ))}
      </g>
    </svg>
    </button>
  );
}
