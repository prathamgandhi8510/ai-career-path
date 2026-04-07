/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Award, Star, Zap, Trophy, Target, Sparkles } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { cn } from '../lib/utils';

const BADGES = [
  { id: 'b1', title: 'First Step', description: 'Completed your first assessment', icon: Target, color: 'text-blue-500', points: 100 },
  { id: 'b2', title: 'AI Explorer', description: 'Used the AI Chatbot for the first time', icon: Sparkles, color: 'text-purple-500', points: 50 },
  { id: 'b3', title: 'Career Master', description: 'Completed 5 assessments', icon: Trophy, color: 'text-orange-500', points: 500 },
  { id: 'b4', title: 'Skill Seeker', description: 'Viewed 3 different career roadmaps', icon: Zap, color: 'text-yellow-500', points: 200 },
];

export default function Achievements() {
  const { profile } = useAuth();
  const userPoints = profile?.points || 0;
  const userBadges = profile?.badges || [];

  return (
    <div className="space-y-12">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Your Achievements</h1>
        <p className="text-muted-foreground">Track your progress and unlock new career milestones.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="bg-card p-8 rounded-3xl border border-border shadow-xl text-center space-y-4">
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
            <Star size={32} />
          </div>
          <div>
            <p className="text-4xl font-bold">{userPoints}</p>
            <p className="text-sm text-muted-foreground uppercase tracking-wider font-bold">Total Points</p>
          </div>
        </div>

        <div className="bg-card p-8 rounded-3xl border border-border shadow-xl text-center space-y-4">
          <div className="w-16 h-16 bg-orange-500/10 rounded-full flex items-center justify-center mx-auto text-orange-500">
            <Trophy size={32} />
          </div>
          <div>
            <p className="text-4xl font-bold">{userBadges.length}</p>
            <p className="text-sm text-muted-foreground uppercase tracking-wider font-bold">Badges Earned</p>
          </div>
        </div>

        <div className="bg-card p-8 rounded-3xl border border-border shadow-xl text-center space-y-4">
          <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto text-green-500">
            <Award size={32} />
          </div>
          <div>
            <p className="text-4xl font-bold">Level {Math.floor(userPoints / 100) + 1}</p>
            <p className="text-sm text-muted-foreground uppercase tracking-wider font-bold">Current Rank</p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Badge Gallery</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BADGES.map((badge, i) => {
            const isUnlocked = userBadges.includes(badge.id) || (badge.id === 'b1' && (profile?.completedAssessments || 0) > 0);
            return (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className={cn(
                  "bg-card p-6 rounded-2xl border border-border shadow-sm flex flex-col items-center text-center space-y-4 transition-all",
                  !isUnlocked && "opacity-50 grayscale"
                )}
              >
                <div className={cn("p-4 rounded-full bg-accent", badge.color)}>
                  <badge.icon size={32} />
                </div>
                <div>
                  <h3 className="font-bold">{badge.title}</h3>
                  <p className="text-xs text-muted-foreground">{badge.description}</p>
                </div>
                <div className="pt-2">
                  <span className="px-3 py-1 bg-accent rounded-full text-[10px] font-bold uppercase tracking-wider">
                    {badge.points} PTS
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
