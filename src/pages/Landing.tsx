/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { 
  Search, MapPin, Calendar, Users, 
  ArrowRight, ShieldCheck, Armchair, QrCode,
  Bell, HelpCircle, CheckCircle2, ChevronRight, Apple, Play,
  Ticket
} from 'lucide-react';
import { cn } from '../lib/utils';
import { POPULAR_ROUTES as STATIC_ROUTES } from '../constants';
import { Link } from 'react-router-dom';
import { Route } from '../types';

export default function Landing() {
  const [routes, setRoutes] = useState<Route[]>([]);

  useEffect(() => {
    fetch('/api/routes')
      .then(res => res.json())
      .then(data => setRoutes(data))
      .catch(err => {
        console.error('Failed to fetch routes, using static data', err);
        setRoutes(STATIC_ROUTES);
      });
  }, []);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Mesh Background */}
      <div className="mesh-gradient-bg">
        <div className="mesh-1" />
        <div className="mesh-2" />
        <div className="mesh-3" />
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-50 bg-white/5 backdrop-blur-md border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <h1 className="text-2xl font-black text-primary tracking-tight">Gobus</h1>
            <nav className="hidden md:flex items-center gap-8">
              <Link to="/" className="text-sm font-bold text-white border-b-2 border-primary pb-px">Find Bus</Link>
              <Link to="/booking" className="text-sm font-medium text-white/40 hover:text-primary transition-colors">Schedules</Link>
              <Link to="/verification" className="text-sm font-medium text-white/40 hover:text-primary transition-colors">Support</Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-sm font-bold text-primary px-4 py-2 hover:bg-white/5 rounded-lg transition-all hidden md:block">Language</button>
            <Link to="/login" className="bg-primary text-white px-6 py-2 rounded-lg text-sm font-bold hover:shadow-lg shadow-primary/20 transition-all inline-block">Sign In</Link>
            <div className="hidden lg:flex items-center gap-2 ml-2">
              <button className="p-2 text-white/40 hover:bg-white/5 rounded-full transition-colors"><Bell size={20} /></button>
              <button className="p-2 text-white/40 hover:bg-white/5 rounded-full transition-colors"><HelpCircle size={20} /></button>
            </div>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative pt-16 pb-24 px-8 max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7">
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-5xl lg:text-6xl font-black text-on-surface mb-6 leading-tight"
              >
                Seamless Travel Through the <span className="text-primary italic">Land of a Thousand Hills</span>
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-xl text-on-surface-variant mb-12 max-w-xl leading-relaxed"
              >
                Experience Rwanda's premier digital transit hub. Fast, secure booking for inter-city travel starting from Nyabugogo Terminal.
              </motion.p>

              {/* Search Widget */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white/5 backdrop-blur-2xl p-6 rounded-[32px] shadow-xl border border-white/10 max-w-2xl"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest pl-1">From</label>
                    <div className="flex items-center gap-3 bg-white/5 p-3 rounded-2xl border border-white/5">
                      <MapPin size={20} className="text-primary" />
                      <input type="text" defaultValue="Nyabugogo, Kigali" className="bg-transparent border-none focus:outline-none w-full font-bold text-sm text-white" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest pl-1">To</label>
                    <div className="flex items-center gap-3 bg-white/5 p-3 rounded-2xl border border-white/5">
                      <MapPin size={20} className="text-secondary" />
                      <input type="text" placeholder="Where are you going?" className="bg-transparent border-none focus:outline-none w-full font-bold text-sm text-white placeholder-white/20" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest pl-1">Departure Date</label>
                    <div className="flex items-center gap-3 bg-white/5 p-3 rounded-2xl border border-white/5">
                      <Calendar size={20} className="text-white/40" />
                      <input type="date" className="bg-transparent border-none focus:outline-none w-full font-bold text-sm text-white [color-scheme:dark]" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest pl-1">Passengers</label>
                    <div className="flex items-center gap-3 bg-white/5 p-3 rounded-2xl border border-white/5">
                      <Users size={20} className="text-white/40" />
                      <select className="bg-transparent border-none focus:outline-none w-full font-bold text-sm text-white appearance-none">
                        <option className="bg-background">1 Passenger</option>
                        <option className="bg-background">2 Passengers</option>
                        <option className="bg-background">3 Passengers</option>
                      </select>
                    </div>
                  </div>
                </div>
                <Link 
                  to="/booking"
                  className="w-full bg-white text-black py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 shadow-lg transition-all text-lg"
                >
                  <Search size={24} />
                  Find Your Bus
                </Link>
              </motion.div>
            </div>

            <div className="lg:col-span-5 hidden lg:block relative">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="relative h-[550px] rounded-[2rem] overflow-hidden shadow-2xl"
              >
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXdl8Bc3-yozDwyb1358BtaTafEKruc4mZoSwpS0pbAl0F74J3rj-76sVZTsIi_wA6OXR3Ur6VsZ5t6h3t8JVIq_xZBvb2ut80ufELuwaNxRwe1A4-_BCsvTNDcJrFniH9TCxa8g5e6i3BxPYb5W6y1f136aG9cw-s9DsYFyFzOLfDaJVJdvw0bHVoAls27vYSmywyRlcJYKsFbqVCpvpHLTgQmyobWwOpB1qcCxPdacKUK__c9x2JCF_xEy8_4dDIrXDzt1lN-iA" 
                  alt="Bus" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8 bg-white/10 backdrop-blur-xl p-6 rounded-2xl border border-white/20">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-secondary px-2 py-0.5 rounded-full text-[10px] font-bold text-white uppercase tabular-nums animate-pulse">Active Now</span>
                    <span className="text-xs font-bold text-white">Nyabugogo Live</span>
                  </div>
                  <p className="text-sm font-medium text-white/90">142 buses scheduled for departure today. All systems green.</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Popular Routes */}
        <section className="py-24 px-8 max-w-[1440px] mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-black mb-2 tracking-tight">Popular Routes</h2>
              <p className="text-on-surface-variant">Top-rated journeys from Nyabugogo Terminal</p>
            </div>
            <button className="flex items-center gap-2 text-primary font-bold hover:underline">
              View all routes <ChevronRight size={18} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[250px]">
             {/* Big route card */}
             <div className="md:col-span-2 md:row-span-2 group relative rounded-[2rem] overflow-hidden shadow-lg cursor-pointer">
                {routes[0] && (
                  <>
                    <img src={routes[0].image} alt={routes[0].name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-8 left-8">
                      <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/70 mb-2 block">{routes[0].tag || 'Daily Express'}</span>
                      <h3 className="text-2xl font-black text-white">{routes[0].name}</h3>
                      <p className="text-white/80">{routes[0].duration} • Starting {routes[0].price}</p>
                    </div>
                  </>
                )}
             </div>
             
             {/* Small cards */}
             {routes.slice(1).map((route, i) => (
                <div key={route.id} className="relative group rounded-[2rem] overflow-hidden shadow-lg cursor-pointer">
                   <img src={route.image} alt={route.name} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                   <div className="absolute bottom-6 left-6">
                    <h3 className="font-bold text-white mb-0.5">{route.name}</h3>
                    <p className="text-xs text-white/70">{route.price}</p>
                   </div>
                </div>
             ))}

             {/* Weekend promo */}
             <div className="md:col-span-2 relative bg-primary-container rounded-[2rem] p-8 flex items-center shadow-lg overflow-hidden group">
                <div className="relative z-10 w-full">
                  <h3 className="text-2xl font-black text-on-primary-container mb-2">Weekend Special</h3>
                  <p className="text-on-primary-container/80 font-medium">Get 15% off group bookings of 4+ travelers this Saturday!</p>
                </div>
                <motion.div 
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 4 }}
                  className="absolute -right-8 -bottom-8 opacity-10 group-hover:scale-125 transition-transform"
                >
                  <Ticket size={200} />
                </motion.div>
             </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-24 bg-white/5 backdrop-blur-sm px-8 border-y border-white/5">
          <div className="max-w-[1440px] mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-black mb-4 tracking-tight">Travel with Confidence</h2>
              <p className="text-white/40 max-w-2xl mx-auto font-medium text-lg leading-relaxed">Digitizing Rwanda's transit system to provide you with a world-class travel experience.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <BenefitCard 
                icon={<Search className="text-primary" size={32} />}
                title="Find & Filter"
                desc="Search live schedules from multiple operators at Nyabugogo terminal instantly."
              />
              <BenefitCard 
                icon={<Armchair className="text-secondary" size={32} />}
                title="Pick Your Seat"
                desc="View real-time bus layouts and select your preferred seat before you pay."
              />
              <BenefitCard 
                icon={<QrCode className="text-tertiary" size={32} />}
                title="Scan & Go"
                desc="Receive a digital ticket with a secure QR code. Skip the ticket counter lines."
              />
            </div>
          </div>
        </section>

        {/* App Promo */}
        <section className="py-24 px-8 max-w-[1440px] mx-auto">
          <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[3rem] overflow-hidden flex flex-col md:flex-row items-center p-8 md:p-0 min-h-[500px] relative">
            <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 blur-[100px] -mr-48 -mt-48 rounded-full"></div>
            <div className="p-8 lg:p-24 md:w-1/2 relative z-10">
              <h2 className="text-5xl font-black mb-6 leading-tight">Gobus in your pocket</h2>
              <p className="text-xl text-white/60 mb-12 leading-relaxed">Manage your bookings, track your bus in real-time, and get exclusive mobile-only deals. The future of Rwandan transit is mobile.</p>
              <div className="flex flex-wrap gap-4">
                <AppButton icon={<Apple fill="currentColor" size={24} />} brand="App Store" pre="Download on the" />
                <AppButton icon={<Play fill="currentColor" size={24} />} brand="Google Play" pre="Get it on" />
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center py-16 md:py-24 relative overflow-hidden h-full">
               <motion.div 
                 initial={{ y: 50, opacity: 0 }}
                 whileInView={{ y: 0, opacity: 1 }}
                 className="relative z-10 w-[320px] shadow-2xl rounded-[3rem] overflow-hidden rotate-[-5deg] border-[8px] border-white/10"
               >
                 <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuB8Rpc1ofEWORaOm5_maVy5Sht6UkNX_i1tmandvpKl9OqjAlIm_9SzOXwGmRgXTl0zEmIoucAu6YgQfrsOmlESFsO8HSkStTWu8d4_fNAf-Pi_jy6EwHi35MBTTe2ZGjnUnPDQoiGqaPWbP6QY7NGxWq8eNcKLzpS1UtgRwxpdavsB_ybheucad5O7G3qPLq7b3EQGZ3obD10gagwZp5JbBkBLBxg60ZNHXvcdaiNmNey2hECpinWC9TwD8ORKwIdoXorZnCBwpLc" alt="App" className="w-full" />
               </motion.div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white/5 border-t border-white/10 py-16 px-8 relative z-10">
        <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
          <div>
            <h3 className="text-2xl font-black text-primary mb-2 tracking-tight">Gobus</h3>
            <p className="text-white/40 font-medium">Efficiency in Transit. Connecting Rwanda, hill by hill.</p>
            <p className="text-xs text-white/20 mt-8">© 2024 Gobus Rwanda. Efficiency in Transit.</p>
          </div>
          <div className="grid grid-cols-2 gap-16">
            <div className="space-y-4">
              <h4 className="font-bold text-white tracking-wide uppercase text-xs">Links</h4>
              <ul className="space-y-2 text-sm text-white/40 font-medium">
                <li><Link to="/" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                <li><Link to="/" className="hover:text-primary transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-bold text-white tracking-wide uppercase text-xs">Support</h4>
              <ul className="space-y-2 text-sm text-white/40 font-medium">
                <li><Link to="/verification" className="hover:text-primary transition-colors">Terminal Info</Link></li>
                <li><Link to="/" className="hover:text-primary transition-colors">Contact Support</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function BenefitCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="bg-white/5 backdrop-blur-2xl p-10 rounded-[2.5rem] border border-white/10 shadow-sm hover:scale-105 active:scale-95 transition-all flex flex-col items-center text-center">
      <div className="w-20 h-20 rounded-[2rem] bg-white/5 flex items-center justify-center mb-8 border border-white/5">
        {icon}
      </div>
      <h3 className="text-2xl font-black mb-4 tracking-tight">{title}</h3>
      <p className="text-white/40 font-medium leading-relaxed">{desc}</p>
    </div>
  );
}

function AppButton({ icon, brand, pre }: { icon: React.ReactNode, brand: string, pre: string }) {
  return (
    <button className="flex items-center gap-4 bg-white/5 border border-white/10 text-white px-6 py-3 rounded-2xl hover:bg-white/10 hover:scale-105 transition-all shadow-lg active:scale-95">
      {icon}
      <div className="text-left">
        <p className="text-[10px] font-bold uppercase tracking-widest leading-none mb-1 text-white/20">{pre}</p>
        <p className="text-base font-black leading-none">{brand}</p>
      </div>
    </button>
  );
}
