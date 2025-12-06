import React, { createContext, useContext, useEffect, useState } from 'react';
import { Note, MoodEntry, AppSettings } from '../types';

interface StoreContextType {
  notes: Note[];
  moods: MoodEntry[];
  settings: AppSettings;
  addNote: (note: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateNote: (id: string, note: Partial<Note>) => void;
  deleteNote: (id: string) => void;
  togglePin: (id: string) => void;
  logMood: (mood: Omit<MoodEntry, 'id' | 'timestamp'>) => void;
  updateSettings: (settings: Partial<AppSettings>) => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const STORAGE_KEYS = {
  NOTES: 'pastel_notes_v1',
  MOODS: 'pastel_moods_v1',
  SETTINGS: 'pastel_settings_v1',
};

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [moods, setMoods] = useState<MoodEntry[]>([]);
  const [settings, setSettings] = useState<AppSettings>({
    theme: 'light',
    userName: 'Friend',
  });

  // Load from local storage on mount
  useEffect(() => {
    try {
      const storedNotes = localStorage.getItem(STORAGE_KEYS.NOTES);
      const storedMoods = localStorage.getItem(STORAGE_KEYS.MOODS);
      const storedSettings = localStorage.getItem(STORAGE_KEYS.SETTINGS);

      if (storedNotes) setNotes(JSON.parse(storedNotes));
      if (storedMoods) setMoods(JSON.parse(storedMoods));
      if (storedSettings) setSettings(JSON.parse(storedSettings));
    } catch (error) {
      console.error("Failed to load data from storage", error);
    }
  }, []);

  // Persist changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.MOODS, JSON.stringify(moods));
  }, [moods]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  }, [settings]);

  const addNote = (noteData: Omit<Note, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newNote: Note = {
      ...noteData,
      id: crypto.randomUUID(),
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    setNotes((prev) => [newNote, ...prev]);
  };

  const updateNote = (id: string, updates: Partial<Note>) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, ...updates, updatedAt: Date.now() } : n))
    );
  };

  const deleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const togglePin = (id: string) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isPinned: !n.isPinned } : n))
    );
  };

  const logMood = (moodData: Omit<MoodEntry, 'id' | 'timestamp'>) => {
    const newMood: MoodEntry = {
      ...moodData,
      id: crypto.randomUUID(),
      timestamp: Date.now(),
    };
    setMoods((prev) => [newMood, ...prev]);
  };

  const updateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...newSettings }));
  };

  return (
    <StoreContext.Provider
      value={{
        notes,
        moods,
        settings,
        addNote,
        updateNote,
        deleteNote,
        togglePin,
        logMood,
        updateSettings,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) {
    throw new Error('useStore must be used within a StoreProvider');
  }
  return context;
};