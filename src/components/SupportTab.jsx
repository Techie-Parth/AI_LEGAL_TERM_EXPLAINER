import { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, LifeBuoy, FileText, Video } from 'lucide-react';

const FAQS = [
  {
    question: "How does the Legal Explainer work?",
    answer: "Our LexAI explainer uses advanced natural language processing to translate complex legal jargon into simple, everyday language. Just paste your text into the Explainer tab and wait a few seconds."
  },
  {
    question: "Is my data secure?",
    answer: "Yes, we take privacy seriously. All texts submitted for explanation are encrypted in transit and are not stored permanently on our servers."
  },
  {
    question: "Are the legal definitions 100% accurate?",
    answer: "LexAI provides educational simplifications to help you understand legal concepts. It does not constitute formal legal advice. You should consult with a qualified attorney for specific legal guidance."
  },
  {
    question: "How do I search for a specific Act of Law?",
    answer: "Navigate to the 'Acts of Law' tab. You can use the search bar to find acts by name or description, and use the category dropdown to filter by specific areas of law."
  },
  {
    question: "Can I upgrade my account for more features?",
    answer: "Currently, all features of LexAI are free during our beta period. We will be introducing premium tiers with more advanced document analysis in the future."
  }
];

export default function SupportTab() {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? -1 : index);
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto p-6 scroll-smooth">
      <div className="max-w-4xl mx-auto w-full space-y-8">
        
        {/* Header Area */}
        <div className="text-center space-y-3 mt-4">
          <div className="inline-flex p-3 bg-cyan-500/10 rounded-2xl text-cyan-400 mb-2">
            <LifeBuoy size={32} />
          </div>
          <h2 className="text-3xl font-bold text-slate-100">Help & Support</h2>
          <p className="text-slate-400">Find answers to common questions and learn how to use LexAI.</p>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-800/30 border border-slate-700 hover:border-cyan-500/50 p-6 rounded-2xl transition-all cursor-pointer group flex items-start gap-4">
            <div className="p-3 bg-cyan-500/10 text-cyan-400 rounded-xl">
              <FileText size={24} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-200 group-hover:text-cyan-400 transition-colors">Documentation</h3>
              <p className="text-sm text-slate-400 mt-1">Read our comprehensive guides on how to make the most of LexAI features.</p>
            </div>
          </div>

          <div className="bg-slate-800/30 border border-slate-700 hover:border-cyan-500/50 p-6 rounded-2xl transition-all cursor-pointer group flex items-start gap-4">
            <div className="p-3 bg-cyan-500/10 text-cyan-400 rounded-xl">
              <Video size={24} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-200 group-hover:text-cyan-400 transition-colors">Video Tutorials</h3>
              <p className="text-sm text-slate-400 mt-1">Watch step-by-step videos to quickly learn how to use the platform.</p>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-slate-800/40 backdrop-blur-md border border-slate-700 rounded-3xl p-6 md:p-8 shadow-xl mt-8">
          <div className="flex items-center gap-3 mb-6">
            <HelpCircle className="text-cyan-400" size={24} />
            <h3 className="text-2xl font-bold text-slate-100">Frequently Asked Questions</h3>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, index) => (
              <div 
                key={index} 
                className={`border rounded-xl transition-all duration-200 ${
                  openFaqIndex === index 
                    ? 'border-cyan-500/50 bg-slate-800/80' 
                    : 'border-slate-700 bg-slate-900/30 hover:border-slate-600'
                }`}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between p-5 text-left focus:outline-none"
                >
                  <span className={`font-medium ${openFaqIndex === index ? 'text-cyan-400' : 'text-slate-200'}`}>
                    {faq.question}
                  </span>
                  {openFaqIndex === index ? (
                    <ChevronUp className="text-cyan-400 flex-shrink-0 ml-4" size={20} />
                  ) : (
                    <ChevronDown className="text-slate-500 flex-shrink-0 ml-4" size={20} />
                  )}
                </button>
                
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    openFaqIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="p-5 pt-0 text-slate-400 leading-relaxed border-t border-slate-700/50 mt-2">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
      </div>
    </div>
  );
}
