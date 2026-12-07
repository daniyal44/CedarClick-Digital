import React from 'react';
import { Link } from 'react-router-dom';

function RapidPrototypingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#06090f] via-[#0a0f1a] to-[#0f1523] text-slate-900 overflow-x-hidden py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <Link to="/" className="text-amber-400 hover:text-amber-300 transition-colors text-sm font-medium">← Back to Home</Link>
        </div>
        
        <div className="bg-white text-slate-900 p-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">Rapid Prototyping</h1>
          
          <p className="text-slate-300 mb-6 leading-relaxed">
            From concept to MVP in weeks, not months.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <h3 className="text-xl font-bold text-amber-400 mb-3">Key Features</h3>
              <ul className="text-slate-300 space-y-2">
                <li>Quick Delivery: MVP delivery in 2-4 weeks</li>
                <li>Minimum Viable Product: Core features focused on primary problem</li>
                <li>Feedback Loops: Regular sprint reviews and feedback incorporation</li>
                <li>Scalable Base: Architecture designed to grow with user base</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold text-amber-400 mb-3">Benefits</h3>
              <ul className="text-slate-300 space-y-2">
                <li>Get to market 60-70% faster</li>
                <li>Validate idea with real users</li>
                <li>Reduce development risk</li>
                <li>Collect early user feedback</li>
              </ul>
            </div>
          </div>
          
          <div className="bg-slate-100/50 rounded-xl p-6 mb-8">
            <h3 className="text-xl font-bold text-slate-900 mb-3">Ideal For</h3>
            <p className="text-slate-300">
              Startups needing investor-ready MVPs, enterprises testing concepts, innovators iterating based on feedback, businesses with tight deadlines and budgets.
            </p>
          </div>
          
          <div>
            <h3 className="text-xl font-bold text-amber-400 mb-3">Pricing</h3>
            <p className="text-2xl font-bold text-amber-400">Fixed price of $399 for MVP delivery</p>
            <Link to="/contact" className="text-amber-400 hover:text-amber-300 transition-colors underline">
              Start your prototype →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default RapidPrototypingPage;