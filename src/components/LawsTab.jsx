import { useState, useMemo } from 'react';
import { Search, FileText, Landmark } from 'lucide-react';

const MOCK_LAWS = [
  {
    id: 1,
    title: "The Constitution of the United States",
    year: "1789",
    category: "Constitutional Law",
    description: "The supreme law of the United States of America. It superseded the Articles of Confederation, the nation's first constitution."
  },
  {
    id: 2,
    title: "Civil Rights Act",
    year: "1964",
    category: "Civil Rights",
    description: "A landmark civil rights and labor law in the US that outlaws discrimination based on race, color, religion, sex, and national origin."
  },
  {
    id: 3,
    title: "Freedom of Information Act (FOIA)",
    year: "1966",
    category: "Administrative Law",
    description: "A federal freedom of information law that requires the full or partial disclosure of previously unreleased information and documents controlled by the United States government upon request."
  },
  {
    id: 4,
    title: "Americans with Disabilities Act (ADA)",
    year: "1990",
    category: "Civil Rights",
    description: "A civil rights law that prohibits discrimination based on disability. It affords similar protections against discrimination to Americans with disabilities as the Civil Rights Act of 1964."
  },
  {
    id: 5,
    title: "Family and Medical Leave Act (FMLA)",
    year: "1993",
    category: "Labor Law",
    description: "A federal law requiring covered employers to provide employees with job-protected and unpaid leave for qualified medical and family reasons."
  },
  {
    id: 6,
    title: "Affordable Care Act (ACA)",
    year: "2010",
    category: "Health Law",
    description: "A comprehensive health care reform law enacted to make affordable health insurance available to more people, expand the Medicaid program, and support innovative medical care delivery methods."
  },
  {
    id: 7,
    title: "Voting Rights Act",
    year: "1965",
    category: "Civil Rights",
    description: "A landmark piece of federal legislation in the US that prohibits racial discrimination in voting."
  },
  {
    id: 8,
    title: "Occupational Safety and Health Act (OSHA)",
    year: "1970",
    category: "Labor Law",
    description: "A US labor law governing the federal law of occupational health and safety in the private sector and federal government."
  }
];

export default function LawsTab() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', ...new Set(MOCK_LAWS.map(law => law.category))];

  const filteredLaws = useMemo(() => {
    return MOCK_LAWS.filter(law => {
      const matchesSearch = law.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            law.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || law.category === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="flex flex-col h-full overflow-y-auto p-6 scroll-smooth">
      <div className="max-w-5xl mx-auto w-full space-y-8">
        
        {/* Header Area */}
        <div className="text-center space-y-3 mt-4">
          <div className="inline-flex p-3 bg-emerald-500/10 rounded-2xl text-emerald-400 mb-2">
            <Landmark size={32} />
          </div>
          <h2 className="text-3xl font-bold text-slate-100">Acts of Law</h2>
          <p className="text-slate-400">Search and explore important legal acts and statutes.</p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1 group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="text-slate-500 group-focus-within:text-emerald-400 transition-colors" size={20} />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search acts by name or description..."
              className="w-full bg-slate-800/50 border border-slate-700 text-slate-200 rounded-xl py-3 pl-12 pr-4 outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all placeholder:text-slate-500"
            />
          </div>
          
          <select 
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-slate-800/50 border border-slate-700 text-slate-200 rounded-xl py-3 px-4 outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all min-w-[200px]"
          >
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Results Grid */}
        {filteredLaws.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredLaws.map((law) => (
              <div key={law.id} className="bg-slate-800/30 border border-slate-700 rounded-2xl p-6 hover:bg-slate-800/50 hover:border-slate-600 transition-all group flex flex-col h-full">
                <div className="flex items-start justify-between mb-4">
                  <div className="p-2.5 bg-slate-700/50 rounded-lg text-emerald-400">
                    <FileText size={24} />
                  </div>
                  <span className="px-3 py-1 bg-slate-900 text-slate-300 text-xs font-medium rounded-full border border-slate-700">
                    {law.year}
                  </span>
                </div>
                
                <div className="mb-2">
                  <span className="text-xs font-semibold text-emerald-500 uppercase tracking-wider">{law.category}</span>
                </div>
                
                <h3 className="text-xl font-bold text-slate-100 mb-3 group-hover:text-emerald-400 transition-colors">
                  {law.title}
                </h3>
                
                <p className="text-slate-400 text-sm leading-relaxed flex-1">
                  {law.description}
                </p>
                
                <div className="mt-6 pt-4 border-t border-slate-700/50 flex justify-end">
                  <button 
                    onClick={() => window.open(`https://www.google.com/search?q=${encodeURIComponent(law.title + ' full text')}`, '_blank')}
                    className="text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-1"
                  >
                    Read Full Act &rarr;
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-slate-800/20 rounded-2xl border border-slate-800">
            <p className="text-slate-400 text-lg">No acts of law found matching your criteria.</p>
            <button 
              onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
              className="mt-4 text-emerald-400 hover:underline"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
