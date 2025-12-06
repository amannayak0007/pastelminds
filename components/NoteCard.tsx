import React from 'react';
import { Note, NoteColor } from '../types';
import { NOTE_COLORS } from '../constants';
import { Pin, Calendar, Edit2, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface NoteCardProps {
  note: Note;
  onDelete: (id: string) => void;
  onTogglePin: (id: string) => void;
}

const NoteCard: React.FC<NoteCardProps> = ({ note, onDelete, onTogglePin }) => {
  const navigate = useNavigate();
  const colorClass = NOTE_COLORS[note.color as NoteColor] || NOTE_COLORS.white;

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`/edit/${note.id}`);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this note?")) {
      onDelete(note.id);
    }
  };

  const handlePin = (e: React.MouseEvent) => {
    e.stopPropagation();
    onTogglePin(note.id);
  };

  return (
    <div
      onClick={() => navigate(`/edit/${note.id}`)}
      className={`
        group relative p-5 rounded-2xl shadow-sm border transition-all duration-300
        hover:shadow-md hover:-translate-y-1 cursor-pointer overflow-hidden
        ${colorClass}
        flex flex-col h-64
      `}
    >
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-bold text-lg text-slate-800 line-clamp-1 flex-1 pr-2">
          {note.title || "Untitled Note"}
        </h3>
        <button
          onClick={handlePin}
          className={`
            p-1.5 rounded-full transition-colors
            ${note.isPinned ? 'bg-slate-900/10 text-slate-800' : 'text-slate-400 hover:bg-slate-900/5'}
          `}
        >
          <Pin size={16} className={note.isPinned ? "fill-current" : ""} />
        </button>
      </div>

      <p className="text-slate-600 text-sm line-clamp-6 flex-1 whitespace-pre-line leading-relaxed">
        {note.body || <span className="italic opacity-50">Empty note...</span>}
      </p>

      <div className="mt-4 pt-3 border-t border-slate-900/5 flex justify-between items-center text-xs text-slate-500">
        <div className="flex items-center gap-1.5">
          <Calendar size={12} />
          <span>{new Date(note.updatedAt).toLocaleDateString()}</span>
        </div>
        
        <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button 
            onClick={handleEdit}
            className="p-1.5 hover:bg-white/50 rounded-full transition-colors text-slate-600 hover:text-blue-600"
          >
            <Edit2 size={14} />
          </button>
          <button 
            onClick={handleDelete}
            className="p-1.5 hover:bg-white/50 rounded-full transition-colors text-slate-600 hover:text-red-600"
          >
            <Trash2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;