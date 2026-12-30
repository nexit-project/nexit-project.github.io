import React from 'react';
import Motion from '@site/src/components/Motion';
import styles from './styles.module.css';

// <Compare left={{title: '...', items: ['...']}} right={{title: '...', items: ['...']}} />
export default function Compare({left, right}) {
  return (
    <Motion className={styles.grid}>
      {[left, right].map((side, s) => (
        <div key={side.title} className={s ? styles.off : styles.on}>
          <h3>{side.title}</h3>
          <ul>
            {side.items.map((item, i) => (
              <li key={item} data-rise="" style={{'--i': i * 2 + s}}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </Motion>
  );
}
