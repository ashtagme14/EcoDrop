import React, { useState } from 'react';
import { Truck, Phone, MapPin, Send, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Button, Card } from '../components/ui/PlayfulUI';
import { motion, AnimatePresence } from 'motion/react';

const MOCK_COLLECTORS = [
  { id: '1', name: 'Rajesh Kumar', contact: '+91 98765 43210', types: ['Plastic', 'Paper', 'Metal'], location: 'Pondicherry University Gate', rating: 4.8 },
  { id: '2', name: 'Sarath S.', contact: '+91 98765 12345', types: ['Biodegradable', 'E-Waste'], location: 'Heritage Town Area', rating: 4.5 },
];

export default function CollectorView() {
  const [requestSent, setRequestSent] = useState(false);
  const [selectedCollector, setSelectedCollector] = useState<string | null>(null);

  const handleNotify = (id: string) => {
    setSelectedCollector(id);
    setRequestSent(true);
    setTimeout(() => {
      setRequestSent(false);
      setSelectedCollector(null);
    }, 3000);
  };

  return (
    <div className="p-6 pb-24">
      <header className="mb-8">
        <h1 className="text-3xl font-black mb-2">Waste Collection</h1>
        <p className="text-slate-500 font-medium tracking-tight">Connect with collectors to dispose of your waste responsibly.</p>
      </header>

      <div className="bg-blue-600 rounded-[2.5rem] p-6 mb-8 text-white relative overflow-hidden">
        <div className="relative z-10">
          <p className="text-blue-100 text-xs font-bold uppercase mb-2">Live Map View</p>
          <div className="h-40 bg-blue-500/50 rounded-2xl border-2 border-white/20 flex flex-col items-center justify-center gap-2">
            <MapPin className="text-white animate-bounce" />
            <p className="text-xs font-bold">Scanning for collectors near you...</p>
          </div>
          <p className="text-[10px] mt-2 opacity-70">Location optimization active to save battery.</p>
        </div>
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Truck size={100} />
        </div>
      </div>

      <h2 className="text-xl font-black mb-4">Nearby Collectors</h2>
      <div className="grid gap-4">
        {MOCK_COLLECTORS.map((collector) => (
          <Card key={collector.id} className="relative overflow-hidden">
            <div className="flex justify-between items-start mb-4">
              <div className="flex gap-4 items-center">
                <div className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center font-black text-2xl text-slate-400">
                  {collector.name[0]}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-lg">{collector.name}</h3>
                    <div className="px-2 py-0.5 bg-green-100 text-green-700 text-[10px] font-black rounded-full uppercase">Verified</div>
                  </div>
                  <p className="text-xs text-slate-500 flex items-center gap-1 font-medium">
                    <MapPin size={12} className="text-blue-400" /> {collector.location}
                  </p>
                </div>
              </div>
              <div className="text-right">
                 <p className="text-sm font-black text-yellow-500 tracking-tighter">★ {collector.rating}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {collector.types.map(t => (
                <span key={t} className="text-[10px] px-2 py-1 bg-slate-50 text-slate-600 font-bold rounded-lg border border-slate-100">
                  {t}
                </span>
              ))}
            </div>

            <div className="flex gap-2">
              <Button 
                variant="primary" 
                className="flex-1 text-sm bg-blue-600 shadow-blue-800"
                onClick={() => handleNotify(collector.id)}
                disabled={requestSent && selectedCollector === collector.id}
              >
                {requestSent && selectedCollector === collector.id ? (
                  <span className="flex items-center justify-center gap-2">
                    <CheckCircle2 size={16} /> Sent!
                  </span>
                ) : (
                  <span className="flex items-center justify-center gap-2">
                    <Send size={16} /> Notify for Pickup
                  </span>
                )}
              </Button>
              <Button variant="ghost" className="border-2 border-slate-100" onClick={() => window.open(`tel:${collector.contact}`)}>
                <Phone size={18} className="text-slate-400" />
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <Card className="mt-8 bg-green-50 border-green-100">
        <div className="flex gap-4">
           <ShieldCheck className="text-green-600 w-10 h-10 shrink-0" />
           <div>
              <p className="font-bold text-green-900">Security Note</p>
              <p className="text-xs text-green-700">All collectors are background-checked. Data is encrypted using AES-256 for your protection.</p>
           </div>
        </div>
      </Card>
    </div>
  );
}
