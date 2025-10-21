'use client';

import { useState, useEffect, useCallback } from 'react';

interface Settings {
  wakeWord: string;
}

const SETTINGS_KEY = 'shree-rathnam-ava-settings';

const defaultSettings: Settings = {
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

  const setWakeWord = useCallback((wakeWord: string) => {
    saveSettings({ ...settings, wakeWord });
  }, [settings, saveSettings]);


  return { settings, setWakeWord, isLoaded };
}
