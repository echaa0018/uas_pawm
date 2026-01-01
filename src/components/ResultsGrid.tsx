import React, { useState } from 'react';
import { X, Grid3x3, List, Filter } from 'lucide-react';
import { SimulationCard } from './SimulationCard';

interface Simulation {
  id: number;
  title: string;
  category: string;
  subcategory: string;
  image: string;
  isNew: boolean;
  createdAt: string;
  topics: string[];
  learningGoals: string[];
}

const simulations: Simulation[] = [
  {
    id: 1,
    title: 'Pendulum Experiment',
    category: 'Physics',
    subcategory: 'Motion & Mechanics',
    image: 'https://images.unsplash.com/photo-1644075364816-35befed6ff35?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZW5kdWx1bSUyMG1vdGlvbnxlbnwxfHx8fDE3NjY0Nzk0Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    isNew: true,
    createdAt: '2024-12-15',
    topics: ['Motion', 'Oscillation', 'Gravity', 'Energy'],
    learningGoals: [
      'Study periodic motion and oscillation',
      'Understand gravitational effects on pendulum',
      'Analyze how string length affects period',
      'Explore relationship between mass and motion'
    ],
  },
  {
    id: 2,
    title: 'Projectile Motion Lab',
    category: 'Physics',
    subcategory: 'Motion & Mechanics',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9qZWN0aWxlfGVufDF8fHx8MTc2NjQ3OTQyOHww&ixlib=rb-4.1.0&q=80&w=1080',
    isNew: false,
    createdAt: '2024-10-05',
    topics: ['Kinematics', 'Projectile Motion', 'Vectors'],
    learningGoals: [
      'Understand trajectory of projectiles',
      'Calculate range and maximum height',
      'Explore effect of launch angle'
    ],
  },
  {
    id: 3,
    title: 'Wave Interference',
    category: 'Physics',
    subcategory: 'Waves & Sound',
    image: 'https://images.unsplash.com/photo-1657120925631-5baa212ee290?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXZlJTIwcGh5c2ljc3xlbnwxfHx8fDE3NjY0Nzk0Mjh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    isNew: true,
    createdAt: '2024-11-20',
    topics: ['Waves', 'Interference', 'Sound'],
    learningGoals: [
      'Visualize wave propagation',
      'Understand constructive and destructive interference',
      'Explore frequency and amplitude effects'
    ],
  },
  {
    id: 4,
    title: 'Quadratic Function Grapher',
    category: 'Mathematics',
    subcategory: 'Algebra',
    image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXRoJTIwZ3JhcGh8ZW58MXx8fHwxNzY2NDc5NDI4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    isNew: false,
    createdAt: '2024-09-12',
    topics: ['Algebra', 'Functions', 'Parabolas'],
    learningGoals: [
      'Explore quadratic function properties',
      'Understand vertex and axis of symmetry',
      'Visualize effect of coefficients'
    ],
  },
  {
    id: 5,
    title: 'Trigonometric Functions',
    category: 'Mathematics',
    subcategory: 'Trigonometry',
    image: 'https://images.unsplash.com/photo-1509228627152-72ae9ae6848d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmlnb25vbWV0cnl8ZW58MXx8fHwxNzY2NDc5NDI5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    isNew: false,
    createdAt: '2024-08-25',
    topics: ['Trigonometry', 'Sine', 'Cosine', 'Tangent'],
    learningGoals: [
      'Understand sine and cosine waves',
      'Explore amplitude and period',
      'Study phase shift effects'
    ],
  },
  {
    id: 6,
    title: 'Acid-Base pH Simulator',
    category: 'Chemistry',
    subcategory: 'Acid-Base',
    image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVtaXN0cnl8ZW58MXx8fHwxNzY2NDc5NDI5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    isNew: true,
    createdAt: '2024-12-01',
    topics: ['Acids', 'Bases', 'pH Scale', 'Solutions'],
    learningGoals: [
      'Understand pH scale and indicators',
      'Explore acid-base reactions',
      'Calculate pH values'
    ],
  },
  {
    id: 7,
    title: 'Molecular Structure 3D',
    category: 'Chemistry',
    subcategory: 'Molecular Structure',
    image: 'https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2xlY3VsZXxlbnwxfHx8fDE3NjY0Nzk0Mjl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    isNew: false,
    createdAt: '2024-07-18',
    topics: ['Molecular Geometry', 'Chemical Bonds', 'VSEPR'],
    learningGoals: [
      'Visualize 3D molecular structures',
      'Understand VSEPR theory',
      'Explore bond angles and shapes'
    ],
  },
  {
    id: 8,
    title: 'Chemical Reactions Balance',
    category: 'Chemistry',
    subcategory: 'Chemical Reactions',
    image: 'https://images.unsplash.com/photo-1628595351029-c2bf17511435?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVtaWNhbCUyMHJlYWN0aW9ufGVufDF8fHx8MTc2NjQ3OTQyOXww&ixlib=rb-4.1.0&q=80&w=1080',
    isNew: true,
    createdAt: '2024-11-10',
    topics: ['Chemical Equations', 'Stoichiometry', 'Conservation'],
    learningGoals: [
      'Balance chemical equations',
      'Understand conservation of mass',
      'Practice stoichiometric calculations'
    ],
  },
  {
    id: 9,
    title: 'Electric Field Visualizer',
    category: 'Physics',
    subcategory: 'Electricity & Magnetism',
    image: 'https://images.unsplash.com/photo-1530981279185-9f5b2c465338?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVjdHJpYyUyMGZpZWxkfGVufDF8fHx8MTc2NjQ3OTQyOXww&ixlib=rb-4.1.0&q=80&w=1080',
    isNew: false,
    createdAt: '2024-06-30',
    topics: ['Electricity', 'Electric Fields', 'Charges'],
    learningGoals: [
      'Visualize electric field lines',
      'Understand charge interactions',
      'Calculate electric field strength'
    ],
  },
];

