import React, { useState } from 'react';
import { Download, Share2, ClipboardList, Target, Accessibility, Save } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { PendulumSimulator } from './PendulumSimulator';

interface SimulationDetailPageProps {
  simulation: any;
  onBack: () => void;
}

export function SimulationDetailPage({ simulation, onBack }: SimulationDetailPageProps) {
  const [activeTab, setActiveTab] = useState<'about' | 'simulation' | 'saved'>('about');
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [experimentName, setExperimentName] = useState('');
  const [experimentNotes, setExperimentNotes] = useState('');

  // Mock saved experiments data
  const savedExperiments = [
    { id: 1, name: 'Experiment 1', timestamp: 'Oct 24, 10:00 AM' },
    { id: 2, name: 'Quantum Test Alpha', timestamp: 'Oct 25, 2:30 PM' },
    { id: 3, name: 'Trial Run 003', timestamp: 'Oct 26, 9:15 AM' },
    { id: 4, name: 'Advanced Setup', timestamp: 'Oct 27, 4:45 PM' },
  ];

  const handleSaveExperiment = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Saving experiment:', { experimentName, experimentNotes });
    setShowSaveModal(false);
    setExperimentName('');
    setExperimentNotes('');
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Page Title */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-6 sm:py-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl text-gray-900 mb-4">
            {simulation.title}
          </h1>

          {/* Action Bar */}
          <div className="flex flex-wrap items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors">
              <Download className="w-4 h-4" />
              <span className="text-sm">Download</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors">
              <Share2 className="w-4 h-4" />
              <span className="text-sm">Embed</span>
            </button>
            <button className="flex items-center gap-2 px-6 py-2 bg-teal-600 text-white rounded hover:bg-teal-700 transition-colors">
              <span className="text-sm">Customize</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
          <div className="flex gap-6 sm:gap-8">
            {[
              { id: 'about', label: 'About' },
              { id: 'simulation', label: 'Simulation' },
              { id: 'saved', label: 'Saved Experiments' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-4 px-2 relative text-sm sm:text-base ${
                  activeTab === tab.id ? 'text-teal-600' : 'text-gray-600'
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-teal-600" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-8">
        <div className="grid lg:grid-cols-[1fr_280px] gap-8">
          {/* Left Content Area */}
          <div className="bg-white rounded-lg shadow-sm p-6 sm:p-8">
            {/* About Tab */}
            {activeTab === 'about' && (
              <div className="space-y-8">
                {/* Topics Section */}
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <ClipboardList className="w-6 h-6 text-teal-600" />
                    <h2 className="text-xl text-gray-900">Topics</h2>
                  </div>
                  <ul className="list-disc list-inside space-y-2 text-gray-700 ml-9">
                    {simulation.topics?.map((topic: string, index: number) => (
                      <li key={index}>{topic}</li>
                    ))}
                  </ul>
                </div>

                {/* Learning Goals Section */}
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Target className="w-6 h-6 text-teal-600" />
                    <h2 className="text-xl text-gray-900">Learning Goals</h2>
                  </div>
                  <ul className="list-disc list-inside space-y-2 text-gray-700 ml-9">
                    {simulation.learningGoals?.map((goal: string, index: number) => (
                      <li key={index}>{goal}</li>
                    ))}
                  </ul>
                </div>

                {/* Inclusive Features Section */}
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Accessibility className="w-6 h-6 text-teal-600" />
                    <h2 className="text-xl text-gray-900">Inclusive Features</h2>
                  </div>
                  <ul className="list-disc list-inside space-y-2 text-gray-700 ml-9">
                    <li>Alternative Input</li>
                    <li>Sound and Sonification</li>
                    <li>Pan and Zoom</li>
                    <li>Interactive Description</li>
                  </ul>
                </div>

                {/* Description */}
                <div>
                  <h2 className="text-xl text-gray-900 mb-4">Description</h2>
                  <p className="text-gray-700 leading-relaxed">
                    This interactive simulation explores the fascinating world of quantum mechanics through an accessible, 
                    hands-on approach. Students can experiment with quantum states, observe probabilistic outcomes, and 
                    develop an intuitive understanding of quantum phenomena. The simulation includes multiple controls 
                    and real-time visualizations to enhance learning.
                  </p>
                </div>
              </div>
            )}

            {/* Simulation Tab */}
            {activeTab === 'simulation' && (
              <div className="space-y-6 relative">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl text-gray-900">Interactive Simulation</h2>
                  <button
                    onClick={() => setShowSaveModal(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-teal-600 text-white rounded hover:bg-teal-700 transition-colors"
                  >
                    <Save className="w-4 h-4" />
                    <span className="text-sm">Save Current State</span>
                  </button>
                </div>
                
                {/* Pendulum Simulator for Pendulum Experiment, placeholder for others */}
                {simulation.id === 1 ? (
                  <PendulumSimulator />
                ) : (
                  <div className="aspect-video bg-gradient-to-br from-teal-50 to-blue-50 rounded-lg border-2 border-teal-200 flex items-center justify-center">
                    <div className="text-center space-y-4">
                      <div className="w-16 h-16 mx-auto bg-teal-100 rounded-full flex items-center justify-center">
                        <svg className="w-8 h-8 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <p className="text-gray-600">Interactive simulation would load here</p>
                      <p className="text-sm text-gray-500">This simulation is under development</p>
                    </div>
                  </div>
                )}
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 rounded border border-gray-200">
                    <h3 className="text-sm text-gray-600 mb-1">Platform</h3>
                    <p className="text-gray-900">HTML5</p>
                  </div>
                  <div className="p-4 bg-gray-50 rounded border border-gray-200">
                    <h3 className="text-sm text-gray-600 mb-1">Last Updated</h3>
                    <p className="text-gray-900">December 2024</p>
                  </div>
                </div>

                {/* Save Modal */}
                {showSaveModal && (
                  <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
                      <div className="p-6">
                        <h3 className="text-2xl text-gray-900 mb-4">Save Progress</h3>
                        <form onSubmit={handleSaveExperiment} className="space-y-4">
                          <div>
                            <label htmlFor="name" className="block text-sm text-gray-700 mb-2">
                              Name
                            </label>
                            <input
                              type="text"
                              id="name"
                              value={experimentName}
                              onChange={(e) => setExperimentName(e.target.value)}
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                              placeholder="Enter experiment name"
                              required
                            />
                          </div>
                          <div>
                            <label htmlFor="notes" className="block text-sm text-gray-700 mb-2">
                              Notes
                            </label>
                            <textarea
                              id="notes"
                              value={experimentNotes}
                              onChange={(e) => setExperimentNotes(e.target.value)}
                              rows={4}
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                              placeholder="Add notes about your experiment..."
                            />
                          </div>
                          <div className="flex gap-3 pt-2">
                            <button
                              type="submit"
                              className="flex-1 px-6 py-3 bg-teal-600 text-white rounded-lg hover:bg-teal-700 transition-colors"
                            >
                              Save
                            </button>
                            <button
                              type="button"
                              onClick={() => setShowSaveModal(false)}
                              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                              Cancel
                            </button>
                          </div>
                        </form>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Saved Experiments Tab */}
            {activeTab === 'saved' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl text-gray-900">Saved Experiments</h2>
                  <span className="text-sm text-gray-600">{savedExperiments.length} saved</span>
                </div>
                <p className="text-gray-600">
                  Load your previously saved experiment states to continue your work.
                </p>

                {/* Saved Experiments List */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {savedExperiments.map((experiment) => (
                    <div
                      key={experiment.id}
                      className="bg-gray-50 border border-gray-200 rounded-lg p-4 hover:border-teal-300 hover:shadow-md transition-all"
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h3 className="text-lg text-gray-900 mb-1">
                            {experiment.name}
                          </h3>
                          <p className="text-sm text-gray-500">
                            Saved on {experiment.timestamp}
                          </p>
                        </div>
                      </div>
                      <button className="w-full px-4 py-2 bg-teal-600 text-white rounded hover:bg-teal-700 transition-colors">
                        Load
                      </button>
                    </div>
                  ))}
                </div>

                {savedExperiments.length === 0 && (
                  <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                    <div className="w-16 h-16 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center">
                      <Save className="w-8 h-8 text-gray-400" />
                    </div>
                    <p className="text-gray-600 mb-2">No saved experiments yet</p>
                    <p className="text-sm text-gray-500">
                      Go to the Simulation tab and click "Save Current State" to save your work
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right Sidebar - Topics Reference */}
          <div className="hidden lg:block">
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-8">
              <h3 className="text-lg text-gray-900 mb-4">Quick Reference</h3>
              
              <div className="space-y-4">
                <div>
                  <h4 className="text-sm text-gray-600 mb-2">Topics</h4>
                  <div className="flex flex-wrap gap-2">
                    {simulation.topics?.map((topic: string, index: number) => (
                      <span 
                        key={index}
                        className="px-2 py-1 bg-teal-50 text-teal-700 rounded text-xs"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <h4 className="text-sm text-gray-600 mb-2">Resources</h4>
                  <div className="space-y-2">
                    <a href="#" className="block text-teal-600 hover:text-teal-700 text-sm">
                      Teacher Tips (PDF)
                    </a>
                    <a href="#" className="block text-teal-600 hover:text-teal-700 text-sm">
                      Student Activities
                    </a>
                    <a href="#" className="block text-teal-600 hover:text-teal-700 text-sm">
                      Research Papers
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}