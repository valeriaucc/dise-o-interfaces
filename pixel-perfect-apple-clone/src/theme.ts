import { createStitches } from '@stitches/react';

export const { styled, css, globalCss, keyframes, getCssText, theme, createTheme, config } = createStitches({
  theme: {
    colors: {
      background: '#fdf8f8',
      surface: '#fdf8f8',
      surfaceDim: '#ddd9d9',
      surfaceBright: '#fdf8f8',
      surfaceContainerLow: '#f7f3f2',
      surfaceContainer: '#f1edec',
      surfaceContainerHigh: '#ebe7e7',
      surfaceContainerHighest: '#e5e2e1',
      onBackground: '#1c1b1b',
      onSurface: '#1c1b1b',
      onSurfaceVariant: '#46464a',
      inverseSurface: '#313030',
      inverseOnSurface: '#f4f0ef',
      primary: '#030304',
      onPrimary: '#ffffff',
      primaryContainer: '#1d1d1f',
      onPrimaryContainer: '#868587',
      secondary: '#5e5e63',
      onSecondary: '#ffffff',
      secondaryContainer: '#e0dfe4',
      onSecondaryContainer: '#626267',
      tertiary: '#00030c',
      onTertiary: '#ffffff',
      tertiaryContainer: '#001c42',
      onTertiaryContainer: '#2d83f6',
      error: '#ba1a1a',
      onError: '#ffffff',
      errorContainer: '#ffdad6',
      onErrorContainer: '#93000a',
      outline: '#77767b',
      outlineVariant: '#c7c6ca',
      surfaceTint: '#5f5e60',
      actionAccent: '#0071e3', // custom accent from design spec
    },
    fonts: {
      headline: 'Inter, sans-serif',
      body: 'Inter, sans-serif',
      label: 'Inter, sans-serif',
    },
    fontSizes: {
      displayXl: '56px',
      displayLg: '48px',
      headlineMd: '32px',
      headlineSm: '24px',
      bodyLg: '19px',
      bodyMd: '17px',
      labelSm: '12px',
    },
    radii: {
      sm: '0.25rem',
      default: '0.5rem',
      md: '0.75rem',
      lg: '1rem',
      xl: '1.5rem',
      full: '9999px',
    },
    space: {
      bentoGap: '12px',
      sectionPadding: '80px',
      containerMaxWidth: '1200px',
    },
    shadows: {
      glassNav: '0 4px 30px rgba(0,0,0,0.12)',
    },
    transitions: {
      default: 'all 0.2s ease-in-out',
    },
  },
  utils: {
    // example utility for container max width
    container: () => ({
      maxWidth: '$containerMaxWidth',
      margin: '0 auto',
    }),
  },
});

// Global styles for glassmorphism and dark mode
export const globalStyles = globalCss({
  'html, body': {
    margin: 0,
    padding: 0,
    backgroundColor: '$background',
    color: '$onBackground',
    fontFamily: '$body',
    minHeight: '100vh',
  },
  '*': {
    boxSizing: 'border-box',
  },
});
