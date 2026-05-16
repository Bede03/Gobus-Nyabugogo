/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, QrCode, Bus, BarChart3, 
  Settings, LogOut, Search, Bell, HelpCircle,
  CheckCircle2, AlertCircle, Info, MoreVertical,
  X, Flashlight, Maximize2, Filter, ChevronDown
} from 'lucide-react';
import { cn } from '../lib/utils';

const MANIFIEST_DATA = [
  { id: 'GB-992-KGL', passenger: { name: 'MUHIRE Eric' }, seat: '12A', status: 'Boarded' },
  { id: 'GB-104-KGL', passenger: { name: 'MUTONI Sandrine' }, seat: '12B', status: 'Waiting' },
  { id: 'GB-552-KGL', passenger: { name: 'KABERA John' }, seat: '13A', status: 'Boarded' },
  { id: 'INVALID_PAY', passenger: { name: 'UNKNOWN USER' }, seat: '13B', status: 'Flagged' },
];

export default function Verification() {
  const [isScanning, setIsScanning] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const toggleScanner = () => {
    setIsScanning(!isScanning);
    if (!isScanning) {
      setTimeout(() => {
        setIsScanning(false);
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 4000);
      }, 2500);
    }
  };

  return (
    <div className="flex min-h-screen bg-background relative overflow-hidden">
      {/* Mesh Background */}
      <div className="mesh-gradient-bg">
        <div className="mesh-1" />
        <div className="mesh-2" />
        <div className="mesh-3" />
      </div>

      <aside className="hidden lg:flex flex-col w-[280px] fixed inset-y-0 left-0 bg-white/5 backdrop-blur-xl border-r border-white/10 py-8 px-4 gap-6 z-20">
        <div className="px-4">
          <h1 className="text-2xl font-bold text-primary">Gobus</h1>
          <p className="text-xs text-on-surface-variant">Terminal Management</p>
        </div>
        <nav className="flex-1 space-y-1">
          <NavItem icon={<LayoutDashboard size={20} />} label="Overview" />
          <NavItem icon={<QrCode size={20} />} label="Verification" active />
          <NavItem icon={<Bus size={20} />} label="Fleet" />
          <NavItem icon={<BarChart3 size={20} />} label="Reports" />
        </nav>
        <div className="pt-6 border-t border-outline-variant">
           <div className="flex items-center gap-3 px-4 mb-8">
            <div className="w-10 h-10 rounded-full bg-outline-variant overflow-hidden">
               <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHezZdGap8pM2TERFnmX3H-4EVeJG55AKtEEf9SsNK7obDH8hoZeCOU-7FL33iT-e3z9KRU1Aqb1ZMQgjNS5Exfh4RXkX0on7ytBfFQlwJb7I_9DJNUT4Rf2NXgZAflGWGUguO-tTdbFWNSJTDYeWLcxPpJePOTel4mOFL0IhzoxQO7S-ersNBBd_tF8KvkW63kFK5eL5_PppKLHh2iV0vI5pzuVitlFH-jAHs6SpFk_k8MHAAG1DE8VySHyFR-iYgVJV9-J-P2fQ" alt="Admin" className="w-full h-full object-cover" />
            </div>
            <div className="truncate"><p className="text-sm font-bold">Nyabugogo</p></div>
          </div>
          <NavItem icon={<Settings size={20} />} label="Settings" />
        </div>
      </aside>

      <main className="flex-1 lg:ml-[280px] p-8 max-w-[1440px] mx-auto space-y-8 text-on-surface relative z-10">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
           <div>
              <h2 className="text-3xl font-black mb-2 text-white">Verification Desk</h2>
              <div className="flex gap-2">
                <span className="bg-white/10 px-4 py-1 rounded-full text-[10px] font-bold text-white uppercase backdrop-blur-md border border-white/10">Bus ID: KIG-4022A</span>
                <span className="bg-white/5 px-4 py-1 rounded-full text-[10px] font-bold text-white/40 uppercase backdrop-blur-md border border-white/10">Route: Nyabugogo ➔ Rubavu</span>
              </div>
           </div>
           
           <div className="bg-white/5 backdrop-blur-2xl p-2 rounded-2xl shadow-sm border border-white/10 flex items-center divide-x divide-white/10">
              <div className="px-8 text-center text-white">
                <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">Boarded</p>
                <p className="text-2xl font-black text-secondary">24</p>
              </div>
              <div className="px-8 text-center text-white">
                <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest mb-1">Capacity</p>
                <p className="text-2xl font-black">32</p>
              </div>
           </div>
        </header>

        <section onClick={toggleScanner} className="relative group cursor-pointer bg-primary h-[300px] rounded-[3rem] overflow-hidden shadow-xl border border-white/10">
           <div className="absolute inset-0 bg-gradient-to-tr from-primary via-primary-container to-primary-fixed-dim opacity-40" />
           <div className="relative z-10 h-full flex flex-col items-center justify-center text-white">
              <QrCode size={48} className="mb-4" />
              <h3 className="text-2xl font-bold mb-2 uppercase tracking-[0.2em]">Scan Ticket</h3>
              <p className="text-white/70">Point camera at passenger QR code</p>
           </div>
           <div className="absolute top-6 right-6 flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/20">
              <div className="w-2 h-2 bg-secondary rounded-full animate-pulse" />
              <span className="text-[10px] font-bold text-white uppercase">Ready to scan</span>
           </div>
        </section>

        <AnimatePresence>
          {showSuccess && (
            <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} className="fixed top-8 left-1/2 -translate-x-1/2 z-[100] w-full max-w-md bg-white p-6 rounded-[2rem] shadow-2xl border-l-[12px] border-secondary flex items-center gap-6">
               <CheckCircle2 size={32} className="text-secondary" />
               <div className="flex-1"><h4 className="font-black">Verified</h4><p className="text-sm font-medium">Seat 12A • MUHIRE Eric</p></div>
               <button onClick={() => setShowSuccess(false)}><X size={20} /></button>
            </motion.div>
          )}
        </AnimatePresence>

        <section className="bg-white/5 backdrop-blur-2xl rounded-[32px] border border-white/10 shadow-sm overflow-hidden">
          <div className="px-10 py-6 border-b border-white/10 flex items-center justify-between bg-white/5">
            <h3 className="text-xl font-black text-white">Passenger Manifest</h3>
            <div className="flex gap-2">
               <button className="p-2.5 bg-white/5 rounded-xl text-white hover:bg-white/10 transition-colors"><Filter size={20} /></button>
               <button className="p-2.5 bg-white/5 rounded-xl text-white hover:bg-white/10 transition-colors"><Search size={20} /></button>
            </div>
          </div>
          <table className="w-full text-left">
            <thead className="bg-white/5 text-[10px] font-black uppercase tracking-[0.2em] text-white/40">
              <tr><th className="px-10 py-5">Seat</th><th className="px-10 py-5">Passenger</th><th className="px-10 py-5">Status</th><th className="px-10 py-5 text-right">Action</th></tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {MANIFIEST_DATA.map((p) => (
                 <tr key={p.id} className="hover:bg-white/5 transition-colors group">
                    <td className="px-10 py-6"><div className={cn("w-12 h-12 rounded-xl flex items-center justify-center font-black", p.status === 'Boarded' ? "bg-white/10 text-white" : "bg-white/5 text-white/40")}>{p.seat}</div></td>
                    <td className="px-10 py-6"><div><p className={cn("text-base font-black text-white", p.status === 'Flagged' && "text-error")}>{p.passenger.name}</p><p className="text-[10px] font-bold text-white/40">{p.id}</p></div></td>
                    <td className="px-10 py-6"><span className={cn("px-4 py-1 rounded-full text-[10px] font-black uppercase", p.status === 'Boarded' && "bg-secondary text-on-secondary", p.status === 'Waiting' && "bg-white/10 text-white/40", p.status === 'Flagged' && "bg-error text-on-error")}>{p.status}</span></td>
                    <td className="px-10 py-6 text-right">
                      {p.status === 'Waiting' ? <button className="bg-white text-black px-6 py-2 rounded-xl text-xs font-black hover:scale-105 active:scale-95 transition-all">Verify</button> : p.status === 'Flagged' ? <button className="border-2 border-white/20 text-white px-6 py-2 rounded-xl text-xs font-black hover:bg-white/5 transition-all">Retry</button> : <Info size={20} className="ml-auto text-white/40 hover:text-primary cursor-pointer transition-colors"/>}
                    </td>
                 </tr>
              ))}
            </tbody>
          </table>
          <div className="p-6 bg-white/5 flex justify-center"><button className="flex items-center gap-2 text-primary font-black text-sm hover:underline transition-all">View Full Manifest <ChevronDown size={18} /></button></div>
        </section>
      </main>

      <AnimatePresence>
        {isScanning && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[200] bg-black/80 backdrop-blur-md flex flex-col items-center justify-center p-8">
             <div className="relative w-full max-w-sm aspect-square border-4 border-white/20 rounded-[3rem] overflow-hidden shadow-2xl">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDIsQmJirMhTCW5CwCBMaz0NvBPmAArHrcl_3d1KrI04_xkNpaBiQXlRJo58nPHJhjHq8WZHc-khb3qq6CobCJe0EhsRY12-XMubRHOqcBjuS1Jut0V84m3P9FSl66xg46KsHHcaFLa2ie5-m5vvKNRLbUeoknwCzOqWcNSgCSFhvwq3MLovgXYzkRxnjrOdwNFryIrefKl809aCAzjaUdoAHkXlr94SR2SoUKLbHo2BfOaz-GAQNalyl9UqD17tPBY-VOf3gI6pNE" alt="Scanner" className="w-full h-full object-cover opacity-60" />
                <motion.div animate={{ top: ['10%', '90%', '10%'] }} transition={{ repeat: Infinity, duration: 2.5, ease: 'linear' }} className="absolute left-0 right-0 h-1 bg-primary-container shadow-[0_0_15px_#00a1de] z-20" />
             </div>
             <div className="mt-12 text-center text-white"><h3 className="text-3xl font-black mb-2 uppercase">Scanning...</h3><p className="text-white/60">Keep ticket within the frame</p></div>
             <button onClick={toggleScanner} className="mt-16 px-12 py-4 bg-white text-black rounded-full font-black text-sm tracking-widest uppercase">Cancel</button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <button className={cn("flex items-center gap-3 w-full px-4 py-3 text-sm font-medium rounded-xl transition-all", active ? "bg-white/10 text-white font-black" : "text-white/40 hover:bg-white/5")}>
      {icon}<span>{label}</span>
    </button>
  );
}
