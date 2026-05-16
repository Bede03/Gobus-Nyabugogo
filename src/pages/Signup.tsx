import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, ArrowRight, Github, Chrome, Bus, User } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      
      if (response.ok) {
        alert('Account created successfully!');
        navigate('/login');
      } else {
        const error = await response.json();
        alert(error.error || 'Signup failed');
      }
    } catch (err) {
      console.error('Signup error:', err);
      alert('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex items-center justify-center p-6">
      {/* Mesh Background */}
      <div className="mesh-gradient-bg">
        <div className="mesh-1" />
        <div className="mesh-2" />
        <div className="mesh-3" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white/5 backdrop-blur-2xl p-10 rounded-[3rem] border border-white/10 shadow-2xl relative z-10"
      >
        <div className="text-center mb-10">
          <div className="w-16 h-16 bg-secondary rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-secondary/20">
            <Bus className="text-white" size={32} />
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">Join Gobus</h1>
          <p className="text-white/40 font-medium">Create your account to start traveling</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest pl-1">Full Name</label>
            <div className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/10 focus-within:border-secondary/50 transition-all">
              <User size={20} className="text-white/20" />
              <input 
                type="text" 
                placeholder="Keza Uwimana" 
                className="bg-transparent border-none focus:outline-none w-full font-medium text-white placeholder-white/10"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest pl-1">Email Address</label>
            <div className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/10 focus-within:border-secondary/50 transition-all">
              <Mail size={20} className="text-white/20" />
              <input 
                type="email" 
                placeholder="keza@example.com" 
                className="bg-transparent border-none focus:outline-none w-full font-medium text-white placeholder-white/10"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest pl-1">Password</label>
            <div className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/10 focus-within:border-secondary/50 transition-all">
              <Lock size={20} className="text-white/20" />
              <input 
                type="password" 
                placeholder="••••••••" 
                className="bg-transparent border-none focus:outline-none w-full font-medium text-white placeholder-white/10"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button 
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-white text-black py-4 rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-[1.02] active:scale-95 shadow-lg transition-all text-lg disabled:opacity-50"
          >
            {isSubmitting ? 'Creating Account...' : 'Create Account'}
            <ArrowRight size={20} />
          </button>
        </form>

        <p className="mt-10 text-center text-sm text-white/40 font-medium">
          Already have an account? <Link to="/login" className="text-secondary hover:underline">Sign in instead</Link>
        </p>
      </motion.div>
    </div>
  );
}
