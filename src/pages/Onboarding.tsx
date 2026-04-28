import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Button, Card } from '../components/ui/PlayfulUI';
import { User, CheckCircle2, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Grade } from '../types';

export default function Onboarding() {
  const { profile, updateProfile } = useAuth();
  const [selectedGrade, setSelectedGrade] = useState<Grade | null>(null);

  const handleComplete = async () => {
    if (selectedGrade) {
      await updateProfile({ grade: selectedGrade });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-6 flex flex-col justify-center">
      <div className="max-w-sm mx-auto w-full">
        <header className="text-center mb-10">
          <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-3xl mx-auto flex items-center justify-center mb-6">
            <User size={32} />
          </div>
          <h1 className="text-3xl font-black mb-2">Welcome!</h1>
          <p className="text-slate-500 font-medium tracking-tight">Tell us your grade so we can customize your missions.</p>
        </header>

        <Card className="mb-10">
          <p className="text-xs font-black text-slate-400 uppercase mb-4 tracking-widest text-center">Select Your Grade</p>
          <div className="grid grid-cols-3 gap-3">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((g) => (
              <button
                key={g}
                onClick={() => setSelectedGrade(g as Grade)}
                className={`h-14 rounded-2xl font-black text-lg transition-all border-4 flex items-center justify-center ${
                  selectedGrade === g 
                    ? 'bg-blue-500 border-blue-600 text-white translate-y-[-2px] shadow-lg shadow-blue-100' 
                    : 'bg-white border-slate-100 text-slate-400 hover:border-blue-200'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </Card>

        <Button 
          variant="primary" 
          size="lg" 
          className="w-full flex items-center justify-center gap-2"
          disabled={!selectedGrade}
          onClick={handleComplete}
        >
          Join the Mission <ChevronRight size={20} />
        </Button>
      </div>
    </div>
  );
}
