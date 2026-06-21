'use client';
import { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

// Upgraded Neon Color Palette for Dark Mode
const COLORS = ['#818cf8', '#38bdf8', '#f472b6', '#34d399', '#fbbf24'];

// Helper to keep chart labels clean
const formatProjectName = (fullName: string) => {
  if (!fullName) return 'Unknown';
  if (fullName.includes('Option 1')) return 'Civic Platform';
  if (fullName.includes('Option 2')) return 'AI Grading';
  if (fullName.includes('Option 3')) return 'Gov Scheme';
  if (fullName.includes('Option 4')) return 'CareerOS';
  return fullName.substring(0, 15) + '...';
};

export default function Dashboard() {
  const [votes, setVotes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/votes')
      .then((res) => res.json())
      .then((json) => {
        setVotes(json.data || []);
        setLoading(false);
      });
  }, []);

  const chartData = Object.values(
    votes.reduce((acc, curr) => {
      const shortName = formatProjectName(curr.project);
      acc[shortName] = acc[shortName] || { name: shortName, count: 0 };
      acc[shortName].count += 1;
      return acc;
    }, {} as Record<string, any>)
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="animate-pulse text-indigo-400 text-2xl font-semibold tracking-widest">
          SYNCING LIVE DATA...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans p-8 md:p-12 selection:bg-indigo-500/30">
      
      {/* Header Section with Gradients */}
      <div className="max-w-6xl mx-auto mb-16 mt-8 flex flex-col items-center">
        <div className="inline-block px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-sm font-medium tracking-wide mb-6 shadow-[0_0_15px_rgba(99,102,241,0.2)]">
          LIVE METRICS ACTIVE
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 tracking-tight text-center mb-4">
          CCE Capstone Selection
        </h1>
        <p className="text-slate-400 text-lg text-center max-w-2xl">
          Real-time telemetry and voting distribution for the upcoming team project. 
          Total responses recorded: <span className="text-white font-bold">{votes.length}</span>
        </p>
      </div>

      {/* Advanced Glassmorphism Charts Section */}
      <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-8 mb-16">
        
        {/* Bar Chart Card */}
        <div className="flex-1 min-w-[350px] bg-white/[0.02] border border-white/[0.05] p-8 rounded-3xl backdrop-blur-xl shadow-2xl hover:border-indigo-500/30 transition-all duration-500 group">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="w-2 h-8 bg-indigo-500 rounded-full group-hover:h-10 transition-all"></span>
            Vote Distribution
          </h2>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={chartData} margin={{ bottom: 20 }}>
              <XAxis dataKey="name" stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 12 }} interval={0} axisLine={false} tickLine={false} />
              <YAxis stroke="#64748b" tick={{ fill: '#94a3b8' }} allowDecimals={false} axisLine={false} tickLine={false} />
              <Tooltip 
                cursor={{ fill: 'rgba(255,255,255,0.05)' }} 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#f8fafc' }}
                itemStyle={{ color: '#818cf8' }}
              />
              <Bar dataKey="count" fill="url(#colorUv)" radius={[6, 6, 0, 0]}>
                {/* SVG Gradient definition inside the Bar */}
                <defs>
                  <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#818cf8" stopOpacity={1}/>
                    <stop offset="95%" stopColor="#c084fc" stopOpacity={0.8}/>
                  </linearGradient>
                </defs>
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart Card */}
        <div className="flex-1 min-w-[350px] bg-white/[0.02] border border-white/[0.05] p-8 rounded-3xl backdrop-blur-xl shadow-2xl hover:border-pink-500/30 transition-all duration-500 group">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="w-2 h-8 bg-pink-500 rounded-full group-hover:h-10 transition-all"></span>
            Percentage Split
          </h2>
          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie data={chartData} dataKey="count" nameKey="name" cx="50%" cy="45%" innerRadius={70} outerRadius={100} paddingAngle={5} stroke="none">
                {chartData.map((entry: any, index: number) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} className="hover:opacity-80 transition-opacity duration-300 outline-none" />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#f8fafc' }}
              />
              <Legend verticalAlign="bottom" height={36} iconType="circle" wrapperStyle={{ color: '#cbd5e1' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Live Feed Section */}
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-8 tracking-tight border-b border-white/10 pb-4">
          Live Responses
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {votes.map((vote, i) => (
            <div 
              key={i} 
              className="group bg-white/[0.03] border border-white/[0.05] p-6 rounded-2xl hover:-translate-y-2 hover:bg-white/[0.05] hover:border-indigo-500/50 hover:shadow-[0_10px_30px_rgba(99,102,241,0.15)] transition-all duration-300 relative overflow-hidden"
            >
              {/* Decorative background glow */}
              <div className="absolute -right-10 -top-10 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl group-hover:bg-indigo-500/20 transition-all"></div>
              
              <div className="flex justify-between items-center mb-4 relative z-10">
                <strong className="text-xl text-white font-semibold">{vote.name}</strong>
                <span className="text-xs text-slate-500 bg-slate-900 px-2 py-1 rounded-md border border-white/5">{vote.timestamp}</span>
              </div>
              <div className="inline-block bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-500/30 text-indigo-300 text-sm px-4 py-1.5 rounded-full mb-4 font-medium relative z-10">
                {formatProjectName(vote.project)}
              </div>
              <p className="text-slate-400 leading-relaxed relative z-10">
                "{vote.reason}"
              </p>
            </div>
          ))}
        </div>
      </div>
      
    </div>
  );
}