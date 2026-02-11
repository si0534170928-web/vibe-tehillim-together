import { createTheme } from '@mui/material/styles';
import { heIL } from '@mui/material/locale';

declare module '@mui/material/styles' {
  interface Palette {
    vibe: {
      purple: {
        50: string;
        100: string;
        200: string;
        300: string;
        400: string;
        500: string;
        600: string;
        700: string;
      };
      yellow: {
        50: string;
        100: string;
        200: string;
        300: string;
        400: string;
        500: string;
      };
      green: {
        50: string;
        100: string;
        200: string;
        300: string;
        400: string;
        500: string;
      };
    };
  }

  interface PaletteOptions {
    vibe?: {
      purple?: {
        50?: string;
        100?: string;
        200?: string;
        300?: string;
        400?: string;
        500?: string;
        600?: string;
        700?: string;
      };
      yellow?: {
        50?: string;
        100?: string;
        200?: string;
        300?: string;
        400?: string;
        500?: string;
      };
      green?: {
        50?: string;
        100?: string;
        200?: string;
        300?: string;
        400?: string;
        500?: string;
      };
    };
  }
}

export const vibeTheme = createTheme(
  {
    direction: 'rtl',
    palette: {
      mode: 'light',
      primary: {
        main: '#7C3AED',
        light: '#A78BFA',
        dark: '#5B21B6',
        contrastText: '#FFFFFF',
      },
      secondary: {
        main: '#F59E0B',
        light: '#FCD34D',
        dark: '#D97706',
        contrastText: '#1F2937',
      },
      success: {
        main: '#10B981',
        light: '#6EE7B7',
        dark: '#047857',
        contrastText: '#FFFFFF',
      },
      background: {
        default: '#FEFBFF',
        paper: '#FFFFFF',
      },
      text: {
        primary: '#1F2937',
        secondary: '#6B7280',
      },
      vibe: {
        purple: {
          50: '#FAF5FF',
          100: '#F3E8FF',
          200: '#E9D5FF',
          300: '#D8B4FE',
          400: '#C084FC',
          500: '#A855F7',
          600: '#9333EA',
          700: '#7C3AED',
        },
        yellow: {
          50: '#FFFBEB',
          100: '#FEF3C7',
          200: '#FDE68A',
          300: '#FCD34D',
          400: '#FBBF24',
          500: '#F59E0B',
        },
        green: {
          50: '#ECFDF5',
          100: '#D1FAE5',
          200: '#A7F3D0',
          300: '#6EE7B7',
          400: '#34D399',
          500: '#10B981',
        },
      },
    },
    typography: {
      fontFamily: ['Inter', 'Roboto', 'Arial', 'sans-serif'].join(','),
      h1: {
        fontSize: '2.5rem',
        fontWeight: 700,
        lineHeight: 1.2,
        letterSpacing: '-0.02em',
      },
      h2: {
        fontSize: '2rem',
        fontWeight: 600,
        lineHeight: 1.3,
        letterSpacing: '-0.01em',
      },
      h3: {
        fontSize: '1.5rem',
        fontWeight: 600,
        lineHeight: 1.4,
      },
      h4: {
        fontSize: '1.25rem',
        fontWeight: 600,
        lineHeight: 1.4,
      },
      h5: {
        fontSize: '1.125rem',
        fontWeight: 500,
        lineHeight: 1.5,
      },
      h6: {
        fontSize: '1rem',
        fontWeight: 500,
        lineHeight: 1.5,
      },
      body1: {
        fontSize: '1rem',
        lineHeight: 1.6,
      },
      body2: {
        fontSize: '0.875rem',
        lineHeight: 1.5,
      },
      button: {
        textTransform: 'none',
        fontWeight: 500,
      },
    },
    shape: {
      borderRadius: 16,
    },
    shadows: [
      'none',
      '0px 2px 4px rgba(124, 58, 237, 0.05)',
      '0px 4px 8px rgba(124, 58, 237, 0.08)',
      '0px 8px 16px rgba(124, 58, 237, 0.10)',
      '0px 12px 24px rgba(124, 58, 237, 0.12)',
      '0px 16px 32px rgba(124, 58, 237, 0.14)',
      '0px 20px 40px rgba(124, 58, 237, 0.16)',
      '0px 24px 48px rgba(124, 58, 237, 0.18)',
      '0px 32px 64px rgba(124, 58, 237, 0.20)',
      ...Array(15).fill('0px 32px 64px rgba(124, 58, 237, 0.20)'),
    ] as const,
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: '#FEFBFF',
            fontFamily: 'Inter, Roboto, Arial, sans-serif',
          },
          '*': {
            boxSizing: 'border-box',
          },
          'html, body': {
            height: '100%',
          },
          '#root': {
            height: '100%',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 16,
            textTransform: 'none',
            fontWeight: 500,
            padding: '12px 24px',
            boxShadow: '0px 2px 4px rgba(124, 58, 237, 0.05)',
            '&:hover': {
              boxShadow: '0px 4px 8px rgba(124, 58, 237, 0.15)',
              transform: 'translateY(-1px)',
              transition: 'all 0.2s ease-in-out',
            },
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            borderRadius: 16,
            backgroundImage: 'none',
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 16,
            border: '1px solid #F3E8FF',
            boxShadow: '0px 4px 8px rgba(124, 58, 237, 0.05)',
            '&:hover': {
              boxShadow: '0px 8px 16px rgba(124, 58, 237, 0.10)',
              transform: 'translateY(-2px)',
              transition: 'all 0.3s ease-in-out',
            },
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 16,
            fontWeight: 500,
          },
        },
      },
      MuiLinearProgress: {
        styleOverrides: {
          root: {
            borderRadius: 16,
            height: 8,
            backgroundColor: '#F3E8FF',
          },
          bar: {
            borderRadius: 16,
          },
        },
      },
    },
  },
  heIL
);