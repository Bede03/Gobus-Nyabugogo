/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Bell, Navigation, MapPin, Calendar, 
  Users, ShieldCheck, CreditCard, Smartphone, 
  CheckCircle2, ChevronRight, HelpCircle, 
  DoorOpen, Compass, Info, X
} from 'lucide-react';
import { cn } from '../lib/utils';
import { Link } from 'react-router-dom';

export default function Booking() {
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);
  const [occupiedSeats, setOccupiedSeats] = useState<number[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetch('/api/routes/1/seats')
      .then(res => res.json())
      .then(data => setOccupiedSeats(data))
      .catch(err => console.error('Failed to fetch occupied seats', err));
  }, []);

  const toggleSeat = (i: number) => {
    if (isOccupied(i)) return;
    setSelectedSeats(prev => 
      prev.includes(i) ? prev.filter(s => s !== i) : [...prev, i]
    );
  };

  const handleBooking = async () => {
    if (selectedSeats.length === 0) return;
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          routeId: '1',
          seats: selectedSeats,
          passengerName: 'Guest User'
        })
      });
      const data = await response.json();
      alert(`Booking Successful! ID: ${data.bookingId}`);
      window.location.href = '/';
    } catch (err) {
      console.error('Booking failed', err);
      alert('Booking failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isSelected = (i: number) => selectedSeats.includes(i);
  const isOccupied = (i: number) => occupiedSeats.includes(i);

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Mesh Background */}
      <div className="mesh-gradient-bg">
        <div className="mesh-1" />
        <div className="mesh-2" />
        <div className="mesh-3" />
      </div>

      <header className="sticky top-0 z-50 bg-white/5 backdrop-blur-md border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <Link to="/" className="text-2xl font-black text-primary">Gobus</Link>
            <nav className="hidden md:flex items-center gap-8">
              <Link to="/" className="text-sm font-medium text-white/40">Find Bus</Link>
              <Link to="/booking" className="text-sm font-bold text-white border-b-2 border-primary pb-px">Schedules</Link>
              <Link to="/verification" className="text-sm font-medium text-white/40">Support</Link>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-white/40 hover:bg-white/5 rounded-full"><Bell size={20} /></button>
            <div className="w-8 h-8 rounded-full overflow-hidden border border-white/10">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDvwbA-wNQg2QWjLawKeXkk2NWdXtUUOaWg8PRCDt23nxhmm2rFnYpkl9-ef2ETrY7DdxvY79UqhroXKy_f3biY-tXlhROECzUAnADzHxHUbroIFsRryeNCodyfDcIvqnRBo_YwWhBumiZMOV9bZ8FN5Y5aNJ4-air9mYTzO4yeZN1TBhE-ojxp7JV3E_ifwhrlQIsd5bdlnJMzjVzW_tJsUQvI8VcPyA5R8osUwPMvXE_Y9mzdlxMPiwQBJFjWh4MQuCznHSoEuGA" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-[1440px] mx-auto px-8 py-12 relative z-10">
        <div className="mb-12">
           <h1 className="text-4xl font-black text-white mb-2">Select Your Seats</h1>
           <p className="text-white/40 font-medium">Choose your preferred seating for the trip to Rubavu.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
           <div className="flex-grow space-y-8">
              <div className="bg-white/5 backdrop-blur-2xl p-12 rounded-[48px] border border-white/10 relative shadow-2xl">
                <div className="flex justify-between items-center mb-12 pb-4 border-b border-white/10 text-[10px] font-bold text-white/40 uppercase tracking-widest">
                  <div className="flex items-center gap-2 text-white/60"><Compass size={16} /> Driver</div>
                  <div className="flex items-center gap-2 text-white/60">Entrance <DoorOpen size={16} /></div>
                </div>

                <div className="flex flex-wrap gap-8 mb-12 justify-center">
                  <LegendItem color="border-white/20" label="Available" />
                  <LegendItem color="bg-primary shadow-[0_0_15px_rgba(99,102,241,0.5)]" label="Selected" />
                  <LegendItem color="bg-white/5" label="Occupied" isOccupied />
                </div>

                <div className="grid grid-cols-4 gap-4 max-w-[320px] mx-auto">
                  {Array.from({ length: 32 }, (_, i) => i + 1).map(i => (
                     <div 
                       key={i}
                       onClick={() => toggleSeat(i)}
                       className={cn(
                         "w-14 h-14 rounded-2xl flex items-center justify-center font-black transition-all cursor-pointer",
                         "nth-[4n-2]:mr-8",
                         isSelected(i) ? "bg-primary text-white scale-110 shadow-[0_0_20px_rgba(99,102,241,0.4)]" : 
                         isOccupied(i) ? "bg-white/5 text-white/10 cursor-not-allowed" : 
                         "bg-white/5 border border-white/10 text-white/40 hover:border-primary hover:text-white hover:bg-primary/20"
                       )}
                     >
                       {isOccupied(i) ? <X size={16} /> : i}
                     </div>
                  ))}
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-xl p-10 rounded-[48px] border border-white/10">
                <h3 className="text-2xl font-black mb-8 text-white">Fast Checkout</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
                   <PaymentOption icon={<Smartphone className="text-primary" />} label="MTN MoMo" desc="Instant payment" active />
                   <PaymentOption icon={<Smartphone className="text-white/40" />} label="Airtel Money" desc="Mobile wallet" />
                   <PaymentOption icon={<CreditCard className="text-white/40" />} label="Credit Card" desc="Visa / Mastercard" />
                </div>
                <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
                   <div className="flex items-center gap-3 text-white/40">
                      <ShieldCheck size={20} />
                      <span className="text-xs font-bold uppercase tracking-widest">Secured by RIPS Rwanda</span>
                   </div>
                   <button 
                     onClick={handleBooking}
                     disabled={selectedSeats.length === 0 || isSubmitting}
                     className="w-full md:w-auto px-12 py-4 bg-white text-black font-black rounded-full shadow-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                   >
                      {isSubmitting ? 'Processing...' : `Confirm & Pay ${(selectedSeats.length * 7000).toLocaleString()} RWF`}
                   </button>
                </div>
              </div>
           </div>

           <aside className="w-full lg:w-[400px] space-y-6">
              <div className="bg-white/5 backdrop-blur-2xl p-10 rounded-[48px] shadow-sm border border-white/10">
                 <h2 className="text-xl font-black mb-8 text-primary">Trip Summary</h2>
                 <div className="space-y-10">
                    <div className="relative pl-8">
                       <div className="absolute left-0 top-1 bottom-1 w-0.5 border-l-2 border-dashed border-white/10" />
                       <div className="relative mb-10">
                          <div className="absolute -left-[38px] top-1 w-4 h-4 rounded-full bg-primary ring-8 ring-primary/10" />
                          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-2">Origin</p>
                          <p className="text-xl font-black text-white">Kigali Terminal</p>
                          <p className="text-xs text-white/40 font-medium">Nyabugogo Hub</p>
                       </div>
                       <div className="relative">
                          <div className="absolute -left-[38px] top-1 w-4 h-4 rounded-full bg-secondary ring-8 ring-secondary/10 shadow-[0_0_15px_rgba(255,107,1,0.5)]" />
                          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-2">Destination</p>
                          <p className="text-xl font-black text-white">Rubavu Station</p>
                          <p className="text-xs text-white/40 font-medium">Lake Kivu Exit</p>
                       </div>
                    </div>
                    <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
                       <div><p className="text-[10px] font-black uppercase text-white/40 mb-1">Departure</p><p className="font-black text-lg text-white">14:30 PM</p><p className="text-xs font-bold text-white/20">Oct 24, 2024</p></div>
                       <div><p className="text-[10px] font-black uppercase text-white/40 mb-1">Duration</p><p className="font-black text-lg text-white">3h 45m</p><p className="text-xs font-bold text-white/20">Express Service</p></div>
                    </div>
                 </div>
              </div>

              <div className="bg-primary/5 backdrop-blur-md p-10 rounded-[48px] border border-primary/20">
                 <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-6">Fare Details</p>
                 <div className="space-y-4">
                    <div className="flex justify-between text-sm font-bold text-white"><span>Standard Seat (x{selectedSeats.length})</span><span>{(selectedSeats.length * 7000).toLocaleString()} RWF</span></div>
                    <div className="flex justify-between text-sm text-white/40 font-medium"><span>Booking Fee</span><span>500 RWF</span></div>
                    <div className="flex justify-between text-sm text-secondary font-medium"><span>Discounts</span><span>-500 RWF</span></div>
                    <div className="pt-6 border-t border-white/10 flex justify-between items-end">
                       <div><p className="text-[10px] font-black uppercase text-white/40">Total Amount</p><p className="text-3xl font-black text-primary">{(selectedSeats.length * 7000).toLocaleString()} RWF</p></div>
                       <span className="text-[10px] font-black text-white/20 mb-1">VAT Included</span>
                    </div>
                 </div>
              </div>

              <div className="rounded-[40px] overflow-hidden h-52 relative group border border-white/10 shadow-xl">
                 <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7HLItPQJyR85lvfjIinjLFxeCJOaMBmbyav-WnEE7gG4Gr7AEY66mhYoQPRPNVAIXCf-fXcWo_oPAKbRiCcLm_Qkgx3QXa5O6nvl6pbn1xT0dmBe2Q3tNGjdlHijqlxfhKA6e1Vh9UYUUtL8t_P7Xqjx8MGjByJnK5Y03Zh3xP6q754y_XzAxBRjRP4B2MOdKxI4rMkDXo_O_EeRp-wJvAnBpMs4Iqkuek2Q04UOBFUuHVtwqwL_N89R6wXmCNkq7XN6uDO1PauI" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8">
                    <p className="text-[10px] font-black uppercase text-white mb-1 tracking-widest">Bus ID: RW-EXP-042</p>
                    <p className="text-xs font-bold text-white/80">Volvo B11R • AC • WiFi • USB Ports</p>
                 </div>
              </div>
           </aside>
        </div>
      </main>

      <footer className="py-12 bg-white/5 border-t border-white/10 text-center px-8 relative z-10">
        <p className="text-2xl font-black text-primary tracking-tight mb-2">Gobus</p>
        <p className="text-sm text-white/20 font-medium">© 2024 Gobus Rwanda. Efficiency in Transit.</p>
      </footer>
    </div>
  );
}

function LegendItem({ color, label, isOccupied = false }: { color: string, label: string, isOccupied?: boolean }) {
  return (
    <div className="flex items-center gap-2">
      <div className={cn("w-6 h-6 rounded-lg border border-white/10 flex items-center justify-center", color)}>
        {isOccupied && <X size={12} className="text-white/20" />}
      </div>
      <span className="text-[10px] font-black uppercase tracking-widest text-white/40">{label}</span>
    </div>
  );
}

function PaymentOption({ icon, label, desc, active = false }: { icon: React.ReactNode, label: string, desc: string, active?: boolean }) {
  return (
    <div className={cn("flex items-center p-6 bg-white/5 border border-white/10 rounded-2xl cursor-pointer transition-all hover:bg-white/10 hover:border-white/20 active:scale-95", active ? "bg-white/10 border-primary shadow-[0_0_20px_rgba(99,102,241,0.2)]" : "")}>
      <div className="mr-4">{icon}</div>
      <div className="flex-1"><p className="text-sm font-black text-white">{label}</p><p className="text-[10px] font-bold text-white/40">{desc}</p></div>
      {active && <CheckCircle2 size={20} className="text-primary" />}
    </div>
  );
}
