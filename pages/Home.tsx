import React, { useState, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import NoteCard from '../components/NoteCard';
import { Search, Plus, SlidersHorizontal } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const { notes, deleteNote, togglePin, settings } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  const filteredNotes = useMemo(() => {
    return notes
      .filter((note) => {
        const matchesSearch = 
          note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          note.body.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesSearch;
      })
      .sort((a, b) => {
        // Sort by pinned first, then by date
        if (a.isPinned && !b.isPinned) return -1;
        if (!a.isPinned && b.isPinned) return 1;
        return b.updatedAt - a.updatedAt;
      });
  }, [notes, searchTerm]);

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
      {/* Header */}
      <div className="py-8 md:py-12">
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-2 tracking-tight">
          {greeting}, {settings.userName}.
        </h1>
        <p className="text-slate-500 text-lg">
          You have <span className="font-semibold text-slate-700">{notes.length}</span> notes and ideas stored.
        </p>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="text"
            placeholder="Search your mind..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 bg-white rounded-2xl shadow-sm border border-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-100 focus:border-purple-300 transition-all text-slate-700 placeholder:text-slate-400"
          />
        </div>
        <button 
            className="flex items-center justify-center gap-2 px-6 py-3.5 bg-white rounded-2xl shadow-sm border border-slate-100 text-slate-600 hover:bg-slate-50 transition-colors font-semibold"
            onClick={() => { /* Placeholder for advanced filter modal */ }}
        >
            <SlidersHorizontal size={18} />
            <span className="hidden md:inline">Filters</span>
        </button>
      </div>

      {/* Empty State */}
      {filteredNotes.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 opacity-60">
          <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mb-4">
             <Search size={32} className="text-slate-400"/>
          </div>
          <p className="text-xl font-semibold text-slate-600">No notes found</p>
          <p className="text-slate-400 mt-2">Try adjusting your search or create a new note.</p>
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredNotes.map((note) => (
          <NoteCard 
            key={note.id} 
            note={note} 
            onDelete={deleteNote} 
            onTogglePin={togglePin} 
          />
        ))}
      </div>

      {/* FAB */}
      <button
        onClick={() => navigate('/create')}
        className="fixed bottom-24 right-6 md:bottom-10 md:right-10 w-16 h-16 bg-slate-900 hover:bg-slate-800 text-white rounded-full shadow-xl hover:shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 z-50 group"
        aria-label="Create Note"
      >
        <Plus size={32} className="group-hover:rotate-90 transition-transform duration-300" />
      </button>
    </div>
  );
};

export default Home;