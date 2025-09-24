import { createTheme } from '@mui/material/styles';
import { beigeTheme } from './colors';

declare module '@mui/material/styles' {
  interface Palette {
    surface: {
      main: string;
      light: string;
      dark: string;
    };
  }

  interface PaletteOptions {
    surface?: {
      main: string;
      light: string;
      dark: string;
    };
  }
}

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: beigeTheme.primary,
    secondary: beigeTheme.secondary,
    background: beigeTheme.background,
    text: beigeTheme.text,
    surface: beigeTheme.surface,
  },
  typography: {
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',
      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
    ].join(','),
    h1: {
      fontSize: '2.5rem',
      fontWeight: 600,
      color: beigeTheme.text.primary,
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 600,
      color: beigeTheme.text.primary,
    },
    h3: {
      fontSize: '1.5rem',
      fontWeight: 600,
      color: beigeTheme.text.primary,
    },
    body1: {
      fontSize: '1rem',
      color: beigeTheme.text.primary,
    },
    body2: {
      fontSize: '0.875rem',
      color: beigeTheme.text.secondary,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: beigeTheme.background.default,
          margin: 0,
          padding: 0,
          // Prevent browser navigation gestures
          overscrollBehavior: 'none',
          overscrollBehaviorX: 'none',
          overscrollBehaviorY: 'none',
        },
        '*': {
          boxSizing: 'border-box',
        },
        html: {
          // Additional prevention at the document level
          overscrollBehavior: 'none',
          touchAction: 'manipulation',
          // Disable zoom gestures
          '-ms-touch-action': 'manipulation',
          '-webkit-touch-callout': 'none',
          '-webkit-user-select': 'none',
          '-moz-user-select': 'none',
          '-ms-user-select': 'none',
          userSelect: 'none',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '50px',
          textTransform: 'none',
          fontWeight: 600,
        },
        contained: {
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
          '&:hover': {
            boxShadow: '0 6px 12px rgba(0, 0, 0, 0.15)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
        },
      },
    },
  },
  shape: {
    borderRadius: 12,
  },
  shadows: [
    'none',
    '0 2px 4px rgba(0, 0, 0, 0.05)',
    '0 4px 8px rgba(0, 0, 0, 0.1)',
    '0 6px 12px rgba(0, 0, 0, 0.15)',
    '0 8px 16px rgba(0, 0, 0, 0.2)',
    '0 10px 20px rgba(0, 0, 0, 0.25)',
    '0 12px 24px rgba(0, 0, 0, 0.3)',
    '0 14px 28px rgba(0, 0, 0, 0.35)',
    '0 16px 32px rgba(0, 0, 0, 0.4)',
    '0 18px 36px rgba(0, 0, 0, 0.45)',
    '0 20px 40px rgba(0, 0, 0, 0.5)',
    '0 22px 44px rgba(0, 0, 0, 0.55)',
    '0 24px 48px rgba(0, 0, 0, 0.6)',
    '0 26px 52px rgba(0, 0, 0, 0.65)',
    '0 28px 56px rgba(0, 0, 0, 0.7)',
    '0 30px 60px rgba(0, 0, 0, 0.75)',
    '0 32px 64px rgba(0, 0, 0, 0.8)',
    '0 34px 68px rgba(0, 0, 0, 0.85)',
    '0 36px 72px rgba(0, 0, 0, 0.9)',
    '0 38px 76px rgba(0, 0, 0, 0.95)',
    '0 40px 80px rgba(0, 0, 0, 1)',
    '0 42px 84px rgba(0, 0, 0, 1)',
    '0 44px 88px rgba(0, 0, 0, 1)',
    '0 46px 92px rgba(0, 0, 0, 1)',
    '0 48px 96px rgba(0, 0, 0, 1)',
  ],
});

export default theme;
