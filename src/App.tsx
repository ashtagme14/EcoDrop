/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import LearningModules from './pages/LearningModules';
import CollectorView from './pages/CollectorView';
import RewardsStore from './pages/RewardsStore';
import Profile from './pages/Profile';
import QuizPortal from './pages/QuizPortal';
import Login from './pages/Login';
import Onboarding from './pages/Onboarding';
import LabObservations from './pages/LabObservations';
import { useAuth } from './hooks/useAuth';

function ProtectedRoute({ children, profile }: { children: React.ReactNode; profile: any }) {
  const { user, loading } = useAuth();
  
  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  if (!user) return <Navigate to="/login" replace />;
  
  // If user is new (hasn't done onboarding - we'll check if grade exists and is > 0)
  // Actually our default in useAuth was grade: 1. Let's change useAuth to set it as 0 or null first for new users.
  if (profile && profile.grade === 0) return <Navigate to="/onboarding" replace />;

  return <>{children}</>;
}

export default function App() {
  const { user, profile, loading } = useAuth();

  if (loading) return null;

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 font-sans text-slate-900 md:pl-20">
        <main className="max-w-2xl mx-auto min-h-screen bg-white shadow-sm md:shadow-none">
          <Routes>
            <Route path="/login" element={!user ? <Login /> : <Navigate to="/" replace />} />
            <Route path="/onboarding" element={user && profile?.grade === 0 ? <Onboarding /> : <Navigate to="/" replace />} />
            
            <Route path="/" element={<Home />} />
            
            <Route path="/learn" element={<LearningModules />} />
            <Route path="/quiz" element={<QuizPortal />} />
            
            <Route path="/collect" element={<ProtectedRoute profile={profile}><CollectorView /></ProtectedRoute>} />
            <Route path="/rewards" element={<ProtectedRoute profile={profile}><RewardsStore /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute profile={profile}><Profile /></ProtectedRoute>} />
            <Route path="/labs" element={<LabObservations />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Navbar />
      </div>
    </BrowserRouter>
  );
}
