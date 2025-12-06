import React from 'react';
import { useStore } from '../context/StoreContext';
import { User, Palette, Info, ShieldCheck, Database, Trash } from 'lucide-react';

const Settings: React.FC = () => {
  const { settings, updateSettings, notes, moods } = useStore();

  const handleClearData = () => {
    if (confirm("DANGER: This will permanently delete all your notes and mood history. This cannot be undone. Are you sure?")) {
        localStorage.clear();
        window.location.reload();
    }
  }

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="py-8 md:py-12">
            <h1 className="text-3xl font-extrabold text-slate-800 mb-2">Settings</h1>
            <p className="text-slate-500">Customize your experience.</p>
        </div>

        <div className="space-y-6">
            {/* User Profile Section */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-4 border-b border-slate-50 bg-slate-50/50 flex items-center gap-2">
                    <User size={18} className="text-slate-400" />
                    <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">Profile</span>
                </div>
                <div className="p-6">
                    <label className="block text-slate-700 font-medium mb-2">What should we call you?</label>
                    <input 
                        type="text" 
                        value={settings.userName}
                        onChange={(e) => updateSettings({ userName: e.target.value })}
                        className="w-full p-3 bg-slate-50 rounded-xl border-none focus:ring-2 focus:ring-purple-200 outline-none text-slate-800 font-semibold"
                    />
                </div>
            </div>

            {/* Appearance - Placeholder for now as theme is mostly fixed pastel */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-4 border-b border-slate-50 bg-slate-50/50 flex items-center gap-2">
                    <Palette size={18} className="text-slate-400" />
                    <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">Appearance</span>
                </div>
                <div className="p-6">
                    <div className="flex items-center justify-between">
                        <span className="text-slate-700">Theme</span>
                        <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-bold rounded-full">PASTEL</span>
                    </div>
                    <p className="text-xs text-slate-400 mt-2">Dark mode is coming in a future update.</p>
                </div>
            </div>

             {/* Data Management */}
             <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-4 border-b border-slate-50 bg-slate-50/50 flex items-center gap-2">
                    <Database size={18} className="text-slate-400" />
                    <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">Data & Storage</span>
                </div>
                <div className="p-6 space-y-4">
                     <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-600">Notes stored</span>
                        <span className="font-bold text-slate-800">{notes.length}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-600">Mood logs</span>
                        <span className="font-bold text-slate-800">{moods.length}</span>
                    </div>
                     <div className="flex justify-between items-center text-sm">
                        <span className="text-slate-600">Storage Location</span>
                        <span className="font-mono text-xs bg-slate-100 px-2 py-1 rounded text-slate-500">LocalStorage (Offline)</span>
                    </div>
                    
                    <div className="pt-4 border-t border-slate-50">
                        <button 
                            onClick={handleClearData}
                            className="flex items-center gap-2 text-rose-500 hover:text-rose-700 text-sm font-bold transition-colors"
                        >
                            <Trash size={16} />
                            Reset All Data
                        </button>
                    </div>
                </div>
            </div>

            {/* About */}
            <div className="text-center pt-8 pb-4">
                 <div className="inline-flex items-center justify-center p-3 bg-white rounded-full shadow-sm mb-4">
                    <ShieldCheck className="text-emerald-500" size={24} />
                 </div>
                 <h3 className="text-slate-800 font-bold">Privacy First</h3>
                 <p className="text-slate-500 text-sm mt-1 max-w-xs mx-auto">
                     PastelMinds operates 100% offline. Your thoughts and moods never leave your device.
                 </p>
                 <p className="text-slate-300 text-xs mt-6">v1.0.0 • Built with React & Tailwind</p>
            </div>
        </div>
    </div>
  );
};

export default Settings;