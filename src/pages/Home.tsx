import React from 'react';
import { Droplets, Shield, Award, ArrowRight, Zap, LogIn, Brain, ChevronRight } from 'lucide-react';
import { Button, Card } from '../components/ui/PlayfulUI';
import { motion } from 'motion/react';
import { Link } from 'react-router';
import { useDeviceStatus } from '../hooks/useDeviceStatus';
import { useAuth } from '../hooks/useAuth';
import { LEARNING_MODULES } from '../constants';

export default function Home() {
  const { isLowBattery, networkQuality } = useDeviceStatus();
  const { user, profile, login, loading } = useAuth();

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>;
  }

  return (
    <div className="flex flex-col gap-8 pb-20 relative">
      {!user && (
        <div className="absolute top-6 right-6 z-20">
          <Link to="/login">
            <Button variant="ghost" className="bg-white/10 backdrop-blur-md text-white border-white/20 hover:bg-white/20">
              Sign In
            </Button>
          </Link>
        </div>
      )}
      <header className="relative py-12 px-6 bg-gradient-to-br from-blue-600 to-blue-400 rounded-b-[3rem] overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative z-10 text-white"
        >
          <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold mb-4">
            NGO Initiative for Water Security
          </span>
          <h1 className="text-4xl font-black mb-2">EcoDrop</h1>
          <p className="text-blue-50 opacity-90 max-w-xs">
            Join {user ? profile?.displayName : 'the mission'} to stop "Zero Water Day" and save our planet.
          </p>

          <div className="mt-8 flex gap-4">
            {user ? (
               profile?.grade === 0 ? (
                <Link to="/onboarding">
                  <Button variant="accent">Complete Profile</Button>
                </Link>
               ) : (
                <Link to="/learn">
                  <Button variant="accent">Start Learning</Button>
                </Link>
               )
            ) : (
              <Link to="/login">
                <Button variant="accent" className="flex items-center gap-2">
                  <LogIn size={20} /> Login / Sign Up
                </Button>
              </Link>
            )}
          </div>
        </motion.div>

        {/* Decorative Wave */}
        <div className="absolute bottom-0 left-0 w-full opacity-20">
          <svg viewBox="0 0 1440 320" className="w-full h-auto">
            <path fill="#ffffff" fillOpacity="1" d="M0,192L80,186.7C160,181,320,171,480,186.7C640,203,800,245,960,240C1120,235,1280,181,1360,154.7L1440,128L1440,320L1360,320C1280,320,1120,320,960,320C800,320,640,320,480,320C320,320,160,320,80,320L0,320Z"></path>
          </svg>
        </div>
      </header>

      {/* Context Awareness Notice */}
      {(isLowBattery || networkQuality === 'bad') && (
        <section className="px-6">
          <div className="bg-yellow-50 border-2 border-yellow-200 rounded-3xl p-4 flex items-center gap-4">
            <Zap className="text-yellow-600 w-8 h-8" />
            <div>
              <p className="text-sm font-bold text-yellow-900">Eco-Pulse Active!</p>
              <p className="text-xs text-yellow-700">
                {isLowBattery ? 'Battery is low. Low-power mode enabled.' : 'Network is limited. Prioritizing essentials.'}
              </p>
            </div>
          </div>
        </section>
      )}

      <section className="px-6 grid grid-cols-2 gap-4">
        <Card className="flex flex-col gap-2">
          <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
            <Droplets className="text-blue-500 w-6 h-6" />
          </div>
          <p className="text-2xl font-black">{profile?.points || 0}</p>
          <p className="text-xs font-bold text-slate-500 uppercase">Aqua Points</p>
        </Card>
        <Card className="flex flex-col gap-2">
          <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
            <Shield className="text-green-500 w-6 h-6" />
          </div>
          <p className="text-2xl font-black">{profile?.impactScore || 0}L</p>
          <p className="text-xs font-bold text-slate-500 uppercase">Water Impact</p>
        </Card>
      </section>

      <section className="px-6 flex flex-col gap-4">
        <h2 className="text-xl font-black">Daily Challenges</h2>
        <Link to="/quiz">
          <Card className="bg-yellow-400 border-yellow-500 text-yellow-900 border-b-8">
            <div className="flex gap-4 items-center">
              <div className="w-12 h-12 bg-white/30 rounded-2xl flex items-center justify-center">
                <Brain className="w-8 h-8" />
              </div>
              <div className="flex-1">
                <p className="font-black text-lg">100 Question Challenge</p>
                <p className="text-xs font-bold opacity-75 uppercase">Master Environmental Science</p>
              </div>
              <ChevronRight />
            </div>
          </Card>
        </Link>
      </section>

      <section className="px-6">
        <div className="flex justify-between items-end mb-4">
          <h2 className="text-xl font-black">Learning Missions</h2>
          <Link to="/learn" className="text-blue-500 text-sm font-bold">See all</Link>
        </div>
        <div className="flex flex-col gap-4">
          {LEARNING_MODULES.slice(0, 3).map((module) => (
            <Link key={module.id} to="/learn">
              <Card className="flex justify-between items-center bg-white border-blue-100 hover:border-blue-400 transition-colors">
                <div className="flex gap-4 items-center">
                  <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center">
                    <Award className="text-blue-600 w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-bold">{module.title}</p>
                    <p className="text-xs text-slate-500">{module.category}</p>
                  </div>
                </div>
                <ArrowRight className="text-slate-300 w-5 h-5" />
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
