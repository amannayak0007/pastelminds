import React, { useState, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { MOOD_OPTIONS } from '../constants';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { SmilePlus } from 'lucide-react';

const Moods: React.FC = () => {
  const { moods, logMood } = useStore();
  const [selectedMoodValue, setSelectedMoodValue] = useState<number | null>(null);

  const handleMoodSelect = (value: number) => {
    setSelectedMoodValue(value);
    const option = MOOD_OPTIONS.find(o => o.value === value);
    if (option) {
      logMood({
        value: option.value,
        emoji: option.emoji,
      });
      // Reset selection animation after a moment
      setTimeout(() => setSelectedMoodValue(null), 1000);
    }
  };

  const chartData = useMemo(() => {
    // Take last 7 days or last 20 entries
    const sortedMoods = [...moods].sort((a, b) => a.timestamp - b.timestamp);
    const recent = sortedMoods.slice(-14); // Last 14 entries
    return recent.map(m => ({
      date: new Date(m.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' }),
      value: m.value,
      emoji: m.emoji
    }));
  }, [moods]);

  const averageMood = useMemo(() => {
    if (moods.length === 0) return 0;
    const sum = moods.reduce((acc, curr) => acc + curr.value, 0);
    return (sum / moods.length).toFixed(1);
  }, [moods]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
       <div className="py-8 md:py-12 text-center">
        <h1 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-2">Mood Tracker</h1>
        <p className="text-slate-500 text-lg">How are you feeling right now?</p>
      </div>

      {/* Mood Input */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-8 mb-10 text-center">
        <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {MOOD_OPTIONS.map((option) => (
                <button
                    key={option.value}
                    onClick={() => handleMoodSelect(option.value)}
                    className={`
                        flex flex-col items-center gap-2 p-4 rounded-2xl transition-all duration-300
                        hover:bg-slate-50 hover:scale-110 active:scale-95
                        ${selectedMoodValue === option.value ? 'bg-purple-50 scale-110 ring-2 ring-purple-200' : ''}
                    `}
                >
                    <span className="text-4xl md:text-5xl filter drop-shadow-sm">{option.emoji}</span>
                    <span className={`text-sm font-bold ${option.color}`}>{option.label}</span>
                </button>
            ))}
        </div>
      </div>

      {/* Analytics Section */}
      {moods.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Stats Card */}
            <div className="lg:col-span-1 space-y-6">
                <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
                    <h3 className="text-slate-400 font-bold uppercase text-xs tracking-wider mb-2">Total Entries</h3>
                    <p className="text-4xl font-black text-slate-800">{moods.length}</p>
                </div>
                <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6">
                    <h3 className="text-slate-400 font-bold uppercase text-xs tracking-wider mb-2">Average Mood</h3>
                    <div className="flex items-center gap-3">
                         <p className="text-4xl font-black text-slate-800">{averageMood}</p>
                         <span className="text-2xl text-slate-400">/ 5</span>
                    </div>
                </div>
            </div>

            {/* Chart Card */}
            <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-slate-100 p-6 flex flex-col">
                <h3 className="text-slate-400 font-bold uppercase text-xs tracking-wider mb-6">Recent History</h3>
                <div className="flex-1 w-full min-h-[250px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData}>
                            <defs>
                                <linearGradient id="colorMood" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#8b80f9" stopOpacity={0.3}/>
                                    <stop offset="95%" stopColor="#8b80f9" stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <XAxis 
                                dataKey="date" 
                                axisLine={false} 
                                tickLine={false} 
                                tick={{fill: '#94a3b8', fontSize: 12}}
                                dy={10}
                            />
                            <YAxis 
                                domain={[0, 6]} 
                                hide
                            />
                            <Tooltip 
                                contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                                cursor={{stroke: '#e2e8f0', strokeWidth: 2}}
                            />
                            <Area 
                                type="monotone" 
                                dataKey="value" 
                                stroke="#8b80f9" 
                                strokeWidth={4}
                                fillOpacity={1} 
                                fill="url(#colorMood)" 
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
      ) : (
        <div className="text-center py-20 opacity-50">
            <SmilePlus size={48} className="mx-auto text-slate-300 mb-4" />
            <p className="text-slate-500">Log your first mood to see analytics</p>
        </div>
      )}

      {/* Recent Entries List */}
      {moods.length > 0 && (
          <div className="mt-10">
              <h3 className="text-slate-800 font-bold text-lg mb-4 ml-2">Recent Logs</h3>
              <div className="space-y-3">
                  {moods.slice(0, 5).map(mood => {
                      const moodOpt = MOOD_OPTIONS.find(o => o.value === mood.value);
                      return (
                        <div key={mood.id} className="flex items-center gap-4 bg-white/60 p-4 rounded-2xl border border-slate-100">
                            <span className="text-2xl">{mood.emoji}</span>
                            <div className="flex-1">
                                <p className={`font-bold ${moodOpt?.color || 'text-slate-700'}`}>{moodOpt?.label}</p>
                                <p className="text-xs text-slate-400">{new Date(mood.timestamp).toLocaleString()}</p>
                            </div>
                        </div>
                      )
                  })}
              </div>
          </div>
      )}
    </div>
  );
};

export default Moods;