/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, ResponsiveContainer } from 'recharts';
import { Brain, Target, TrendingUp, Sparkles, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { cn } from '../lib/utils';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../firebase';
import { collection, query, where, orderBy, limit, onSnapshot } from 'firebase/firestore';

export default function Dashboard() {
  const { user, profile } = useAuth();
  const [latestAssessment, setLatestAssessment] = React.useState<any>(null);
  const navigate = useNavigate();

  React.useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'assessments'),
      where('userId', '==', user.uid),
      orderBy('timestamp', 'desc'),
      limit(1)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      if (!snapshot.empty) {
        setLatestAssessment(snapshot.docs[0].data());
      }
    });

    return unsubscribe;
  }, [user]);

  const radarData = latestAssessment ? [
    { subject: 'Logic', A: 120, fullMark: 150 },
    { subject: 'Coding', A: 98, fullMark: 150 },
    { subject: 'Design', A: 86, fullMark: 150 },
    { subject: 'Teamwork', A: 99, fullMark: 150 },
    { subject: 'Data', A: 85, fullMark: 150 },
  ] : [
    { subject: 'Logic', A: 0, fullMark: 150 },
    { subject: 'Coding', A: 0, fullMark: 150 },
    { subject: 'Design', A: 0, fullMark: 150 },
    { subject: 'Teamwork', A: 0, fullMark: 150 },
    { subject: 'Data', A: 0, fullMark: 150 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Welcome back, {profile?.displayName || user?.displayName}!</h1>
        <p className="text-muted-foreground">
          {latestAssessment 
            ? "Here is your career analysis based on your latest assessment."
            : "Take your first assessment to unlock personalized career guidance."}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Points', value: profile?.points || 0, icon: Brain, color: 'text-blue-500' },
          { label: 'Assessments', value: profile?.completedAssessments || 0, icon: Target, color: 'text-green-500' },
          { label: 'Badges Earned', value: profile?.badges?.length || 0, icon: TrendingUp, color: 'text-orange-500' },
          { label: 'AI Suggestions', value: latestAssessment ? '3 New' : '0', icon: Sparkles, color: 'text-purple-500' },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-card p-6 rounded-xl border border-border shadow-sm flex items-center gap-4"
          >
            <div className={cn("p-3 rounded-lg bg-accent", stat.color)}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {!latestAssessment ? (
        <div className="bg-primary/5 border border-primary/20 p-12 rounded-3xl text-center space-y-6">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
            <Sparkles size={40} />
          </div>
          <div className="max-w-md mx-auto space-y-2">
            <h2 className="text-2xl font-bold">Ready to find your path?</h2>
            <p className="text-muted-foreground">
              Our dynamic questionnaire evaluates your skills, personality, and interests to suggest the perfect career for you.
            </p>
          </div>
          <button 
            onClick={() => navigate('/assessment')}
            className="px-8 py-3 bg-primary text-primary-foreground rounded-xl font-bold hover:opacity-90 transition-all shadow-lg shadow-primary/20"
          >
            Start Assessment
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
            <h2 className="text-xl font-semibold mb-6">Personality & Skills Profile</h2>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid stroke="var(--border)" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--muted-foreground)', fontSize: 12 }} />
                  <Radar
                    name="User"
                    dataKey="A"
                    stroke="var(--primary)"
                    fill="var(--primary)"
                    fillOpacity={0.6}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Top Career Matches</h2>
            <div className="space-y-4">
              {latestAssessment.analysis.map((career: any, i: number) => (
                <div key={career.title} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{career.title}</span>
                    <span className="text-muted-foreground">{career.matchPercentage}% Match</span>
                  </div>
                  <div className="h-2 w-full bg-accent rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${career.matchPercentage}%` }}
                      className={cn(
                        "h-full rounded-full",
                        i === 0 ? "bg-blue-500" : i === 1 ? "bg-green-500" : "bg-purple-500"
                      )}
                    />
                  </div>
                </div>
              ))}
            </div>
            <button 
              onClick={() => navigate('/results', { state: { results: latestAssessment.analysis } })}
              className="w-full mt-8 py-3 bg-primary text-primary-foreground rounded-xl font-bold hover:opacity-90 transition-all flex items-center justify-center gap-2"
            >
              View Detailed Roadmap
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
