import React from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Cube from '@site/src/components/Cube';
import {Boxes, Merge, Stack} from '@site/src/components/Glyphs';
import Motion from '@site/src/components/Motion';
import BuildTabs from '@site/src/components/BuildTabs';
import styles from './index.module.css';

const PRINCIPLES = [
  {
    Glyph: Stack,
    title: 'FreeBSD underneath',
    text: 'The kernel, ZFS, jails and ports stay as they are. What runs on FreeBSD should run here.',
  },
  {
    Glyph: Merge,
    title: 'A small set of changes',
    text: 'Each change is its own patch, so new FreeBSD work can be merged without a fight.',
  },
  {
    Glyph: Boxes,
    title: 'Packages for everything',
    text: 'The base system installs and updates as packages, the same way your programs do.',
  },
];

const QUESTIONS = [
  {
    q: 'Can I download it?',
    a: 'No. nexit is only in planning. There is no image, no test version and no release date.',
  },
  {
    q: 'Is it a fork of NextBSD?',
    a: 'No. nexit starts from the FreeBSD source tree. NextBSD is an inspiration, not a parent.',
  },
  {
    q: 'Will FreeBSD packages work?',
    a: 'That is the goal, and the reason nexit changes as little of the base system as it can.',
  },
  {
    q: 'Why does uname still say FreeBSD?',
    a: 'Many ports check that name before they build. The nexit name lives in os-release instead.',
  },
];

const PLAN = [
  {title: 'Decide', text: 'What nexit does that FreeBSD does not, and who it is for'},
  {title: 'Build', text: 'FreeBSD from source, with the nexit name and boot menu'},
  {title: 'Package', text: 'A package repository with automatic builds and signatures'},
  {title: 'Share', text: 'A first image that others can try'},
];

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout description="nexit is an operating system based on FreeBSD, now in planning.">
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroText}>
            <h1 className={styles.slogan} aria-label={siteConfig.tagline}>
              <span>
                <b>Think outside.</b>
              </span>
              <span>
                <b>Boot inside.</b>
              </span>
            </h1>
            <p className={styles.lead}>
              nexit is an operating system based on FreeBSD. It is only in planning for now, so there
              is nothing to download yet.
            </p>
            <div className={styles.actions}>
              <Link className="btn-solid btn-lg theme-primary" to="/docs/intro">
                Read the docs
              </Link>
              <Link className="btn-outline btn-lg theme-secondary" to="/docs/roadmap">
                See the plan
              </Link>
            </div>
            <p className={styles.exitLine}>
              <code>exit(0)</code> <span>to something better.</span>
              <i className={styles.cursor} aria-hidden="true" />
            </p>
          </div>
          <Cube className={styles.cube} />
        </div>
      </header>

      <main>
        <Motion as="section" className={styles.section}>
          <h2 data-rise="">Built on what already works</h2>
          <dl className={styles.principles}>
            {PRINCIPLES.map((p, i) => (
              <div key={p.title} data-rise="" style={{'--i': i + 1}}>
                <p.Glyph />
                <dt>{p.title}</dt>
                <dd>{p.text}</dd>
              </div>
            ))}
          </dl>
        </Motion>

        <Motion as="section" className={styles.section}>
          <h2 data-rise="">The plan so far</h2>
          <ol className={`stepper ${styles.roadmap}`}>
            {PLAN.map((r, i) => (
              <li key={r.title} className={`stepper-item${i === 0 ? ' active' : ''}`} style={{'--i': i}} aria-current={i === 0 ? 'step' : undefined}>
                <div>
                  <span>{r.title}</span>
                  <p>{r.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <Link className="btn-outline theme-secondary" to="/docs/roadmap">
            Read the full plan
          </Link>
        </Motion>

        <Motion as="section" className={styles.section}>
          <h2 data-rise="">How the build should work</h2>
          <p>These are the planned steps. They build plain FreeBSD with a nexit kernel name.</p>
          <div className={styles.terminal} data-rise="" style={{'--i': 1}}>
            <BuildTabs />
          </div>
          <Link className="btn-outline theme-secondary" to="/docs/build">
            Read the full build guide
          </Link>
        </Motion>

        <Motion as="section" className={styles.section}>
          <h2 data-rise="">Questions</h2>
          <div className="accordion">
            {QUESTIONS.map(({q, a}, i) => (
              <details key={q} className="accordion-item" name="questions" data-rise="" style={{'--i': i + 1}}>
                <summary className="accordion-header">
                  {q}
                  <svg className="accordion-icon" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <path d="m3 6 5 5 5-5" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </summary>
                <div className="accordion-body">{a}</div>
              </details>
            ))}
          </div>
        </Motion>

        <Motion as="section" className={styles.closing}>
          <p>
            <code data-type="">exit(0)</code>
            <span data-rise="" className={styles.rest}>
              {' '}to something better.
            </span>
            <i className={styles.cursor} aria-hidden="true" />
          </p>
        </Motion>
      </main>
    </Layout>
  );
}
