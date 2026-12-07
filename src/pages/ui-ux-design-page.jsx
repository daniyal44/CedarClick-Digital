import React from 'react';
import { Link } from 'react-router-dom';

function UIUXDesignPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#06090f] via-[#0a0f1a] to-[#0f1523] text-slate-900 overflow-x-hidden py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <Link to="/" className="text-pink-400 hover:text-pink-300 transition-colors text-sm font-medium">← Back to Home</Link>
        </div>
        
        <div className="bg-white text-slate-900 p-8">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">UI/UX Design</h1>
          
          <p className="text-slate-300 mb-6 leading-relaxed">
            Beautiful, intuitive interfaces that enhance user engagement.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <h3 className="text-xl font-bold text-pink-400 mb-3">Key Features</h3>
              <ul className="text-slate-300 space-y-2">
                <li>User Research: Interviews and audience analysis</li>
                <li>Wireframing: Low-fidelity sketches and prototypes</li>
                <li>Prototyping: High-fidelity interactive simulations</li>
                <li>Design Systems: Component libraries and style guides</li>
              </ul>
            </div>
            <div>
              <h3 className="text-xl font-bold text-pink-400 mb-3">Benefits</h3>
              <ul className="text-slate-300 space-y-2">
                <li>Improved user satisfaction and engagement</li>
                <li>Reduced development rework</li>
                <li>Higher conversion rates</li>
                <li>Consistent brand experience</li>
              </ul>
            </div>
          </div>
          
          <div className="bg-slate-100/50 rounded-xl p-6 mb-8">
            <h3 className="text-xl font-bold text-slate-900 mb-3">Ideal For</h3>
            <p className="text-slate-300">
              Mobile apps, websites with high bounce rates, SaaS platforms, enterprise software.
            </p>
          </div>
          
          <div>
            <h3 className="text-xl font-bold text-pink-400 mb-3">Pricing</h3>
            <p className="text-2xl font-bold text-pink-400">Fixed price of $1,299</p>
            <Link to="/contact" className="text-pink-400 hover:text-pink-300 transition-colors underline">
              Start your design project →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UIUXDesignPage;