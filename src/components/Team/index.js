import React from 'react';
import styles from './styles.module.css';

// Puts every <Member> inside it in two columns. On a phone it becomes one.
export default function Team({children}) {
  return <div className={styles.team}>{children}</div>;
}
