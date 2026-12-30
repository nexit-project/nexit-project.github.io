import React, {type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Motion from '@site/src/components/Motion';
import styles from './styles.module.css';

type Props = {
  name: string;
  role: string;
  photo?: string;
  alt?: string;
  links?: Record<string, string>;
  children?: ReactNode;
};

// Use in Markdown:
// <Member name="Ada" role="Packages" photo="/img/team/ada.jpg" links={{GitHub: 'https://...'}}>
//   A few sentences.
// </Member>
// Without a photo, the doorway shows a cube with the first letter of the name.
export default function Member({name, role, photo, alt, links = {}, children}: Props) {
  const src = useBaseUrl(photo || '');
  return (
    <Motion className={styles.member}>
      <div className={styles.frame}>
        <div className={styles.arch}>
          {photo ? (
            <img src={src} alt={alt || name} width="398" height="398" />
          ) : (
            <svg viewBox="0 0 80 92" aria-hidden="true">
              <path d="M40 2L78 24L40 46L2 24Z" fill="#8b8ea3" />
              <path d="M2 24L40 46V90L2 68Z" fill="#454756" />
              <path d="M78 24L40 46V90L78 68Z" fill="#22232c" />
              <text transform="matrix(.866 .5 0 1 21 57)" textAnchor="middle" y="10">
                {name[0]}
              </text>
            </svg>
          )}
          <span className={styles.door} />
        </div>
        <span className={styles.light} />
      </div>
      <div className={styles.text}>
        <h2 className={styles.name}>{name}</h2>
        <p className={styles.role}>{role}</p>
        {children}
        {Object.keys(links).length > 0 && (
          <p className={styles.links}>
            {Object.entries(links).map(([label, url]) => (
              <Link key={label} className="btn-outline theme-secondary" to={url}>
                {label}
              </Link>
            ))}
          </p>
        )}
      </div>
    </Motion>
  );
}
