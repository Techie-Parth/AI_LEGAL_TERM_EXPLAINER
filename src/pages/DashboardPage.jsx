import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Scale, Book, Landmark, Mail, LifeBuoy, LogOut, Menu, X } from 'lucide-react';
import ExplainerTab from '../components/ExplainerTab';
import DictionaryTab from '../components/DictionaryTab';
import LawsTab from '../components/LawsTab';
import ContactTab from '../components/ContactTab';
import SupportTab from '../components/SupportTab';

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState('explainer');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/login');
  };

  const tabs = [
    { id: 'explainer', label: 'LexAI Explainer', icon: Scale, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
    { id: 'dictionary', label: 'Dictionary', icon: Book, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
    { id: 'laws', label: 'Acts of Law', icon: Landmark, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    { id: 'support', label: 'Support', icon: LifeBuoy, color: 'text-cyan-400', bg: 'bg-cyan-500/10' },
    { id: 'contact', label: 'Contact', icon: Mail, color: 'text-pink-400', bg: 'bg-pink-500/10' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'explainer': return <ExplainerTab />;
      case 'dictionary': return <DictionaryTab />;
      case 'laws': return <LawsTab />;
      case 'support': return <SupportTab />;
      case 'contact': return <ContactTab />;
      default: return <ExplainerTab />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 font-sans text-slate-100 overflow-hidden selection:bg-indigo-500/30">
      
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-slate-900 border-r border-slate-800 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } flex flex-col`}
      >
        <div className="p-6 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-500/10 rounded-xl text-indigo-400">
              <Scale size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">LexAI</h1>
              <p className="text-xs text-slate-400">Legal Assistant</p>
            </div>
          </div>
          <button 
            className="lg:hidden p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg"
            onClick={() => setIsSidebarOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 group ${
                  isActive 
                    ? 'bg-slate-800 shadow-sm border border-slate-700/50' 
                    : 'hover:bg-slate-800/50 text-slate-400 hover:text-slate-200 border border-transparent'
                }`}
              >
                <div className={`p-2 rounded-lg transition-colors ${isActive ? tab.bg : 'bg-slate-800 group-hover:bg-slate-700'}`}>
                  <Icon size={18} className={isActive ? tab.color : 'text-slate-400 group-hover:text-slate-200'} />
                </div>
                <span className={`font-medium ${isActive ? 'text-slate-100' : ''}`}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors group"
          >
            <LogOut size={20} className="group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 bg-slate-950 relative">
        {/* Mobile Header */}
        <header className="lg:hidden flex items-center justify-between p-4 bg-slate-900 border-b border-slate-800 sticky top-0 z-30">
          <div className="flex items-center gap-2">
            <Scale size={20} className="text-indigo-400" />
            <span className="font-bold">LexAI</span>
          </div>
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg"
          >
            <Menu size={24} />
          </button>
        </header>

        {/* Dynamic Tab Content */}
        <div className="flex-1 overflow-hidden relative">
          {/* Subtle background glow based on active tab */}
          <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none"></div>
          
          <div className="h-full w-full max-w-7xl mx-auto">
            {renderContent()}
          </div>
        </div>
      </main>

    </div>
  );
}
