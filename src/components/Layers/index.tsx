import React, {useState} from 'react';
import Motion from '@site/src/components/Motion';
import styles from './styles.module.css';

const LAYERS = [
  {name: 'Programs', from: 'FreeBSD ports and packages', top: '#8b8ea3', left: '#5a5c6c', right: '#3a3c49'},
  {name: 'nexit', from: 'Name, defaults, features', top: '#ffd98a', left: '#d9832f', right: '#8f4f20'},
  {name: 'Base system', from: 'FreeBSD, as packages', top: '#6d7083', left: '#454756', right: '#2c2e39'},
  {name: 'Kernel', from: 'FreeBSD, drivers, ZFS', top: '#565869', left: '#363845', right: '#22232c'},
  {name: 'Hardware', from: 'Your computer', top: '#3a3c49', left: '#24252e', right: '#17181e'},
];

const X = 150;
const H = 26;

export default function Layers() {
  const [active, setActive] = useState<number | null>(null);
  return (
    <Motion className={styles.wrap} onPointerLeave={() => setActive(null)}>
      <svg viewBox="0 0 560 470" role="img"
        aria-label="Five layers from bottom to top: hardware, FreeBSD kernel, FreeBSD base system, nexit, programs">
        {LAYERS.map((layer, i) => ({layer, i})).reverse().map(({layer, i}) => {
          const y = 80 + i * 72;
          return (
            <g key={layer.name} className={styles.layer} style={{'--i': LAYERS.length - 1 - i}}
              data-active={active === i} onPointerEnter={() => setActive(i)}>
              <path d={`M${X} ${y - 62}l124 62l-124 62l-124 -62z`} fill={layer.top} />
              <path d={`M${X - 124} ${y}l124 62v${H}l-124 -62z`} fill={layer.left} />
              <path d={`M${X + 124} ${y}l-124 62v${H}l124 -62z`} fill={layer.right} />
              <path className={styles.leader} d={`M${X + 128} ${y + 12}H306`} pathLength="1" />
              <text x="318" y={y + 10} className={styles.name}>{layer.name}</text>
              <text x="318" y={y + 31} className={styles.from}>{layer.from}</text>
            </g>
          );
        })}
        {[0, 1, 2].map((n) => (
          <circle key={n} className={styles.call} cx={X} cy="368" r="5" style={{'--n': n}} />
        ))}
      </svg>
    </Motion>
  );
}
