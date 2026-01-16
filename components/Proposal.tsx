'use client'

import React, { useState } from 'react';
import { Check, ChevronDown, ChevronUp, DollarSign, Calendar, Shield, Zap } from 'lucide-react';
import Link from 'next/link';

const ProjectProposal = () => {
  const [expandedPhase, setExpandedPhase] = useState('phase1');
  const [activeTab, setActiveTab] = useState('overview');

  const phases = {
    phase1: {
      title: 'Phase 1: Academy Launch',
      duration: '8-10 weeks',
      features: [
        'Language Academy section (TCF, TEF, DELF, DALF)',
        'Science Academy section (Maths, English, Physics, Chemistry)',
        'Exam Preparation modules (WAEC, JAMB, NECO)',
        'Pre-recorded video course display',
        'Downloadable lesson materials (PDF)',
        'Pricing tier cards with selection',
        'Knowledge assessment before purchase',
        'Secure payment integration (Flutterwave/Paystack)',
        'User account creation & management',
        'Responsive design (mobile, tablet, desktop)'
      ]
    },
    phase2: {
      title: 'Phase 2: Content Management',
      duration: '2-3 weeks',
      features: [
        'Admin dashboard for content management',
        'Upload/manage video courses',
        'Upload/manage PDF materials',
        'Manage pricing tiers',
        'Assessment question management'
      ]
    },
    future: {
      title: 'Future Phases (TBD)',
      duration: 'As needed',
      features: [
        'Art Academy section',
        'Skill Acquisition Academy',
        'Confectionary services',
        'Transport services',
        'Cleaning services'
      ]
    }
  };

  const services = [
    {
      category: 'Discovery & Planning',
      description: 'Project scope, requirements gathering, timeline planning',
      icon: Calendar
    },
    {
      category: 'UI/UX Design',
      description: 'Modern, user-friendly interface design for all pages',
      icon: Zap
    },
    {
      category: 'Next.js Development',
      description: 'Frontend & backend API routes development',
      icon: Shield
    },
    {
      category: 'Key Features',
      description: 'Payment integration, user accounts, assessments, video/PDF display',
      icon: Check
    },
    {
      category: 'Database & Storage',
      description: 'Cloud database setup, video/file storage configuration',
      icon: Check
    },
    {
      category: 'SEO & Performance',
      description: 'Search engine optimization, fast loading times',
      icon: Zap
    },
    {
      category: 'Testing & Launch',
      description: 'Quality assurance, bug fixes, deployment',
      icon: Check
    }
  ];

  const ongoingCosts = [
    { item: 'Hosting (Vercel/AWS)', cost: '$20-50/month', note: 'Scales with traffic' },
    { item: 'Domain Renewal', cost: '$15-20/year', note: 'Annual fee' },
    { item: 'Payment Gateway Fees', cost: '1.5-3% per transaction', note: 'Standard industry rate' },
    { item: 'Video Storage (optional)', cost: '-', note: 'If using cloud storage' },
    { item: 'Maintenance & Updates', cost: '-', note: 'After 30-day free period' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">La Globalis Lumiere</h1>
          <p className="text-xl text-gray-600">Web Platform Development Proposal</p>
          <div className="mt-4 flex gap-4 text-sm text-gray-500">
            <span>📅 Estimated Timeline: 8-10 weeks (Phase 1)</span>
            <span>🚀 Platform: Next.js Web Application</span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {['overview', 'features', 'services', 'costs'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                activeTab === tab
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Project Overview</h2>
              <p className="text-gray-700 mb-6">
                A comprehensive educational platform starting with the Academy section, featuring multiple learning tracks, 
                payment integration, and user management. Built for scalability to accommodate future business sections.
              </p>
              
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-blue-50 p-6 rounded-lg">
                  <h3 className="font-bold text-lg mb-2 text-black">Phase 1 Focus</h3>
                  <p className="text-sm text-gray-700">Academy section with 5 learning tracks and full payment system</p>
                </div>
                <div className="bg-green-50 p-6 rounded-lg">
                  <h3 className="font-bold text-lg mb-2 text-black">Technology Stack</h3>
                  <p className="text-sm text-gray-700">Next.js 15+, React, Tailwind CSS, PostgreSQL/MongoDB</p>
                </div>
                <div className="bg-purple-50 p-6 rounded-lg">
                  <h3 className="font-bold text-lg mb-2 text-black">Payment Integration</h3>
                  <p className="text-sm text-gray-700">Flutterwave & Paystack for Nigerian market</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Features Tab */}
        {activeTab === 'features' && (
          <div className="space-y-6">
            {Object.entries(phases).map(([key, phase]) => (
              <div key={key} className="bg-white rounded-xl shadow-lg overflow-hidden">
                <button
                  onClick={() => setExpandedPhase(expandedPhase === key ? '' : key)}
                  className="w-full p-6 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <div className="text-left">
                    <h3 className="text-xl font-bold text-gray-900">{phase.title}</h3>
                    <p className="text-sm text-gray-600 mt-1">Timeline: {phase.duration}</p>
                  </div>
                  {expandedPhase === key ? <ChevronUp /> : <ChevronDown className='text-black'/>}
                </button>
                
                {expandedPhase === key && (
                  <div className="px-6 pb-6">
                    <ul className="space-y-3">
                      {phase.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <Check className="text-green-600 mt-1 flex-shrink-0" size={20} />
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Services Tab */}
        {activeTab === 'services' && (
          <div className="bg-white rounded-xl shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">What's Included in Your Investment</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {services.map((service, idx) => {
                const Icon = service.icon;
                return (
                  <div key={idx} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-start gap-4">
                      <div className="bg-indigo-100 p-3 rounded-lg">
                        <Icon className="text-indigo-600" size={24} />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg mb-2 text-black">{service.category}</h3>
                        <p className="text-gray-600 text-sm">{service.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            {/* <div className="mt-8 bg-indigo-50 rounded-lg p-6">
              <h3 className="font-bold text-lg mb-3">Bonus: Post-Launch Support</h3>
              <p className="text-gray-700">
                30 days of free support after launch including bug fixes, minor content updates, 
                and technical assistance to ensure smooth operation.
              </p>
            </div> */}
          </div>
        )}

        {/* Costs Tab */}
        {activeTab === 'costs' && (
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Investment Breakdown</h2>
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg p-8 mb-6">
                <p className="text-sm uppercase tracking-wide mb-2">Development Cost (Phase 1)</p>
                <p className="text-5xl font-bold mb-2">₦150,000.00</p>
                
                <p className="text-sm mt-4 opacity-90">Payment plan available: 50% upfront, 25% before launch, 25% after launch. (Negotiable)</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="border-2 border-green-200 bg-green-50 rounded-lg p-4">
                  <p className="font-bold text-green-900 mb-2">✅ What's Included</p>
                  <ul className="text-sm space-y-1 text-green-800">
                    <li>• Complete Phase 1 development</li>
                    <li>• All features listed above</li>
                    <li>• 30 days post-launch support</li>
                    <li>• Training on platform usage</li>
                    <li>• Source code ownership</li>
                  </ul>
                </div>
                <div className="border-2 border-blue-200 bg-blue-50 rounded-lg p-4">
                  <p className="font-bold text-blue-900 mb-2">💰 Optional Add-ons</p>
                  <ul className="text-sm space-y-1 text-blue-800">
                    <li>• Phase 2 (Admin CMS): ₦50,000.00</li>
                    {/* <li>• Extended support</li> */}
                    <li>• Additional features: Extended support</li>
                    <li>• Content creation assistance</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Ongoing Operational Costs</h2>
              <p className="text-gray-600 mb-6">These are separate costs paid directly to service providers (not included in development fee):</p>
              
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr className='text-black'>
                      <th className="text-left p-4 font-semibold">Service</th>
                      <th className="text-left p-4 font-semibold">Estimated Cost</th>
                      <th className="text-left p-4 font-semibold">Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ongoingCosts.map((cost, idx) => (
                      <tr key={idx} className="border-t border-gray-200">
                        <td className="p-4 text-black font-medium">{cost.item}</td>
                        <td className="p-4 text-gray-700">{cost.cost}</td>
                        <td className="p-4 text-sm text-gray-600">{cost.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {/* <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <p className="text-sm text-yellow-900">
                  <strong>💡 </strong> Total monthly operational costs typically range from ₦15,000-30,000 
                  ($20-40) depending on traffic and features used. These costs scale with your business growth.
                </p>
              </div> */}
            </div>
          </div>
        )}

        {/* CTA */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl shadow-xl p-8 text-white text-center mt-8">
          <h2 className="text-3xl font-bold mb-4">Ready to Launch Your Educational Platform?</h2>
          <p className="text-lg mb-6 opacity-90">Let's schedule a call to discuss your vision and answer any questions</p>
          <div className="flex gap-4 justify-center">
            <Link href="https://harunadev.netlify.app" className="bg-white text-indigo-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition-colors">
              Schedule Meeting
            </Link>
            {/* <button className="border-2 border-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-indigo-600 transition-colors">
              Ask Questions
            </button> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectProposal;