import React from 'react';
import Link from '@docusaurus/Link';
import Heading from '@theme/Heading';
import type {Props} from '@theme/NotFound/Content';

export default function NotFoundContent({className}: Props) {
  return (
    <main className={`container margin-vert--xl ${className || ''}`}>
      <Heading as="h1">There is no page behind this door</Heading>
      <p>The address may be mistyped, or the page has moved.</p>
      <p>
        <Link to="/">Go to the home page</Link> or <Link to="/docs/intro">open the docs</Link>.
      </p>
      <p>
        <code>exit(0)</code> to something better.
      </p>
    </main>
  );
}
