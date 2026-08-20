import React from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';

const areaData = [
  { name: 'DDU-BXR', throughput: 88, aiInterventions: 45 },
  { name: 'BXR-ARA', throughput: 92, aiInterventions: 38 },
  { name: 'ARA-DNR', throughput: 85, aiInterventions: 52 },
  { name: 'DNR-PNBE', throughput: 96, aiInterventions: 65 },
  { name: 'PNBE-FUT', throughput: 91, aiInterventions: 42 },
  { name: 'FUT-BKP', throughput: 89, aiInterventions: 35 },
];

const barData = [
  { name: 'Mon', coastingAdvisories: 45, deadLocoRescues: 2, greenCorridors: 3 },
  { name: 'Tue', coastingAdvisories: 52, deadLocoRescues: 0, greenCorridors: 1 },
  { name: 'Wed', coastingAdvisories: 38, deadLocoRescues: 1, greenCorridors: 5 },
  { name: 'Thu', coastingAdvisories: 65, deadLocoRescues: 3, greenCorridors: 2 },
  { name: 'Fri', coastingAdvisories: 48, deadLocoRescues: 0, greenCorridors: 4 },
  { name: 'Sat', coastingAdvisories: 70, deadLocoRescues: 1, greenCorridors: 6 },
  { name: 'Sun', coastingAdvisories: 41, deadLocoRescues: 0, greenCorridors: 2 },
];

const statCards = [
  { title: 'Network Throughput', value: '94.2%', increase: '+12.4% vs Baseline', color: 'from-blue-500 to-indigo-500' },
  { title: 'Conflicts Resolved', value: '1,248', increase: '99% Auto-resolved', color: 'from-emerald-400 to-teal-500' },
  { title: 'Energy Saved (Coasting)', value: '45.2 MWh', increase: '-15% Diesel Overhead', color: 'from-purple-500 to-pink-500' },
  { title: 'Green Corridors', value: '12 Active', increase: 'Avg 4.5m setup time', color: 'from-orange-400 to-red-500' }
];

const StatsOverview = () => {
  return (
    <div className="w-full h-full p-6 bg-surface-container-lowest rounded-2xl border border-zinc-200/50 shadow-sm overflow-y-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 to-purple-600">
          System Performance & Statistics Report
        </h2>
        <p className="text-on-surface-variant mt-2 text-lg">MINISTRY OF RAILWAYS - DANAPUR DIVISION ATCS DATA</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statCards.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1, duration: 0.5 }}
            className="p-6 rounded-2xl bg-white border border-zinc-100 shadow-xl shadow-zinc-200/20 relative overflow-hidden"
          >
            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${stat.color} rounded-full blur-3xl opacity-20 -mr-10 -mt-10`}></div>
            <p className="text-sm font-medium text-zinc-500 mb-2 uppercase tracking-wide">{stat.title}</p>
            <div className="flex flex-col gap-1">
              <h3 className="text-3xl font-bold text-zinc-800">{stat.value}</h3>
              <span className="text-sm font-semibold text-emerald-600">{stat.increase}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="p-6 bg-white rounded-2xl border border-zinc-100 shadow-xl shadow-zinc-200/20"
        >
          <h3 className="text-lg font-semibold text-zinc-800 mb-6">Throughput & AI Interventions by Section</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={areaData}>
                <defs>
                  <linearGradient id="colorThroughput" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorInterventions" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#a855f7" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#a855f7" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280'}} dx={-10} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)' }}
                />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                <Area type="monotone" name="Throughput Multiplier (%)" dataKey="throughput" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorThroughput)" />
                <Area type="monotone" name="AI Advisory Actions" dataKey="aiInterventions" stroke="#a855f7" strokeWidth={3} fillOpacity={1} fill="url(#colorInterventions)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="p-6 bg-white rounded-2xl border border-zinc-100 shadow-xl shadow-zinc-200/20"
        >
          <h3 className="text-lg font-semibold text-zinc-800 mb-6">Disruption Recovery Metrics (Weekly)</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barData} barSize={12}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280'}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280'}} dx={-10} />
                <Tooltip 
                  cursor={{fill: '#f3f4f6'}}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)' }}
                />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                <Bar dataKey="coastingAdvisories" name="Coasting Advisories" fill="#14b8a6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="greenCorridors" name="Green Corridors" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                <Bar dataKey="deadLocoRescues" name="Dead-Loco Rescues" fill="#f43f5e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default StatsOverview;