interface ResultsGridProps {
  filterOpen: boolean;
  setFilterOpen: (open: boolean) => void;
  onSimulationClick: (simulation: any) => void;
  selectedCategories?: string[];
  selectedSubcategories?: string[];
}

export function ResultsGrid({ filterOpen, setFilterOpen, onSimulationClick, selectedCategories = [], selectedSubcategories = [] }: ResultsGridProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'alphabetical'>('newest');

  // Filter simulations based on selected categories and subcategories
  const filteredSimulations = simulations.filter(sim => {
    // If no filters selected, show all
    if (selectedCategories.length === 0 && selectedSubcategories.length === 0) {
      return true;
    }

    // Check if simulation category matches selected categories
    const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(sim.category);
    
    // Check if simulation subcategory matches selected subcategories
    const subcategoryMatch = selectedSubcategories.length === 0 || selectedSubcategories.includes(sim.subcategory);
    
    // Both conditions must be true
    return categoryMatch && subcategoryMatch;
  });

  // Sort simulations based on selected sort option
  const sortedSimulations = [...filteredSimulations].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      case 'oldest':
        return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      case 'alphabetical':
        return a.title.localeCompare(b.title);
      default:
        return 0;
    }
  });

  return (
    <div>
      {/* Utility Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 sm:mb-6">
        {/* Left side - Results count and filter chips */}
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            {/* Mobile/Tablet Filter Button - Shows below lg breakpoint */}
            <button 
              onClick={() => setFilterOpen(!filterOpen)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <Filter className="w-4 h-4" />
              <span className="text-sm">Filters</span>
            </button>
            
            <span className="text-gray-700 text-sm sm:text-base">{filteredSimulations.length} result{filteredSimulations.length !== 1 ? 's' : ''}</span>
          </div>
          
          {/* Filter Tags - Wrap on multiple lines */}
          <div className="flex gap-2 flex-wrap">
            {selectedCategories.map(category => (
              <div key={category} className="flex items-center gap-1 bg-teal-100 text-teal-800 px-3 py-1 rounded-full text-sm">
                {category}
                <button className="hover:bg-teal-200 rounded-full p-0.5 transition-colors">
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
            {selectedSubcategories.map(subcategory => (
              <div key={subcategory} className="flex items-center gap-1 bg-teal-100 text-teal-800 px-3 py-1 rounded-full text-sm">
                {subcategory}
                <button className="hover:bg-teal-200 rounded-full p-0.5 transition-colors">
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Right side - Sort and view toggles */}
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-2">
            <span className="text-gray-600 text-xs sm:text-sm">Sort by:</span>
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'newest' | 'oldest' | 'alphabetical')}
              className="flex items-center gap-1 px-2 sm:px-3 py-1.5 border border-gray-300 rounded hover:bg-gray-50 text-xs sm:text-sm bg-white cursor-pointer"
            >
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
              <option value="alphabetical">Alphabetical (A-Z)</option>
            </select>
          </div>

          <div className="hidden sm:flex items-center gap-1 border border-gray-300 rounded">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 ${viewMode === 'grid' ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
            >
              <Grid3x3 className="w-4 h-4 text-gray-700" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 ${viewMode === 'list' ? 'bg-gray-100' : 'hover:bg-gray-50'}`}
            >
              <List className="w-4 h-4 text-gray-700" />
            </button>
          </div>
        </div>
      </div>

      {/* Grid/List View */}
      <div className={viewMode === 'grid' 
        ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6' 
        : 'flex flex-col gap-4'
      }>
        {sortedSimulations.map((simulation) => (
          <SimulationCard 
            key={simulation.id} 
            {...simulation}
            viewMode={viewMode}
            onClick={() => onSimulationClick(simulation)}
          />
        ))}
      </div>

      {/* No results message */}
      {sortedSimulations.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No simulations match your selected filters.</p>
          <p className="text-gray-400 text-sm mt-2">Try adjusting your filter selections.</p>
        </div>
      )}
    </div>
  );
}