import React from 'react';
import Motion from '@site/src/components/Motion';
import styles from './styles.module.css';

const STEPS = [
  ['1969', 'Unix', 'Work begins at Bell Labs on small tools that fit together.'],
  ['1978', 'BSD', 'Berkeley ships its own Unix additions and shares the source.'],
  ['1989', 'NeXTSTEP', 'A Unix core and a careful desktop, on a black cube.'],
  ['1993', 'FreeBSD', 'The BSD line becomes a complete, free system for ordinary computers.'],
  ['2015', 'NextBSD', 'FreeBSD meets ideas from the Mach and Darwin world.'],
  ['Now', 'nexit', 'A new project in planning, standing on FreeBSD.'],
];

export default function Lineage() {
  return (
    <Motion as="ol" className={styles.line}>
      {STEPS.map(([year, name, text], i) => (
        <li key={name} style={{'--i': i}} className={i === STEPS.length - 1 ? styles.now : undefined}>
          <span className={styles.year}>{year}</span>
          <div>
            <strong>{name}</strong>
            <p>{text}</p>
          </div>
        </li>
      ))}
    </Motion>
  );
}
