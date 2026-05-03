import React, { useState } from 'react';
import { motion } from 'motion/react';
import { BALLOT_MOCK_DATA } from '../../constants';
import { Search, MapPin, User, Landmark, BookOpen } from 'lucide-react';

export default function BallotExplorer() {
  const [zipCode, setZipCode] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (zipCode.length >= 5) {
      setIsSearching(true);
      // Simulate API call
      setTimeout(() => {
        setIsSearching(false);
        setShowResults(true);
      }, 1000);
    }
  };

  const CandidateCard = ({ office, candidate1, candidate2, description }: any) => (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mb-4">
      <h4 className="text-lg font-bold text-gray-900 mb-1">{office}</h4>
      <p className="text-sm text-gray-500 mb-4">{description}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
            <User className="w-5 h-5" />
          </div>
          <span className="font-medium text-gray-900">{candidate1}</span>
        </div>
        <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
          <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-600">
            <User className="w-5 h-5" />
          </div>
          <span className="font-medium text-gray-900">{candidate2}</span>
        </div>
      </div>
    </div>
  );

  const MeasureCard = ({ prop, title, summary }: any) => (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mb-4">
      <div className="flex items-start gap-4">
        <div className="p-3 rounded-xl bg-purple-50 text-purple-600 shrink-0">
          <BookOpen className="w-6 h-6" />
        </div>
        <div>
          <span className="text-sm font-bold text-purple-600 uppercase tracking-wider">{prop}</span>
          <h4 className="text-lg font-bold text-gray-900 mt-1 mb-2">{title}</h4>
          <p className="text-gray-600 text-sm leading-relaxed">{summary}</p>
        </div>
      </div>
    </div>
  );

  return (
    <section id="ballot-explorer" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-blue-600 uppercase tracking-widest mb-3">The Explorer</h2>
          <h3 className="text-4xl font-bold text-gray-900 tracking-tight">Who's on My Ballot?</h3>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Enter your zip code to see exactly what you are voting for. Explore local, state, and federal candidates alongside non-partisan summaries of ballot measures.
          </p>
        </div>

        <div className="max-w-2xl mx-auto mb-16">
          <form onSubmit={handleSearch} className="relative flex items-center">
            <div className="absolute left-4 text-gray-400">
              <MapPin className="w-6 h-6" />
            </div>
            <input
              type="text"
              placeholder="Enter your Zip Code (e.g., 90210)"
              value={zipCode}
              onChange={(e) => setZipCode(e.target.value)}
              className="w-full pl-12 pr-32 py-4 rounded-2xl border-2 border-gray-200 focus:border-blue-500 focus:ring-0 text-lg transition-colors"
              required
            />
            <button
              type="submit"
              disabled={isSearching || zipCode.length < 5}
              className="absolute right-2 top-2 bottom-2 bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-xl font-medium transition-colors disabled:opacity-50 flex items-center gap-2"
            >
              {isSearching ? 'Searching...' : 'Explore'}
              {!isSearching && <Search className="w-4 h-4" />}
            </button>
          </form>
        </div>

        {showResults && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
            {/* Candidates Column */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <Landmark className="w-6 h-6 text-gray-400" /> Federal Candidates
                </h3>
                {BALLOT_MOCK_DATA.federal.map((data, idx) => (
                  <CandidateCard key={idx} {...data} />
                ))}
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <Landmark className="w-6 h-6 text-gray-400" /> State Candidates
                </h3>
                {BALLOT_MOCK_DATA.state.map((data, idx) => (
                  <CandidateCard key={idx} {...data} />
                ))}
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <Landmark className="w-6 h-6 text-gray-400" /> Local Candidates
                </h3>
                {BALLOT_MOCK_DATA.local.map((data, idx) => (
                  <CandidateCard key={idx} {...data} />
                ))}
              </div>
            </div>

            {/* Measures Column */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Ballot Measures</h3>
                {BALLOT_MOCK_DATA.measures.map((data, idx) => (
                  <MeasureCard key={idx} {...data} />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
