import React from 'react';
import { LogIn, Droplets, ShieldCheck, Trophy, Sparkles } from 'lucide-react';
import { Button, Card } from '../components/ui/PlayfulUI';
import { useAuth } from '../hooks/useAuth';
import { motion } from 'motion/react';

export default function Login() {
  const { login } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-600 flex flex-col items-center justify-center p-6 text-white overflow-hidden relative">
      <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-blue-400 rounded-full blur-3xl opacity-30" />
      <div className="absolute bottom-[-10%] left-[-10%] w-64 h-64 bg-indigo-400 rounded-full blur-3xl opacity-30" />

      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="z-10 text-center w-full max-w-sm"
      >
        <div className="w-24 h-24 bg-white/20 backdrop-blur-xl rounded-[2.5rem] flex items-center justify-center mx-auto mb-8 shadow-2xl border border-white/30">
          <Droplets className="text-white w-12 h-12" />
        </div>
        
        <h1 className="text-5xl font-black mb-4 tracking-tighter">EcoDrop</h1>
        <p className="text-blue-100 font-medium mb-12 px-4 leading-relaxed">
          Create your account or sign in to start your journey as an Eco-Guardian.
        </p>

        <Card className="bg-white/10 backdrop-blur-md border-white/20 text-white border-b-8 border-b-white/5 mb-8">
          <div className="space-y-4">
            <div className="flex items-center gap-4 text-left">
              <div className="bg-white/20 p-2 rounded-xl"><ShieldCheck size={20} /></div>
              <p className="text-sm font-bold">Secure ID Registration</p>
            </div>
            <div className="flex items-center gap-4 text-left">
              <div className="bg-white/20 p-2 rounded-xl"><Trophy size={20} /></div>
              <p className="text-sm font-bold">Earn Eco-Points & Rewards</p>
            </div>
            <div className="flex items-center gap-4 text-left">
              <div className="bg-white/20 p-2 rounded-xl"><Sparkles size={20} /></div>
              <p className="text-sm font-bold">Grade-based Learning Path</p>
            </div>
          </div>
        </Card>

        <Button 
          variant="accent" 
          size="lg" 
          className="w-full py-5 text-xl flex items-center justify-center gap-3"
          onClick={login}
        >
          <LogIn size={24} /> Sign In with Google
        </Button>

        <p className="mt-8 text-xs text-blue-200 opacity-60 font-medium">
          By joining, you agree to become a Guardian of the Earth.
        </p>
      </motion.div>
    </div>
  );
}
