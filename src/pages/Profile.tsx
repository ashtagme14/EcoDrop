import React from 'react';
import { User, Settings, Award, History, Info, BookCheck, ShieldAlert, Cpu, LogOut } from 'lucide-react';
import { Card, Button } from '../components/ui/PlayfulUI';
import { useAuth } from '../hooks/useAuth';

const LAB_MAPPINGS = [
  { concept: 'Network Optimization', icon: BookCheck, feature: 'Adaptive video streaming & offline caching via usePersistentState.' },
  { concept: 'Energy Efficiency', icon: Cpu, feature: 'Battery monitoring via useDeviceStatus; throttling location updates.' },
  { concept: 'Context Awareness', icon: Info, feature: 'Adjusting content difficulty based on Grade level in UserProfile.' },
  { concept: 'Security / Privacy', icon: ShieldAlert, feature: 'AES-256 simulation and Firebase protected collection paths.' }
];

export default function Profile() {
  const { user, profile, logout, loading } = useAuth();

  if (loading) return null;

  if (!user) {
    return (
      <div className="p-6 flex flex-col items-center justify-center min-h-[80vh] text-center">
        <ShieldAlert size={64} className="text-slate-200 mb-4" />
        <h2 className="text-2xl font-black mb-2">Access Denied</h2>
        <p className="text-slate-500 mb-8">Please join us on the Home page to access your profile.</p>
        <Button variant="primary" onClick={() => window.location.href = '/'}>Go Home</Button>
      </div>
    );
  }

  return (
    <div className="p-6 pb-24">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-black">My Profile</h1>
        <Button variant="ghost" className="p-2" onClick={logout}><LogOut size={20} className="text-red-500" /></Button>
      </div>

      <Card className="flex flex-col items-center text-center gap-4 bg-gradient-to-b from-blue-500 to-blue-600 border-none text-white p-8">
        <div className="w-24 h-24 bg-white rounded-[2rem] flex items-center justify-center p-1 shadow-xl">
           <img 
             src={`https://api.dicebear.com/7.x/bottts/svg?seed=${user.uid}`} 
             alt="Avatar" 
             className="w-full h-full rounded-[1.8rem]"
           />
        </div>
        <div>
          <h2 className="text-2xl font-black">{profile?.displayName || user.displayName}</h2>
          <p className="text-blue-100 font-bold opacity-80 uppercase tracking-widest text-xs">
            {profile?.grade ? `Grade ${profile.grade} Student` : 'Eco Enthusiast'}
          </p>
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-4 mt-6">
        <Card className="p-4 text-center">
          <Award className="mx-auto text-yellow-500 mb-2" />
          <p className="text-xs font-bold text-slate-400 uppercase">Rank</p>
          <p className="font-black">Eco-Warrior</p>
        </Card>
        <Card className="p-4 text-center">
          <History className="mx-auto text-blue-500 mb-2" />
          <p className="text-xs font-bold text-slate-400 uppercase">History</p>
          <p className="font-black">24 Days Live</p>
        </Card>
      </div>

      {/* Lab Observation Section - Required */}
      <section className="mt-10">
        <h3 className="text-xl font-black mb-4 flex items-center gap-2">
          <Cpu className="text-slate-400" /> Lab Observations
        </h3>
        <p className="text-xs text-slate-500 font-bold uppercase mb-4 tracking-tighter">Mobile Computing Concepts Mapping</p>
        <div className="grid gap-3">
          {LAB_MAPPINGS.map((m) => (
            <div key={m.concept} className="bg-white border-2 border-slate-100 rounded-2xl p-4 flex gap-4 items-center">
              <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center shrink-0">
                <m.icon size={20} className="text-blue-600" />
              </div>
              <div>
                <p className="font-bold text-sm text-slate-900">{m.concept}</p>
                <p className="text-xs text-slate-500">{m.feature}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Button variant="ghost" className="w-full mt-10 text-red-400 hover:bg-red-50 hover:text-red-600">
        Sign Out Securely
      </Button>
    </div>
  );
}
