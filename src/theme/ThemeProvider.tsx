import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Appearance, ColorSchemeName } from 'react-native';
import { AppTheme, darkTheme, lightTheme } from './tokens';

export type ThemeMode = 'system' | 'light' | 'dark';

type ThemeContextType = {
  theme: AppTheme;
  mode: ThemeMode;
  setMode: (m: ThemeMode) => void;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | null>(null);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setMode] = useState<ThemeMode>('system');
  const [system, setSystem] = useState<ColorSchemeName>(Appearance.getColorScheme());

  useEffect(() => {
    const sub = Appearance.addChangeListener(({ colorScheme }) => {
      setSystem(colorScheme);
    });
    return () => sub.remove();
  }, []);

  const theme = useMemo<AppTheme>(() => {
    const actual = mode === 'system' ? system : mode;
    return actual === 'dark' ? darkTheme : lightTheme;
  }, [mode, system]);

  const value = useMemo(
    () => ({
      theme,
      mode,
      setMode,
      toggleTheme: () =>
        setMode(prev =>
          prev === 'dark' ? 'light' : prev === 'light' ? 'dark' : (system === 'dark' ? 'light' : 'dark'),
        ),
    }),
    [theme, mode, system],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useAppTheme = () => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useAppTheme must be used within ThemeProvider');
  return ctx;
};
