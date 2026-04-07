/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { User, Bell, Shield, Eye, Database, HelpCircle, ChevronRight, Moon, Sun, Trash2, Download, Award } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { cn } from '../lib/utils';

export default function Settings() {
  const { user, profile } = useAuth();
  const [notifications, setNotifications] = React.useState(true);

  const SETTINGS_SECTIONS = [
    {
      title: 'Profile Information',
      icon: User,
      items: [
        { label: 'Display Name', value: profile?.displayName || user?.displayName, type: 'text' },
        { label: 'Email Address', value: user?.email, type: 'text', disabled: true },
      ]
    },
    {
      title: 'Preferences',
      icon: Bell,
      items: [
        { 
          label: 'Push Notifications', 
          description: 'Get notified about new career matches and AI insights.',
          type: 'toggle', 
          enabled: notifications,
          onToggle: () => setNotifications(!notifications)
        },
        { 
          label: 'Weekly Digest', 
          description: 'Receive a summary of your progress and new resources.',
          type: 'toggle', 
          enabled: true 
        },
      ]
    },
    {
      title: 'Privacy & Security',
      icon: Shield,
      items: [
        { label: 'Public Profile', description: 'Allow others to see your achievements and level.', type: 'toggle', enabled: false },
        { label: 'Data Sharing', description: 'Share anonymized data to improve AI recommendations.', type: 'toggle', enabled: true },
      ]
    },
    {
      title: 'Account Data',
      icon: Database,
      items: [
        { label: 'Export My Data', icon: Download, action: () => alert('Exporting data...') },
        { label: 'Delete Account', icon: Trash2, variant: 'destructive', action: () => alert('This action is permanent.') },
      ]
    }
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Manage your account preferences and data.</p>
      </div>

      {/* Profile Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative overflow-hidden bg-primary rounded-3xl p-8 text-primary-foreground shadow-xl"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full -ml-24 -mb-24 blur-2xl" />
        
        <div className="relative flex items-center gap-6">
          <div className="w-20 h-20 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center text-3xl font-bold border border-white/30">
            {profile?.displayName?.[0] || user?.displayName?.[0] || '?'}
          </div>
          <div className="space-y-1">
            <h2 className="text-2xl font-bold">{profile?.displayName || user?.displayName}</h2>
            <p className="text-primary-foreground/80 flex items-center gap-2">
              <Award size={16} />
              Level {Math.floor((profile?.points || 0) / 100) + 1} Career Explorer
            </p>
            <div className="flex items-center gap-4 mt-2">
              <div className="px-3 py-1 rounded-full bg-white/10 text-xs font-medium border border-white/10">
                {profile?.points || 0} XP
              </div>
              <div className="px-3 py-1 rounded-full bg-white/10 text-xs font-medium border border-white/10">
                {profile?.completedAssessments || 0} Assessments
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid gap-8">
        {SETTINGS_SECTIONS.map((section, idx) => (
          <motion.section
            key={section.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden"
          >
            <div className="p-6 border-b border-border bg-accent/30 flex items-center gap-3">
              <section.icon size={20} className="text-primary" />
              <h2 className="font-bold">{section.title}</h2>
            </div>
            
            <div className="divide-y divide-border">
              {section.items.map((item, i) => (
                <div key={item.label} className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-accent/10 transition-colors">
                  <div className="space-y-1">
                    <p className="font-medium">{item.label}</p>
                    {item.description && (
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    )}
                  </div>

                  <div className="flex items-center gap-4">
                    {item.type === 'text' && (
                      <span className={cn("text-sm font-medium px-3 py-1 bg-accent rounded-lg", item.disabled && "opacity-50")}>
                        {item.value}
                      </span>
                    )}

                    {item.type === 'toggle' && (
                      <button
                        onClick={item.onToggle}
                        className={cn(
                          "w-12 h-6 rounded-full transition-colors relative",
                          item.enabled ? "bg-primary" : "bg-muted"
                        )}
                      >
                        <motion.div
                          animate={{ x: item.enabled ? 26 : 2 }}
                          className="absolute top-1 left-0 w-4 h-4 bg-white rounded-full shadow-sm"
                        />
                      </button>
                    )}

                    {item.action && (
                      <button
                        onClick={item.action}
                        className={cn(
                          "flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all",
                          item.variant === 'destructive' 
                            ? "text-destructive hover:bg-destructive/10" 
                            : "bg-accent hover:bg-accent/80"
                        )}
                      >
                        {item.icon && <item.icon size={16} />}
                        {item.label.split(' ')[0]}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </motion.section>
        ))}
      </div>

      <div className="text-center pt-8">
        <div className="inline-flex items-center gap-2 text-xs text-muted-foreground bg-accent px-4 py-2 rounded-full">
          <HelpCircle size={14} />
          Need help? Contact support@careerpath.ai
        </div>
        <p className="mt-4 text-[10px] text-muted-foreground uppercase tracking-widest">
          CareerPath AI v1.0.0 • Built with ❤️ for your future
        </p>
      </div>
    </div>
  );
}
