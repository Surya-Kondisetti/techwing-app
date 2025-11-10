
import createContextHook from '@nkzw/create-context-hook';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Appearance, ColorSchemeName } from 'react-native';
import Colors from '@/constants/colors';

export type ThemeMode = 'light' | 'dark' | 'auto';
export type AccentColor = 'orange' | 'yellow' | 'blue' | 'green' | 'purple';

const ACCENT_COLORS = {
  orange: '#FF6B35',
  yellow: '#FFB800',
  blue: '#3B82F6',
  green: '#10B981',
  purple: '#8B5CF6',
};

export const [ThemeProvider, useTheme] = createContextHook(() => {
  const [themeMode, setThemeMode] = useState<ThemeMode>('light');
  const [accentColor, setAccentColor] = useState<AccentColor>('orange');
  const [isLoading, setIsLoading] = useState(true);

  const systemColorScheme = Appearance.getColorScheme() || 'light';
  const activeColorScheme: ColorSchemeName = 
    themeMode === 'auto' ? systemColorScheme : themeMode;

  const colors = useMemo(() => ({
    ...Colors[activeColorScheme],
    primary: ACCENT_COLORS[accentColor],
    tint: ACCENT_COLORS[accentColor],
    tabIconSelected: ACCENT_COLORS[accentColor],
  }), [activeColorScheme, accentColor]);

  useEffect(() => {
    loadThemeSettings();
  }, []);

  useEffect(() => {
    const subscription = Appearance.addChangeListener(() => {
      if (themeMode === 'auto') {
        saveThemeSettings(themeMode, accentColor);
      }
    });
    return () => subscription.remove();
  }, [themeMode, accentColor]);

  const loadThemeSettings = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem('themeMode');
      const savedAccent = await AsyncStorage.getItem('accentColor');
      if (savedTheme) setThemeMode(savedTheme as ThemeMode);
      if (savedAccent) setAccentColor(savedAccent as AccentColor);
    } catch (error) {
      console.error('Failed to load theme settings:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveThemeSettings = async (mode: ThemeMode, accent: AccentColor) => {
    try {
      await AsyncStorage.multiSet([
        ['themeMode', mode],
        ['accentColor', accent],
      ]);
    } catch (error) {
      console.error('Failed to save theme settings:', error);
    }
  };

  const updateThemeMode = useCallback((mode: ThemeMode) => {
    setThemeMode(mode);
    saveThemeSettings(mode, accentColor);
  }, [accentColor]);

  const updateAccentColor = useCallback((color: AccentColor) => {
    setAccentColor(color);
    saveThemeSettings(themeMode, color);
  }, [themeMode]);

  return useMemo(() => ({
    themeMode,
    accentColor,
    activeColorScheme,
    colors,
    isLoading,
    isDark: activeColorScheme === 'dark',
    updateThemeMode,
    updateAccentColor,
  }), [themeMode, accentColor, activeColorScheme, colors, isLoading, updateThemeMode, updateAccentColor]);
});
