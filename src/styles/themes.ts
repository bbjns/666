export interface Theme {
  name: string;
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    text: string;
    textSecondary: string;
    border: string;
    success: string;
    warning: string;
    error: string;
    info: string;
    gradient: string;
  };
  shadows: {
    small: string;
    medium: string;
    large: string;
  };
  borderRadius: {
    small: string;
    medium: string;
    large: string;
  };
}

export const themes: Record<string, Theme> = {
  dark: {
    name: 'dark',
    colors: {
      primary: '#6366f1',
      secondary: '#8b5cf6',
      background: '#0f0f23',
      surface: '#1a1a2e',
      text: '#ffffff',
      textSecondary: '#a1a1aa',
      border: '#374151',
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444',
      info: '#3b82f6',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    shadows: {
      small: '0 1px 3px rgba(0, 0, 0, 0.3)',
      medium: '0 4px 6px rgba(0, 0, 0, 0.4)',
      large: '0 10px 25px rgba(0, 0, 0, 0.5)'
    },
    borderRadius: {
      small: '4px',
      medium: '8px',
      large: '12px'
    }
  },
  light: {
    name: 'light',
    colors: {
      primary: '#3b82f6',
      secondary: '#8b5cf6',
      background: '#f8fafc',
      surface: '#ffffff',
      text: '#1f2937',
      textSecondary: '#6b7280',
      border: '#e5e7eb',
      success: '#059669',
      warning: '#d97706',
      error: '#dc2626',
      info: '#2563eb',
      gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    },
    shadows: {
      small: '0 1px 3px rgba(0, 0, 0, 0.1)',
      medium: '0 4px 6px rgba(0, 0, 0, 0.1)',
      large: '0 10px 25px rgba(0, 0, 0, 0.15)'
    },
    borderRadius: {
      small: '4px',
      medium: '8px',
      large: '12px'
    }
  },
  gold: {
    name: 'gold',
    colors: {
      primary: '#f59e0b',
      secondary: '#d97706',
      background: '#1c1917',
      surface: '#292524',
      text: '#fbbf24',
      textSecondary: '#d4af37',
      border: '#a78b5a',
      success: '#10b981',
      warning: '#f59e0b',
      error: '#ef4444',
      info: '#3b82f6',
      gradient: 'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)'
    },
    shadows: {
      small: '0 1px 3px rgba(251, 191, 36, 0.3)',
      medium: '0 4px 6px rgba(251, 191, 36, 0.4)',
      large: '0 10px 25px rgba(251, 191, 36, 0.5)'
    },
    borderRadius: {
      small: '4px',
      medium: '8px',
      large: '12px'
    }
  }
};

export const defaultTheme = themes.dark;