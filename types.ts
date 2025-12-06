export interface Note {
  id: string;
  title: string;
  body: string;
  color: string;
  isPinned: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface MoodEntry {
  id: string;
  value: number; // 1-5 scale
  emoji: string;
  note?: string;
  timestamp: number;
}

export type ThemeOption = 'light' | 'dark' | 'retro';

export interface AppSettings {
  theme: ThemeOption;
  userName: string;
}

export interface AppState {
  notes: Note[];
  moods: MoodEntry[];
  settings: AppSettings;
}

export type NoteColor = 'white' | 'rose' | 'blue' | 'green' | 'purple' | 'yellow';