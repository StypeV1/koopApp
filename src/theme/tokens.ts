export type ColorTokens = {
  background: string;
  surface: string;
  card: string;
  text: string;
  subtext: string;
  primary: string;
  border: string;
  success: string;
  warning: string;
  error: string;
};

export type AppTheme = {
  name: 'light' | 'dark';
  colors: ColorTokens;
  spacing: (n: number) => number;
  radius: { sm: number; md: number; lg: number };
  elevation: { card: number };
};

export const spacing = (n: number) => n * 8;

export const lightTheme: AppTheme = {
  name: 'light',
  colors: {
    background: '#F8FAFC',   // (önceden koyuydu, açtık)
    surface: '#FFFFFF',
    card: '#F6F7F9',
    text: '#111827',
    subtext: '#6B7280',
    primary: '#2563EB',
    border: '#E5E7EB',
    success: '#16A34A',
    warning: '#F59E0B',
    error: '#DC2626',
  },
  spacing,
  radius: { sm: 8, md: 12, lg: 20 },
  elevation: { card: 3 },
};

export const darkTheme: AppTheme = {
  name: 'dark',
  colors: {
    background: '#0B1220',
    surface: '#111827',
    card: '#0F172A',
    text: '#F3F4F6',
    subtext: '#9CA3AF',
    primary: '#60A5FA',
    border: '#1F2937',
    success: '#22C55E',
    warning: '#FBBF24',
    error: '#EF4444',
  },
  spacing,
  radius: { sm: 8, md: 12, lg: 20 },
  elevation: { card: 2 },
};
