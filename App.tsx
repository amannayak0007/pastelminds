import React from 'react';
import { HashRouter as Router, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import Home from './pages/Home';
import Editor from './pages/Editor';
import Moods from './pages/Moods';
import Settings from './pages/Settings';
import { Home as HomeIcon, Smile, Settings as SettingsIcon } from 'lucide-react';

const Navigation = () => {
    const location = useLocation();
    
    // Hide bottom nav on Editor page to give max space
    if (location.pathname.startsWith('/edit') || location.pathname.startsWith('/create')) {
        return null;
    }

    return (
        <nav className="fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-xl border-t border-slate-200/60 pb-safe z-40">
            <div className="flex justify-around items-center h-16 max-w-lg mx-auto">
                <NavLink 
                    to="/" 
                    className={({ isActive }) => `
                        flex flex-col items-center justify-center w-full h-full space-y-1
                        ${isActive ? 'text-slate-900' : 'text-slate-400 hover:text-slate-600'}
                    `}
                >
                    <HomeIcon size={24} strokeWidth={2.5} />
                    {/* <span className="text-[10px] font-bold">Home</span> */}
                </NavLink>

                <NavLink 
                    to="/moods" 
                    className={({ isActive }) => `
                        flex flex-col items-center justify-center w-full h-full space-y-1
                        ${isActive ? 'text-purple-600' : 'text-slate-400 hover:text-slate-600'}
                    `}
                >
                    <Smile size={24} strokeWidth={2.5} />
                </NavLink>

                <NavLink 
                    to="/settings" 
                    className={({ isActive }) => `
                        flex flex-col items-center justify-center w-full h-full space-y-1
                        ${isActive ? 'text-slate-900' : 'text-slate-400 hover:text-slate-600'}
                    `}
                >
                    <SettingsIcon size={24} strokeWidth={2.5} />
                </NavLink>
            </div>
        </nav>
    );
}

const App: React.FC = () => {
  return (
    <StoreProvider>
      <Router>
        <div className="min-h-screen bg-slate-50/50 text-slate-800 font-sans antialiased selection:bg-purple-100 selection:text-purple-900">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/create" element={<Editor />} />
            <Route path="/edit/:id" element={<Editor />} />
            <Route path="/moods" element={<Moods />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
          <Navigation />
        </div>
      </Router>
    </StoreProvider>
  );
};

export default App;