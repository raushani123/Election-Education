import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MYTH_BUSTER_FAQS } from '../../constants';
import * as Icons from 'lucide-react';
import { ShieldCheck, HelpCircle } from 'lucide-react';

export default function MythBuster() {
  const [activeFAQ, setActiveFAQ] = useState<string | null>(MYTH_BUSTER_FAQS[0].id);
  const [showFact, setShowFact] = useState<Record<string, boolean>>({});

  const toggleFact = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setShowFact(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <section id="trust" className="py-24 bg-gray-50 border-y border-gray-100">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-3 bg-red-100 text-red-600 rounded-2xl mb-4">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h2 className="text-sm font-bold text-red-600 uppercase tracking-widest mb-3">Trust & Security</h2>
          <h3 className="text-4xl font-bold text-gray-900 tracking-tight">The Myth-Buster</h3>
          <p className="mt-4 text-lg text-gray-600">
            Let's separate fact from fiction. Here are the verified procedures that keep our elections secure.
          </p>
        </div>

        <div className="space-y-6">
          {MYTH_BUSTER_FAQS.map((faq) => {
            const IconComponent = (Icons as any)[faq.icon.split('-').map((s: string) => s.charAt(0).toUpperCase() + s.slice(1)).join('')] || HelpCircle;
            const isShowingFact = showFact[faq.id];

            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-sm"
              >
                <div 
                  className="p-6 md:p-8 cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => setActiveFAQ(activeFAQ === faq.id ? null : faq.id)}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-2xl bg-red-50 text-red-600 shrink-0 mt-1">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-bold uppercase tracking-wider text-red-600">The Rumor</span>
                      </div>
                      <h4 className="text-xl font-bold text-gray-900 leading-tight">"{faq.myth}"</h4>
                    </div>
                  </div>
                </div>

                <AnimatePresence>
                  {activeFAQ === faq.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden border-t border-gray-100 bg-green-50/30"
                    >
                      <div className="p-6 md:p-8 md:pl-24">
                        {!isShowingFact ? (
                          <div className="text-center py-4">
                            <button 
                              onClick={(e) => toggleFact(faq.id, e)}
                              className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-xl transition-colors shadow-sm"
                            >
                              Reveal the Fact
                            </button>
                          </div>
                        ) : (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-white p-6 rounded-2xl border border-green-200 shadow-sm relative"
                          >
                            <div className="absolute -top-3 -left-3 bg-green-500 text-white p-2 rounded-xl shadow-sm">
                              <ShieldCheck className="w-5 h-5" />
                            </div>
                            <span className="text-sm font-bold uppercase tracking-wider text-green-600 block mb-2">The Verified Procedure</span>
                            <p className="text-gray-800 leading-relaxed text-lg">
                              {faq.fact}
                            </p>
                          </motion.div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
