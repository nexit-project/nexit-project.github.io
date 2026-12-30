import React, {useEffect, useRef} from 'react';
import CodeBlock from '@theme/CodeBlock';
import type Tab from 'bootstrap/js/dist/tab.js';

const STEPS = [
  {
    id: 'source',
    label: 'Get the source',
    code: `git clone -o upstream -b stable/15 https://git.FreeBSD.org/src.git nexit-src
cd nexit-src
git switch -c nexit/main`,
  },
  {
    id: 'config',
    label: 'Name the kernel',
    code: `cat > sys/amd64/conf/NEXIT <<'EOF'
include GENERIC
ident   NEXIT
EOF`,
  },
  {
    id: 'build',
    label: 'Build',
    code: 'make -j$(sysctl -n hw.ncpu) buildworld buildkernel KERNCONF=NEXIT',
  },
];

// Bootstrap 6 tabs. The script needs a browser, so it loads after the page renders.
export default function BuildTabs() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let tabs: Tab[] = [];
    let cancelled = false;
    import('bootstrap/js/dist/tab.js').then(({default: TabPlugin}) => {
      if (cancelled || !root.current) return;
      tabs = [...root.current.querySelectorAll('[data-bs-toggle="tab"]')].map((el) =>
        TabPlugin.getOrCreateInstance(el),
      );
    });
    return () => {
      cancelled = true;
      tabs.forEach((tab) => tab.dispose());
    };
  }, []);

  return (
    <div ref={root}>
      <div className="nav nav-tabs" role="tablist" aria-label="Build steps">
        {STEPS.map((s, i) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            id={`tab-${s.id}`}
            className={`nav-link${i === 0 ? ' active' : ''}`}
            data-bs-toggle="tab"
            data-bs-target={`#pane-${s.id}`}
            aria-controls={`pane-${s.id}`}
            aria-selected={i === 0}>
            {s.label}
          </button>
        ))}
      </div>
      <div className="tab-content">
        {STEPS.map((s, i) => (
          <div
            key={s.id}
            id={`pane-${s.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${s.id}`}
            className={`tab-pane${i === 0 ? ' active show' : ''}`}>
            <CodeBlock language="bash">{s.code}</CodeBlock>
          </div>
        ))}
      </div>
    </div>
  );
}
