import 'react';

// Allow CSS custom properties such as style={{'--i': 1}}.
declare module 'react' {
  interface CSSProperties {
    [name: `--${string}`]: string | number | undefined;
  }
}
