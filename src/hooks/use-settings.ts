'use client';

import { useState, useEffect, useCallback } from 'react';

type Language = 'en-IN' | 'hi-IN' | 'kn-IN';

interface Settings {
  language: Language;
  wakeWord: string;
}

const SETTINGS_KEY = 'shree-rathnam-ava-settings';

const defaultSettings: Settings = {
  language: 'en-IN',
  wakeWord: '',
};

export function useSettings() {
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const storedSettings = localStorage.getItem(SETTINGS_KEY);
      if (storedSettings) {
        setSettings(JSON.parse(storedSettings));
      }
    } catch (error) {
      console.error('Failed to load settings from localStorage', error);
    }
    setIsLoaded(true);
  }, []);

  const saveSettings = useCallback((newSettings: Settings) => {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(newSettings));
      setSettings(newSettings);
    } catch (error) {
      console.error('Failed to save settings to localStorage', error);
    }
  }, []);

  const setLanguage = useCallback((language: string) => {
    saveSettings({ ...settings, language: language as Language });
  }, [settings, saveSettings]);

  const setWakeWord = useCallback((wakeWord: string) => {
    saveSettings({ ...settings, wakeWord });
  }, [settings, saveSettings]);


  return { settings, setLanguage, setWakeWord, isLoaded };
}
