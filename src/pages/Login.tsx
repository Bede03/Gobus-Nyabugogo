import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, Lock, ArrowRight, Github, Chrome, Bus } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      
      if (response.ok) {
        navigate('/');
      } else {
        const error = await response.json();
        alert(error.error || 'Login failed');
      }
    } catch (err) {
      console.error('Login error:', err);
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
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary/20">
            <Bus className="text-white" size={32} />
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">Welcome Back</h1>
          <p className="text-white/40 font-medium">Continue your journey with Gobus</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-white/40 uppercase tracking-widest pl-1">Email Address</label>
            <div className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/10 focus-within:border-primary/50 transition-all">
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
            <div className="flex items-center gap-3 bg-white/5 p-4 rounded-2xl border border-white/10 focus-within:border-primary/50 transition-all">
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
            {isSubmitting ? 'Signing In...' : 'Sign In'}
            <ArrowRight size={20} />
          </button>
        </form>

        <div className="mt-10">
          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10"></div></div>
            <div className="relative flex justify-center text-[10px] font-bold uppercase tracking-widest"><span className="bg-[#050505] px-4 text-white/20">Or continue with</span></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="flex items-center justify-center gap-3 bg-white/5 border border-white/10 p-4 rounded-2xl hover:bg-white/10 transition-all">
              <Chrome size={20} className="text-white" />
              <span className="text-sm font-bold text-white">Google</span>
            </button>
            <button className="flex items-center justify-center gap-3 bg-white/5 border border-white/10 p-4 rounded-2xl hover:bg-white/10 transition-all">
              <Github size={20} className="text-white" />
              <span className="text-sm font-bold text-white">Github</span>
            </button>
          </div>
        </div>

        <p className="mt-10 text-center text-sm text-white/40 font-medium">
          Don't have an account? <Link to="/signup" className="text-primary hover:underline">Sign up for free</Link>
        </p>
      </motion.div>
    </div>
  );
}
