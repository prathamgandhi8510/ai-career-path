/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronRight, ChevronLeft, CheckCircle2, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { QUESTIONS } from '../constants';
import { cn } from '../lib/utils';
import { GoogleGenAI, Type } from '@google/genai';
import { db, auth } from '../firebase';
import { collection, addDoc, doc, updateDoc, increment } from 'firebase/firestore';

export default function Assessment() {
  const [currentStep, setCurrentStep] = React.useState(0);
  const [responses, setResponses] = React.useState<Record<string, any>>({});
  const [isAnalyzing, setIsAnalyzing] = React.useState(false);
  const navigate = useNavigate();

  const currentQuestion = QUESTIONS[currentStep];
  const progress = ((currentStep + 1) / QUESTIONS.length) * 100;

  const handleOptionSelect = (value: any) => {
    setResponses((prev) => ({ ...prev, [currentQuestion.id]: value }));
  };

  const nextStep = async () => {
    if (currentStep < QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      await handleFinish();
    }
  };

  const handleFinish = async () => {
    setIsAnalyzing(true);
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error('GEMINI_API_KEY is missing');
      }
      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Analyze these career assessment responses and suggest top 3 careers. 
        Responses: ${JSON.stringify(responses)}
        Provide output in JSON format with title, matchPercentage, description, requiredSkills, roadmap (array of strings), and resources (array of objects with title, type, url, provider).`,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                matchPercentage: { type: Type.NUMBER },
                description: { type: Type.STRING },
                requiredSkills: { type: Type.ARRAY, items: { type: Type.STRING } },
                roadmap: { type: Type.ARRAY, items: { type: Type.STRING } },
                resources: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      title: { type: Type.STRING },
                      type: { type: Type.STRING },
                      url: { type: Type.STRING },
                      provider: { type: Type.STRING }
                    }
                  }
                }
              }
            }
          }
        }
      });

      const analysis = JSON.parse(response.text || '[]');
      
      // Save to Firestore
      if (auth.currentUser) {
        await addDoc(collection(db, 'assessments'), {
          userId: auth.currentUser.uid,
          timestamp: Date.now(),
          responses,
          analysis
        });

        // Update user profile
        await updateDoc(doc(db, 'users', auth.currentUser.uid), {
          points: increment(100),
          completedAssessments: increment(1)
        });
      }

      navigate('/results', { state: { results: analysis } });
    } catch (error) {
      console.error('Analysis error:', error);
      alert('Failed to analyze results. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  if (isAnalyzing) {
    return (
      <div className="max-w-2xl mx-auto text-center space-y-8 py-20">
        <div className="relative w-24 h-24 mx-auto">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 border-4 border-primary/20 border-t-primary rounded-full"
          />
          <div className="absolute inset-0 flex items-center justify-center text-primary">
            <Loader2 size={40} className="animate-spin" />
          </div>
        </div>
        <div className="space-y-4">
          <h1 className="text-3xl font-bold">Analyzing Your Potential...</h1>
          <p className="text-muted-foreground text-lg">
            Our AI is processing your traits, skills, and interests to map out your ideal career path.
          </p>
        </div>
        <div className="flex justify-center gap-2">
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
              className="w-2 h-2 bg-primary rounded-full"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="space-y-2">
        <div className="flex justify-between text-sm font-medium">
          <span className="text-primary">Step {currentStep + 1} of {QUESTIONS.length}</span>
          <span>{Math.round(progress)}% Complete</span>
        </div>
        <div className="h-2 w-full bg-accent rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full bg-primary"
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="bg-card p-8 rounded-2xl border border-border shadow-lg space-y-8"
        >
          <div className="space-y-4">
            <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold uppercase rounded-full tracking-wider">
              {currentQuestion.category}
            </span>
            <h2 className="text-2xl font-semibold leading-tight">
              {currentQuestion.text}
            </h2>
          </div>

          <div className="grid gap-4">
            {currentQuestion.options.map((option) => (
              <button
                key={option.label}
                onClick={() => handleOptionSelect(option.value)}
                className={cn(
                  "flex items-center justify-between p-4 rounded-xl border-2 transition-all text-left group",
                  responses[currentQuestion.id] === option.value
                    ? "border-primary bg-primary/5"
                    : "border-border hover:border-primary/50 hover:bg-accent"
                )}
              >
                <span className="font-medium">{option.label}</span>
                <div className={cn(
                  "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors",
                  responses[currentQuestion.id] === option.value
                    ? "border-primary bg-primary"
                    : "border-muted-foreground group-hover:border-primary/50"
                )}>
                  {responses[currentQuestion.id] === option.value && (
                    <div className="w-2 h-2 bg-white rounded-full" />
                  )}
                </div>
              </button>
            ))}
          </div>

          <div className="flex justify-between pt-4">
            <button
              onClick={prevStep}
              disabled={currentStep === 0}
              className="flex items-center gap-2 px-4 py-2 text-muted-foreground hover:text-foreground disabled:opacity-0 transition-all"
            >
              <ChevronLeft size={20} />
              Back
            </button>
            <button
              onClick={nextStep}
              disabled={!responses[currentQuestion.id]}
              className="flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:opacity-90 disabled:opacity-50 transition-all"
            >
              {currentStep === QUESTIONS.length - 1 ? 'Finish' : 'Next'}
              <ChevronRight size={20} />
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
