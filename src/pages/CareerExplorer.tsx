/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, Briefcase, TrendingUp, DollarSign, ArrowRight } from 'lucide-react';
import { CAREER_PROFILES } from '../constants';
import { cn } from '../lib/utils';

export default function CareerExplorer() {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState<string | null>(null);

  const categories = Array.from(new Set(CAREER_PROFILES.map(c => c.category)));

  const filteredCareers = CAREER_PROFILES.filter(career => {
    const matchesSearch = career.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         career.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || career.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-8 pb-20">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Career Explorer</h1>
        <p className="text-muted-foreground">Discover and filter through various career paths to find your perfect match.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
          <input
            type="text"
            placeholder="Search careers, skills, or descriptions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
          <button
            onClick={() => setSelectedCategory(null)}
            className={cn(
              "px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all",
              !selectedCategory ? "bg-primary text-primary-foreground" : "bg-card border border-border hover:bg-accent"
            )}
          >
            All
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all",
                selectedCategory === cat ? "bg-primary text-primary-foreground" : "bg-card border border-border hover:bg-accent"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filteredCareers.map((career, i) => (
            <motion.div
              key={career.title}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              className="bg-card p-6 rounded-2xl border border-border shadow-sm hover:shadow-md transition-all group flex flex-col"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-3 bg-primary/10 rounded-xl text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Briefcase size={24} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground bg-accent px-2 py-1 rounded">
                  {career.category}
                </span>
              </div>
              
              <h3 className="text-xl font-bold mb-2">{career.title}</h3>
              <p className="text-sm text-muted-foreground mb-6 line-clamp-2 flex-1">
                {career.description}
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="space-y-1">
                  <p className="text-[10px] uppercase text-muted-foreground font-bold">Salary Range</p>
                  <div className="flex items-center gap-1 text-sm font-semibold">
                    <DollarSign size={14} className="text-green-500" />
                    {career.salary}
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] uppercase text-muted-foreground font-bold">Growth</p>
                  <div className="flex items-center gap-1 text-sm font-semibold">
                    <TrendingUp size={14} className="text-blue-500" />
                    {career.growth}
                  </div>
                </div>
              </div>

              <button className="w-full py-2 bg-accent hover:bg-primary hover:text-primary-foreground rounded-xl text-sm font-bold transition-all flex items-center justify-center gap-2">
                Learn More
                <ArrowRight size={16} />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filteredCareers.length === 0 && (
        <div className="text-center py-20 space-y-4">
          <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto text-muted-foreground">
            <Search size={32} />
          </div>
          <h2 className="text-xl font-bold">No careers found</h2>
          <p className="text-muted-foreground">Try adjusting your search or filters to find what you're looking for.</p>
          <button 
            onClick={() => { setSearchQuery(''); setSelectedCategory(null); }}
            className="text-primary font-bold hover:underline"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );
}
