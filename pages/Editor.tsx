import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import { NoteColor } from '../types';
import { NOTE_COLORS } from '../constants';
import { ArrowLeft, Save, Trash2, Clock, Check } from 'lucide-react';

const Editor: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { notes, addNote, updateNote, deleteNote } = useStore();
  
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [color, setColor] = useState<NoteColor>('white');
  const [isPinned, setIsPinned] = useState(false);
  const [lastEdited, setLastEdited] = useState<number | null>(null);

  useEffect(() => {
    if (id) {
      const existingNote = notes.find(n => n.id === id);
      if (existingNote) {
        setTitle(existingNote.title);
        setBody(existingNote.body);
        setColor(existingNote.color as NoteColor);
        setIsPinned(existingNote.isPinned);
        setLastEdited(existingNote.updatedAt);
      } else {
        navigate('/'); // Note not found
      }
    }
  }, [id, notes, navigate]);

  const handleSave = () => {
    if (!title.trim() && !body.trim()) {
      navigate('/');
      return;
    }

    if (id) {
      updateNote(id, { title, body, color, isPinned });
    } else {
      addNote({ title, body, color, isPinned });
    }
    navigate('/');
  };

  const handleDelete = () => {
    if (id && window.confirm("Delete this note permanently?")) {
      deleteNote(id);
      navigate('/');
    }
  };

  const currentColorClass = NOTE_COLORS[color] || NOTE_COLORS.white;
  // Extract just the background color for the page background effect
  const bgColorClass = currentColorClass.split(' ')[0];

  return (
    <div className={`min-h-[100dvh] flex flex-col transition-colors duration-500 ${bgColorClass}`}>
      {/* Toolbar */}
      <div className="sticky top-0 z-10 px-4 py-4 flex items-center justify-between backdrop-blur-md bg-white/30 border-b border-white/20 shadow-sm">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-white/50 rounded-full transition-colors text-slate-700"
        >
          <ArrowLeft size={24} />
        </button>

        <div className="flex items-center gap-2">
            {lastEdited && (
                <div className="hidden sm:flex items-center gap-1.5 text-xs text-slate-500 mr-4">
                    <Clock size={12} />
                    <span>Edited {new Date(lastEdited).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                </div>
            )}
            
            {id && (
                <button 
                onClick={handleDelete}
                className="p-2 hover:bg-rose-100 rounded-full transition-colors text-slate-500 hover:text-rose-600"
                title="Delete Note"
                >
                <Trash2 size={20} />
                </button>
            )}
            
            <button 
                onClick={handleSave}
                className="flex items-center gap-2 px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-full font-semibold shadow-md hover:shadow-lg transition-all active:scale-95"
            >
                <Save size={18} />
                <span>Save</span>
            </button>
        </div>
      </div>

      {/* Editor Area */}
      <div className="flex-1 max-w-3xl mx-auto w-full p-6 md:p-10 flex flex-col gap-6">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title goes here..."
          className="text-4xl md:text-5xl font-black bg-transparent border-none outline-none placeholder:text-slate-400 text-slate-800 w-full"
        />

        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Start typing your thoughts..."
          className="flex-1 resize-none bg-transparent border-none outline-none text-lg md:text-xl leading-relaxed text-slate-700 placeholder:text-slate-400/80 min-h-[40vh]"
        />
      </div>

      {/* Footer / Color Picker */}
      <div className="sticky bottom-0 bg-white/50 backdrop-blur-xl border-t border-white/20 p-4">
          <div className="max-w-3xl mx-auto flex items-center gap-4 overflow-x-auto no-scrollbar pb-2 md:pb-0">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider shrink-0">Color Tag</span>
            <div className="flex gap-2">
                {Object.keys(NOTE_COLORS).map((c) => (
                    <button
                        key={c}
                        onClick={() => setColor(c as NoteColor)}
                        className={`
                            w-8 h-8 rounded-full border border-slate-200 shadow-sm flex items-center justify-center transition-transform hover:scale-110
                            ${NOTE_COLORS[c as NoteColor].split(' ')[0]}
                            ${color === c ? 'ring-2 ring-offset-2 ring-slate-400' : ''}
                        `}
                    >
                        {color === c && <Check size={14} className="text-slate-700" />}
                    </button>
                ))}
            </div>
            
            <div className="w-px h-6 bg-slate-300 mx-2 shrink-0"></div>

            <label className="flex items-center gap-2 cursor-pointer group">
                <input 
                    type="checkbox" 
                    checked={isPinned} 
                    onChange={(e) => setIsPinned(e.target.checked)}
                    className="hidden"
                />
                <div className={`
                    w-5 h-5 rounded border flex items-center justify-center transition-colors
                    ${isPinned ? 'bg-slate-800 border-slate-800' : 'border-slate-400 group-hover:border-slate-600'}
                `}>
                    {isPinned && <Check size={12} className="text-white" />}
                </div>
                <span className="text-sm font-medium text-slate-600 select-none">Pin Note</span>
            </label>
          </div>
      </div>
    </div>
  );
};

export default Editor;