/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { LogIn, Sparkles } from 'lucide-react';
import { auth, googleProvider, signInWithPopup } from '../firebase';

export default function Login() {
  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="max-w-md w-full space-y-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center text-primary-foreground mx-auto shadow-lg shadow-primary/20">
            <Sparkles size={32} />
          </div>
          <h1 className="text-4xl font-bold tracking-tight">CareerPath AI</h1>
          <p className="text-muted-foreground text-lg">
            Unlock your professional potential with AI-driven guidance and personalized roadmaps.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-card p-8 rounded-2xl border border-border shadow-xl space-y-6"
        >
          <div className="space-y-2">
            <h2 className="text-xl font-semibold">Get Started</h2>
            <p className="text-sm text-muted-foreground">Sign in with your Google account to continue.</p>
          </div>

          <button
            onClick={handleLogin}
            className="w-full flex items-center justify-center gap-3 px-6 py-3 bg-primary text-primary-foreground rounded-xl font-medium hover:opacity-90 transition-all shadow-md active:scale-[0.98]"
          >
            <LogIn size={20} />
            Sign in with Google
          </button>

          <p className="text-xs text-muted-foreground">
            By signing in, you agree to our Terms of Service and Privacy Policy.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-3 gap-4 pt-8"
        >
          {[
            { label: 'AI Analysis', icon: '🤖' },
            { label: 'Roadmaps', icon: '🗺️' },
            { label: 'Resources', icon: '📚' },
          ].map((feature) => (
            <div key={feature.label} className="space-y-1">
              <div className="text-2xl">{feature.icon}</div>
              <p className="text-xs font-medium text-muted-foreground">{feature.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
