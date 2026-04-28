import React from 'react';
import { REWARDS } from '../constants';
import { Button, Card } from '../components/ui/PlayfulUI';
import { Trophy, ShoppingBag, Trees, Package, Info } from 'lucide-react';
import { motion } from 'motion/react';
import { useAuth } from '../hooks/useAuth';

const iconMap: Record<string, any> = {
  ShoppingBag,
  Trees,
  Package
};

export default function RewardsStore() {
  const { profile, addPoints } = useAuth();
  const userPoints = profile?.points || 0;

  const handleRedeem = (points: number) => {
    if (userPoints >= points) {
      addPoints(-points);
      alert('Reward redeemed! Show this code at Pondicherry University: AQ-' + Math.random().toString(36).substr(2, 6).toUpperCase());
    }
  };

  return (
    <div className="p-6 pb-24">
      <header className="mb-8">
        <h1 className="text-3xl font-black mb-2">Eco Shop</h1>
        <p className="text-slate-500 font-medium">Turn your hard work into real-world impact!</p>
      </header>

      <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-[2.5rem] p-8 mb-8 text-white flex justify-between items-center shadow-lg shadow-yellow-100">
        <div>
          <p className="text-yellow-100 text-sm font-bold uppercase tracking-widest mb-1">Your Balance</p>
          <p className="text-5xl font-black">{userPoints}</p>
          <p className="text-yellow-50 text-xs font-medium mt-1 uppercase">Eco-Points</p>
        </div>
        <div className="bg-white/20 p-4 rounded-3xl backdrop-blur-md">
          <Trophy size={48} className="text-white drop-shadow-md" />
        </div>
      </div>

      <div className="grid gap-6">
        {REWARDS.map((reward) => {
          const Icon = iconMap[reward.icon] || Trophy;
          const canAfford = userPoints >= reward.points;

          return (
            <Card key={reward.id} className={`flex flex-col gap-4 ${!canAfford ? 'opacity-75 grayscale-[0.5]' : 'border-yellow-100'}`}>
              <div className="flex justify-between items-start">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-50 to-orange-50 rounded-3xl flex items-center justify-center">
                  <Icon className="text-orange-500 w-8 h-8" />
                </div>
                <div className="text-right">
                  <p className={`text-xl font-black ${canAfford ? 'text-orange-600' : 'text-slate-400'}`}>{reward.points} Pts</p>
                  {!canAfford && <p className="text-[10px] font-bold text-red-400">Need {reward.points - userPoints} more</p>}
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-bold mb-1">{reward.title}</h3>
                <p className="text-sm text-slate-500 leading-tight">{reward.description}</p>
              </div>

              <Button 
                variant={canAfford ? 'secondary' : 'primary'} 
                disabled={!canAfford}
                className="w-full mt-2"
                onClick={() => handleRedeem(reward.points)}
              >
                {canAfford ? 'Redeem Reward' : 'Keep Working!'}
              </Button>
            </Card>
          );
        })}
      </div>

      <section className="mt-8">
        <div className="bg-slate-100 rounded-3xl p-6 flex items-start gap-4 border-2 border-slate-200">
          <Info className="text-slate-400 shrink-0 mt-1" />
          <div className="text-sm text-slate-600 font-medium">
            <p className="font-bold text-slate-900 mb-1">Redemption Notice</p>
            Rewards can be claimed physically at the <strong>Pondicherry University</strong> Eco-Center upon showing your digital redemption token.
          </div>
        </div>
      </section>
    </div>
  );
}
