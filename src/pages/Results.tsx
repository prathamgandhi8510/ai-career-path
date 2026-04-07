/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight, BookOpen, Video, FileText, Map, Zap } from 'lucide-react';
import { useLocation, Link } from 'react-router-dom';
import { CareerRecommendation } from '../types';
import { cn } from '../lib/utils';

export default function Results() {
  const location = useLocation();
  const results = location.state?.results as CareerRecommendation[];

  if (!results) {
    return (
      <div className="text-center py-20 space-y-4">
        <h1 className="text-2xl font-bold">No results found</h1>
        <Link to="/assessment" className="text-primary hover:underline">Take the assessment first</Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-12 pb-20">
      <div className="text-center space-y-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mx-auto text-white shadow-lg shadow-green-500/20"
        >
          <CheckCircle2 size={32} />
        </motion.div>
        <h1 className="text-4xl font-bold tracking-tight">Your Career Matches</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Based on your skills, interests, and personality, we've identified these top paths for your future.
        </p>
      </div>

      <div className="grid gap-8">
        {results.map((career, i) => (
          <motion.div
            key={career.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-card rounded-3xl border border-border shadow-xl overflow-hidden"
          >
            <div className="p-8 md:p-10 grid md:grid-cols-[1fr_300px] gap-10">
              <div className="space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <h2 className="text-3xl font-bold">{career.title}</h2>
                    <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-bold rounded-full">
                      {career.matchPercentage}% Match
                    </span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    {career.description}
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-semibold flex items-center gap-2">
                    <Map className="text-primary" size={24} />
                    Career Roadmap
                  </h3>
                  <div className="relative pl-8 space-y-6 before:absolute before:left-3 before:top-2 before:bottom-2 before:w-0.5 before:bg-border">
                    {career.roadmap.map((step, idx) => (
                      <div key={idx} className="relative">
                        <div className="absolute -left-8 top-1.5 w-6 h-6 rounded-full bg-background border-2 border-primary flex items-center justify-center text-[10px] font-bold text-primary">
                          {idx + 1}
                        </div>
                        <p className="text-sm font-medium">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-8 bg-accent/30 p-8 rounded-2xl border border-border/50">
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <Zap className="text-orange-500" size={20} />
                    Required Skills
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {career.requiredSkills.map(skill => (
                      <span key={skill} className="px-3 py-1 bg-background border border-border rounded-lg text-xs font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                    <BookOpen className="text-blue-500" size={20} />
                    Top Resources
                  </h3>
                  <div className="space-y-3">
                    {career.resources.map((res, idx) => (
                      <a
                        key={idx}
                        href={res.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 bg-background border border-border rounded-xl hover:border-primary transition-colors group"
                      >
                        <div className="p-2 bg-accent rounded-lg group-hover:text-primary transition-colors">
                          {res.type === 'video' ? <Video size={16} /> : <FileText size={16} />}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold truncate">{res.title}</p>
                          <p className="text-[10px] text-muted-foreground">{res.provider}</p>
                        </div>
                        <ArrowRight size={14} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-center">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-xl font-bold hover:opacity-90 transition-all"
        >
          Back to Dashboard
          <ArrowRight size={20} />
        </Link>
      </div>
    </div>
  );
}
