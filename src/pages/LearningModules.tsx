import React, { useState } from 'react';
import { LEARNING_MODULES } from '../constants';
import { Button, Card } from '../components/ui/PlayfulUI';
import { Play, CheckCircle, Info, ChevronRight, ChevronLeft } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useDeviceStatus } from '../hooks/useDeviceStatus';
import { useAuth } from '../hooks/useAuth';
import { Link } from 'react-router';

export default function LearningModules() {
  const [selectedModule, setSelectedModule] = useState<typeof LEARNING_MODULES[0] | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const { networkQuality } = useDeviceStatus();
  const { addPoints, user } = useAuth();

  const handleNext = () => {
    if (selectedModule && currentStep < selectedModule.steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      setFinishedModule(true);
    }
  };

  const handleBack = () => {
    if (finishedModule) setFinishedModule(false);
    else if (currentStep > 0) setCurrentStep(currentStep - 1);
    else setSelectedModule(null);
  };

  const [finishedModule, setFinishedModule] = useState(false);

  if (finishedModule) {
    return (
      <div className="p-6 pb-24 text-center flex flex-col items-center justify-center min-h-[70vh]">
        <div className="w-20 h-20 bg-green-100 rounded-3xl flex items-center justify-center mb-6">
          <CheckCircle className="text-green-500 w-12 h-12" />
        </div>
        <h2 className="text-3xl font-black mb-2">Mission Complete!</h2>
        <p className="text-slate-500 mb-8 font-medium">You've mastered this module. Great job, Eco-Guardian!</p>
        <div className="flex flex-col gap-4 w-full">
          <Button variant="primary" onClick={() => { setSelectedModule(null); setFinishedModule(false); setCurrentStep(0); }}>
            Back to Missions
          </Button>
          <Link to="/quiz" className="w-full">
            <Button variant="ghost" className="w-full">Take a Quiz Challenge</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (selectedModule) {
    const isFinalStep = currentStep === selectedModule.steps.length - 1;
    const step = selectedModule.steps[currentStep];

    return (
      <div className="min-h-screen bg-slate-50 p-6 pb-24">
        <Button variant="ghost" onClick={handleBack} className="mb-4">
          <ChevronLeft className="mr-2" /> Back
        </Button>

        <motion.div
          key={currentStep}
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: -50, opacity: 0 }}
        >
          <Card className="mb-6 p-0 border-blue-400 border-4 overflow-hidden shadow-2xl shadow-blue-100">
            {step.imageUrl && (
               <div className="w-full h-56 overflow-hidden">
                  <img src={step.imageUrl} alt={step.title} className="w-full h-full object-cover" />
               </div>
            )}
            
            <div className="p-6">
              <h2 className="text-2xl font-black text-blue-600 mb-4">{step.title}</h2>
              <p className="text-slate-700 leading-relaxed font-medium text-lg mb-6">
                {step.content}
              </p>

              {/* Video Integration ONLY on the FINAL step of the module content */}
              {isFinalStep && (
                <div className="mt-8">
                  <p className="text-sm font-black text-slate-400 mb-2 uppercase tracking-tighter">Final Action: Watch & Verify</p>
                  <div className="aspect-video bg-slate-900 rounded-2xl flex items-center justify-center overflow-hidden border-4 border-slate-100 shadow-xl">
                    {networkQuality === 'bad' ? (
                      <div className="p-8 text-center text-white">
                        <Info className="mx-auto mb-2 text-yellow-400" />
                        <p className="font-bold text-sm">Adaptive Mode Active</p>
                        <a href={selectedModule.videoUrl} target="_blank" rel="noopener noreferrer" className="text-blue-400 underline text-xs mt-2 block">
                          Watch Video Link
                        </a>
                      </div>
                    ) : (
                      <iframe
                        className="w-full h-full"
                        src={selectedModule.videoUrl.replace('watch?v=', 'embed/')}
                        title={step.title}
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      ></iframe>
                    )}
                  </div>
                </div>
              )}
            </div>
          </Card>

          <div className="flex justify-between items-center bg-white p-4 rounded-3xl border-2 border-slate-100 shadow-sm">
            <div className="flex gap-2">
              {selectedModule.steps.map((_, i) => (
                <div key={i} className={`w-3 h-3 rounded-full transition-all ${i === currentStep ? 'bg-blue-500 scale-125' : 'bg-slate-200'}`} />
              ))}
            </div>
            <Button variant="primary" onClick={handleNext}>
              {isFinalStep ? 'Finalize' : 'Continue'} <ChevronRight className="ml-2" />
            </Button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="p-6 pb-24">
      <header className="mb-8">
        <h1 className="text-3xl font-black mb-2">Knowledge Base</h1>
        <p className="text-slate-500 font-medium">Complete modules to earn points and help the planet!</p>
      </header>

      <div className="grid gap-6">
        {LEARNING_MODULES.map((module) => (
          <Card key={module.id} className="p-0 overflow-hidden border-b-8 border-b-blue-100">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <span className="px-3 py-1 bg-blue-100 text-blue-600 text-xs font-black rounded-full uppercase tracking-widest">
                  {module.category}
                </span>
              </div>
              <h3 className="text-xl font-extrabold mb-2">{module.title}</h3>
              <p className="text-sm text-slate-600 mb-6">{module.description}</p>
              <div className="flex gap-4">
                <Button variant="primary" onClick={() => setSelectedModule(module)} className="flex-1">
                  <Play className="mr-2 fill-white" size={18} /> Watch & Learn
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
