'use client';

import { useState } from 'react';

const ACCENT = 'from-blue-500 to-blue-700';
const BG = 'bg-gradient-to-br from-gray-900 via-gray-950 to-gray-900';
const ACCENT_TEXT = 'text-blue-400';
const ACCENT_BORDER = 'border-blue-500/30';
const ACCENT_BG = 'bg-blue-500/10';

interface FormState {
  projectType: string;
  projectGoals: string;
  site: string;
  budget: string;
  style: string;
  timeline: string;
}

export default function ArchitectBriefPage() {
  const [form, setForm] = useState<FormState>({ projectType: '', projectGoals: '', site: '', budget: '', style: '', timeline: '' });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    setError('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `You are a professional architect with expertise in residential and commercial design. Generate a comprehensive architect's brief based on:

**Project Type:** ${form.projectType || 'Not specified'}
**Project Goals & Vision:** ${form.projectGoals || 'Not specified'}
**Site & Location Details:** ${form.site || 'Not specified'}
**Budget Range:** ${form.budget || 'Not specified'}
**Aesthetic/Style Direction:** ${form.style || 'Not specified'}
**Timeline:** ${form.timeline || 'Not specified'}

Please provide:
1. Project overview and vision statement
2. Spatial requirements broken down by area/room
3. Functional priorities (what matters most)
4. Aesthetic direction with reference styles
5. Site constraints and opportunities
6. Regulatory/zoning considerations (general guidance)
7. Sustainability and energy efficiency requirements
8. Accessibility requirements
9. Technology and smart building considerations
10. Consultant team needed (structural, MEP, landscape, etc.)
11. Phasing possibilities
12. Questions to clarify with the architect before design begins

Format with clear markdown sections. This document should be detailed enough to hand to an architect as a starting point.`,
        }),
      });
      const data = await res.json();
      if (data.error) { setError(data.error); return; }
      setOutput(data.result || 'No output generated.');
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const update = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(prev => ({ ...prev, [k]: e.target.value }));

  return (
    <div className={`min-h-screen ${BG} text-gray-100`}>
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className={`inline-block p-3 rounded-2xl ${ACCENT_BG} border ${ACCENT_BORDER} mb-4`}>
            <svg className={`w-10 h-10 ${ACCENT_TEXT}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Architect Brief Generator</h1>
          <p className="text-gray-400 text-sm">Comprehensive project briefs ready to hand to your architect</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className={`rounded-xl p-6 ${ACCENT_BG} border ${ACCENT_BORDER} space-y-4`}>
            <h2 className={`font-semibold ${ACCENT_TEXT} text-sm uppercase tracking-wider`}>Project Information</h2>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Project Type</label>
              <select value={form.projectType} onChange={update('projectType')} className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-blue-500/60">
                <option value="">Select type...</option>
                {['New Single Family Home', 'New Multi-Family', 'Home Addition', 'Commercial Building', 'Renovation/Restoration', 'Interior Remodel', 'Landscape/Hardscape', 'Mixed Use'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Project Goals &amp; Vision</label>
              <textarea value={form.projectGoals} onChange={update('projectGoals')} rows={4} placeholder="e.g., Design a net-zero home office that blends with the existing farmhouse, space for extended family visits, capture valley views, age-in-place design..." className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-blue-500/60 placeholder-gray-600 resize-none" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Site &amp; Location Details</label>
              <textarea value={form.site} onChange={update('site')} rows={3} placeholder="e.g., 2-acre lot in hillside area, zoning R1, 45-degree slope, south-facing, near wetlands, mature trees to preserve..." className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-blue-500/60 placeholder-gray-600 resize-none" />
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Budget Range</label>
              <select value={form.budget} onChange={update('budget')} className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-blue-500/60">
                <option value="">Select budget...</option>
                {['Under $100,000', '$100,000 - $300,000', '$300,000 - $750,000', '$750,000 - $2M', '$2M - $5M', '$5M+'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Aesthetic Direction</label>
              <select value={form.style} onChange={update('style')} className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-blue-500/60">
                <option value="">Select style...</option>
                {['Modern/Minimalist', 'Contemporary', 'Traditional', 'Craftsman', 'Industrial', 'Mid-Century Modern', 'Organic/Expressive', 'Brutalist', 'Passive House', 'Mixed/Adaptive'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-gray-300 mb-1.5">Desired Timeline</label>
              <select value={form.timeline} onChange={update('timeline')} className="w-full bg-gray-800/60 border border-gray-700 rounded-lg px-4 py-2.5 text-gray-200 text-sm focus:outline-none focus:border-blue-500/60">
                <option value="">Select timeline...</option>
                {['Under 6 Months', '6-12 Months', '1-2 Years', '2-3 Years', '3-5 Years', 'Flexible'].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <button type="submit" disabled={loading} className={`w-full py-3 rounded-xl font-semibold text-sm transition-all ${loading ? 'bg-gray-700 text-gray-400 cursor-not-allowed' : `bg-gradient-to-r ${ACCENT} text-white hover:opacity-90 shadow-lg`}`}>
            {loading ? 'Writing Brief...' : 'Generate Architect Brief'}
          </button>

          {error && <div className="rounded-lg p-4 bg-red-900/20 border border-red-500/30 text-red-400 text-sm">{error}</div>}

          {output && (
            <div className="rounded-xl border border-gray-700 bg-gray-900/80 p-6">
              <div className="text-gray-300 whitespace-pre-wrap text-sm leading-relaxed">{output}</div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
