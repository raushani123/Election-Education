/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { VOTER_JOURNEY } from '../../constants';
import * as Icons from 'lucide-react';
import { ChevronRight, ChevronDown, CheckCircle2 } from 'lucide-react';

export default function JourneyTimeline() {
  const [activeStep, setActiveStep] = useState<string | null>(VOTER_JOURNEY[0].id);
  const [completedSteps, setCompletedSteps] = useState<Set<string>>(new Set());

  const toggleStepCompletion = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setCompletedSteps(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const progressPercentage = (completedSteps.size / VOTER_JOURNEY.length) * 100;

  return (
    <section id="learning" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">Your Roadmap</h2>
          <h3 className="text-4xl font-bold text-gray-900 tracking-tight">The First-Time Voter Checklist</h3>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Ready to make your voice heard? Follow these 5 steps to ensure you're prepared for Election Day.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-12 max-w-3xl mx-auto">
          <div className="flex justify-between text-sm font-medium text-gray-500 mb-2">
            <span>Progress</span>
            <span>{completedSteps.size} of {VOTER_JOURNEY.length} completed</span>
          </div>
          <div className="h-3 w-full bg-gray-200 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-blue-600 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>
        </div>

        <div className="relative max-w-3xl mx-auto">
          <div className="space-y-6">
            {VOTER_JOURNEY.map((step, idx) => {
              const IconComponent = (Icons as any)[step.icon.split('-').map((s: string) => s.charAt(0).toUpperCase() + s.slice(1)).join('')] || Icons.HelpCircle;
              const isEven = idx % 2 === 0;

              const isCompleted = completedSteps.has(step.id);

              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="w-full"
                >
                  <div 
                    className={`p-6 md:p-8 rounded-3xl bg-white border shadow-sm cursor-pointer transition-all hover:shadow-md 
                      ${activeStep === step.id ? 'ring-2 ring-blue-500 border-transparent' : 'border-gray-200'}
                      ${isCompleted ? 'bg-blue-50/30' : ''}
                    `}
                    onClick={() => setActiveStep(activeStep === step.id ? null : step.id)}
                  >
                    <div className="flex items-center gap-4">
                      {/* Checkbox */}
                      <button 
                        onClick={(e) => toggleStepCompletion(step.id, e)}
                        className={`shrink-0 flex items-center justify-center w-8 h-8 rounded-full border-2 transition-colors
                          ${isCompleted ? 'bg-green-500 border-green-500 text-white' : 'border-gray-300 text-transparent hover:border-green-400'}
                        `}
                        aria-label={`Mark ${step.title} as ${isCompleted ? 'incomplete' : 'complete'}`}
                      >
                        <CheckCircle2 className={`w-5 h-5 ${isCompleted ? 'opacity-100' : 'opacity-0'}`} />
                      </button>

                      <div className={`p-3 rounded-2xl ${isCompleted ? 'bg-green-100 text-green-700' : 'bg-blue-50 text-blue-600'}`}>
                        <IconComponent className="w-6 h-6" />
                      </div>
                      
                      <div className="flex-1">
                        <h4 className={`text-xl font-bold ${isCompleted ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                          {step.title}
                        </h4>
                        <p className="text-gray-600 mt-1 hidden md:block">{step.description}</p>
                      </div>

                      <div className="shrink-0">
                        {activeStep === step.id ? <ChevronDown className="w-5 h-5 text-gray-400" /> : <ChevronRight className="w-5 h-5 text-gray-400" />}
                      </div>
                    </div>

                    <AnimatePresence>
                      {activeStep === step.id && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="pt-6 pl-12 md:pl-24">
                            <p className="text-gray-600 mb-4 md:hidden">{step.description}</p>
                            <ul className="space-y-3">
                              {step.details.map((detail, i) => (
                                <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                                  <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                                  {detail}
                                </li>
                              ))}
                            </ul>
                            
                            {!isCompleted && (
                              <button 
                                onClick={(e) => toggleStepCompletion(step.id, e)}
                                className="mt-6 text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-2"
                              >
                                Mark as Complete <ChevronRight className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
