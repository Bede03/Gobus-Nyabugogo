/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, Bus, CreditCard, Calendar, 
  BarChart3, Settings, LogOut, Search, Bell, 
  HelpCircle, TrendingUp, Users, Ticket, 
  PlusCircle, Fuel, MessageSquare, RotateCcw,
  MoreVertical
} from 'lucide-react';
import { cn } from '../lib/utils';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { RECENT_BOOKINGS } from '../constants';

const data = [
  { day: 'Mon', revenue: 2000000 },
  { day: 'Tue', revenue: 1800000 },
  { day: 'Wed', revenue: 2500000 },
  { day: 'Thu', revenue: 3800000 },
  { day: 'Fri', revenue: 3500000 },
  { day: 'Sat', revenue: 4500000 },
  { day: 'Sun', revenue: 4200000 },
];

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-background relative overflow-hidden">
      {/* Mesh Background */}
      <div className="mesh-gradient-bg">
        <div className="mesh-1" />
        <div className="mesh-2" />
        <div className="mesh-3" />
      </div>

      {/* Sidebar - Fixed on desktop */}
      <aside className="hidden lg:flex flex-col w-[280px] fixed inset-y-0 left-0 bg-white/5 backdrop-blur-xl border-r border-white/10 py-8 px-4 gap-6 z-20">
        <div className="px-4">
          <h1 className="text-2xl font-bold text-primary">Gobus</h1>
          <p className="text-xs text-on-surface-variant">Admin Console</p>
        </div>

        <div className="flex items-center gap-3 px-4 mb-4">
          <div className="w-10 h-10 rounded-full bg-primary-container overflow-hidden">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLqOtdXZi7F-x6VIMoNoOfgJP9BfFoiTEjS3eRp0_FC1T3t0mqcYd4It9ihKmmjTRoQOHzN9bQnE56mLu32CsUvmKORDlSauOueIFPqoq9MHKAL8kozGJcH_AJNHUnXi1gnzWOEAAhRbYWibVcbFBlmT_TQFcH8DIXR-hfueoQQoidz9stEu4heCIiTcvqvVL-UkQKAc5A0aBauCXoCY434Gr48ylxOClWu102Bj4o_bs--XOM41jXiMv6Ora4aI6WzNbRe6wODpc" 
              alt="Avatar" 
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <p className="text-sm font-bold">Nyabugogo Terminal</p>
            <p className="text-xs text-on-surface-variant">Master Admin</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1">
          <NavItem icon={<LayoutDashboard size={20} />} label="Overview" active />
          <NavItem icon={<Bus size={20} />} label="Fleet" />
          <NavItem icon={<CreditCard size={20} />} label="Revenue" />
          <NavItem icon={<Calendar size={20} />} label="Schedules" />
          <NavItem icon={<BarChart3 size={20} />} label="Reports" />
        </nav>

        <div className="px-4 mb-6">
          <button className="w-full py-2 bg-primary text-on-primary rounded-lg font-bold text-sm hover:opacity-90 transition-all">
            Generate Report
          </button>
        </div>

        <div className="pt-6 border-t border-outline-variant space-y-1">
          <NavItem icon={<Settings size={20} />} label="Settings" />
          <NavItem icon={<LogOut size={20} />} label="Sign Out" />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-[280px] relative z-10">
        {/* Header */}
        <header className="sticky top-0 z-20 bg-white/5 backdrop-blur-md border-b border-white/10 h-16 flex items-center justify-between px-8">
          <h2 className="text-xl font-bold">Dashboard Overview</h2>
          <div className="flex items-center gap-6">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" size={18} />
              <input 
                type="text" 
                placeholder="Search data..." 
                className="bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-1.5 text-sm w-64 focus:outline-none focus:ring-2 focus:ring-primary/20 text-white placeholder-white/20"
              />
            </div>
            <div className="flex items-center gap-4">
              <button className="relative p-2 text-on-surface-variant hover:text-primary transition-colors">
                <Bell size={20} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-surface"></span>
              </button>
              <button className="p-2 text-on-surface-variant hover:text-primary transition-colors">
                <HelpCircle size={20} />
              </button>
            </div>
          </div>
        </header>

        <div className="p-8 max-w-[1440px] mx-auto space-y-8">
          {/* KPI Cards */}
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <KPICard 
              icon={<CreditCard className="text-primary" />} 
              label="Total Revenue" 
              value="RWF 4.2M" 
              trend="+12.5%" 
              trendUp 
            />
            <KPICard 
              icon={<Ticket className="text-secondary" />} 
              label="Today's Bookings" 
              value="1,284" 
              trend="+8%" 
              trendUp 
            />
            <KPICard 
              icon={<Bus className="text-tertiary" />} 
              label="Active Buses" 
              value="42/48" 
              trend="92% Utilized" 
            />
            <KPICard 
              icon={<Users className="text-error" />} 
              label="User Growth" 
              value="8.4k" 
              trend="+24%" 
              trendUp 
            />
          </section>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Chart Area */}
            <div className="lg:col-span-2 bg-white/5 backdrop-blur-2xl rounded-[32px] border border-white/10 p-6 shadow-sm overflow-hidden relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[60px] -mr-32 -mt-32 rounded-full"></div>
              <div className="relative z-10">
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <h3 className="font-bold text-lg">Revenue Trends</h3>
                    <p className="text-sm text-white/40">Monthly analysis of terminal performance</p>
                  </div>
                  <div className="flex gap-1 bg-white/5 p-1 rounded-lg">
                    <button className="px-4 py-1 text-xs font-bold bg-white/10 rounded shadow-sm text-white">Week</button>
                    <button className="px-4 py-1 text-xs text-white/40 hover:bg-white/10 rounded transition-colors">Month</button>
                  </div>
                </div>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                      <defs>
                        <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                      <XAxis 
                        dataKey="day" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 12}} 
                        dy={10}
                      />
                      <YAxis 
                        hide 
                      />
                      <Tooltip 
                        contentStyle={{backgroundColor: 'rgba(10,10,15,0.8)', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)'}}
                        itemStyle={{color: '#fff'}}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="revenue" 
                        stroke="#6366f1" 
                        strokeWidth={3} 
                        fillOpacity={1} 
                        fill="url(#colorRevenue)" 
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Side Status and Actions */}
            <div className="flex flex-col gap-6">
              <div className="bg-primary text-on-primary p-6 rounded-xl shadow-lg relative overflow-hidden">
                <Bus className="absolute -right-4 -bottom-4 w-32 h-32 opacity-10" />
                <h4 className="font-bold mb-2">Terminal Status</h4>
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-2 h-2 bg-secondary-container rounded-full animate-pulse" />
                  <span className="text-sm font-bold">Operational • Low Congestion</span>
                </div>
                <p className="text-sm opacity-90 leading-relaxed">
                  Next peak hour estimated at 17:30. Ensure Gate 4 & 5 are clear for Kigali-Musanze departures.
                </p>
              </div>

              <div className="bg-white/5 backdrop-blur-xl p-6 rounded-[32px] border border-white/10 flex-1">
                <h4 className="text-xs font-bold text-white/40 uppercase tracking-wider mb-6">Quick Actions</h4>
                <div className="grid grid-cols-2 gap-4">
                  <ActionButton icon={<PlusCircle size={24} />} label="Add Route" />
                  <ActionButton icon={<Fuel size={24} />} label="Fuel Log" />
                  <ActionButton icon={<MessageSquare size={24} />} label="Staff Chat" />
                  <ActionButton icon={<RotateCcw size={24} />} label="Backups" />
                </div>
              </div>
            </div>
          </div>

          {/* Recent Bookings Table */}
          <section className="bg-white/5 backdrop-blur-md rounded-[32px] border border-white/10 shadow-sm overflow-hidden">
            <div className="px-6 py-4 flex justify-between items-center border-b border-white/10 bg-white/5">
              <div>
                <h3 className="font-bold">Recent Bookings</h3>
                <p className="text-xs text-white/40">Live feed of passenger transactions</p>
              </div>
              <button className="text-primary text-sm font-bold hover:underline">View All Bookings</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-white/5 border-b border-white/10 text-[10px] text-white/40 uppercase tracking-widest font-bold">
                  <tr>
                    <th className="px-6 py-4">Passenger</th>
                    <th className="px-6 py-4">Route</th>
                    <th className="px-6 py-4">Departure</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Amount</th>
                    <th className="px-6 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {RECENT_BOOKINGS.map((booking) => (
                    <tr key={booking.id} className="hover:bg-white/5 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-primary font-bold text-xs uppercase">
                            {booking.passenger.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <p className="text-sm font-bold">{booking.passenger.name}</p>
                            <p className="text-[10px] text-white/40 leading-none">{booking.passenger.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium">{booking.route}</td>
                      <td className="px-6 py-4 text-sm text-white/40">{booking.departure}</td>
                      <td className="px-6 py-4">
                        <span className={cn(
                          "px-3 py-1 rounded-full text-[10px] font-bold",
                          booking.status === 'Confirmed' && "bg-secondary-container text-on-secondary-container",
                          booking.status === 'Pending' && "bg-tertiary-container/20 text-tertiary-container",
                          booking.status === 'Cancelled' && "bg-error-container text-on-error-container",
                        )}>
                          {booking.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-bold">{booking.amount}</td>
                      <td className="px-6 py-4 text-right">
                        <button className="p-1 text-white/40 hover:text-primary transition-colors">
                          <MoreVertical size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <button className={cn(
      "flex items-center gap-3 w-full px-4 py-2 text-sm font-medium rounded-xl transition-all",
      active 
        ? "bg-white/10 text-white font-semibold shadow-lg" 
        : "text-white/40 hover:bg-white/5"
    )}>
      {icon}
      <span>{label}</span>
    </button>
  );
}

function KPICard({ icon, label, value, trend, trendUp = false }: { icon: React.ReactNode, label: string, value: string, trend: string, trendUp?: boolean }) {
  return (
    <div className="bg-white/5 backdrop-blur-xl p-6 rounded-[32px] border border-white/10 shadow-sm hover:scale-105 active:scale-95 transition-all group">
      <div className="flex justify-between items-start mb-4">
        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
          {icon}
        </div>
        <div className={cn(
          "flex items-center gap-1 text-[10px] font-bold",
          trendUp ? "text-secondary" : "text-white/40"
        )}>
          {trendUp && <TrendingUp size={12} />}
          {trend}
        </div>
      </div>
      <p className="text-xs text-white/40 mb-1 font-medium">{label}</p>
      <h3 className="text-xl font-bold">{value}</h3>
    </div>
  );
}

function ActionButton({ icon, label }: { icon: React.ReactNode, label: string }) {
  return (
    <button className="flex flex-col items-center justify-center gap-2 p-4 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 hover:border-white/20 hover:scale-105 active:scale-95 transition-all group shadow-sm">
      <div className="text-primary transition-transform">
        {icon}
      </div>
      <span className="text-[10px] font-bold text-white uppercase tracking-wider">{label}</span>
    </button>
  );
}
