import { NoteColor } from './types';

export const NOTE_COLORS: Record<NoteColor, string> = {
  white: 'bg-white border-slate-100',
  rose: 'bg-rose-100 border-rose-200',
  blue: 'bg-blue-100 border-blue-200',
  green: 'bg-emerald-100 border-emerald-200',
  purple: 'bg-violet-100 border-violet-200',
  yellow: 'bg-amber-100 border-amber-200',
};

export const MOOD_OPTIONS = [
  { value: 5, emoji: '🤩', label: 'Amazing', color: 'text-yellow-500' },
  { value: 4, emoji: '😊', label: 'Good', color: 'text-green-500' },
  { value: 3, emoji: '😐', label: 'Okay', color: 'text-blue-500' },
  { value: 2, emoji: '😔', label: 'Down', color: 'text-indigo-500' },
  { value: 1, emoji: '😫', label: 'Awful', color: 'text-rose-500' },
];
