import { createContext, useContext, useState, type ReactNode } from 'react';

export type ThemeMode = 'day' | 'night';

type ThemeContextValue = {
  mode: ThemeMode;
  toggle: () => void;
};

const ThemeContext = createContext<ThemeContextValue>({
  mode: 'day',
  toggle: () => {},
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<ThemeMode>('day');
  return (
    <ThemeContext.Provider value={{ mode, toggle: () => setMode((m) => (m === 'day' ? 'night' : 'day')) }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useThemeMode(): ThemeContextValue {
  return useContext(ThemeContext);
}
