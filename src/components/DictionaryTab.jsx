import { useState } from 'react';
import { Search, Book, Volume2 } from 'lucide-react';

export default function DictionaryTab() {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(query.trim())}`);
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('Word not found. Please check the spelling or try a different word.');
        }
        throw new Error('Failed to fetch definition');
      }
      
      const data = await response.json();
      setResult(data[0]);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const playAudio = (phonetics) => {
    const phoneticWithAudio = phonetics.find(p => p.audio);
    if (phoneticWithAudio) {
      const audio = new Audio(phoneticWithAudio.audio);
      audio.play();
    }
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto p-6 scroll-smooth">
      <div className="max-w-3xl mx-auto w-full space-y-8">
        
        {/* Header Area */}
        <div className="text-center space-y-3 mt-4">
          <div className="inline-flex p-3 bg-indigo-500/10 rounded-2xl text-indigo-400 mb-2">
            <Book size={32} />
          </div>
          <h2 className="text-3xl font-bold text-slate-100">Legal & General Dictionary</h2>
          <p className="text-slate-400">Search for legal terms or general vocabulary.</p>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="text-slate-500 group-focus-within:text-indigo-400 transition-colors" size={20} />
          </div>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a word..."
            className="w-full bg-slate-800/50 border border-slate-700 text-slate-200 rounded-2xl py-4 pl-12 pr-24 outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all placeholder:text-slate-500 shadow-inner text-lg"
          />
          <button
            type="submit"
            disabled={isLoading}
            className="absolute inset-y-2 right-2 px-6 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 disabled:text-slate-400 text-white font-medium rounded-xl transition-colors flex items-center justify-center"
          >
            {isLoading ? 'Searching...' : 'Search'}
          </button>
        </form>

        {/* Error Message */}
        {error && (
          <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-center">
            {error}
          </div>
        )}

        {/* Results Area */}
        {result && (
          <div className="bg-slate-800/30 border border-slate-700 rounded-2xl p-6 md:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-700 pb-4">
              <div>
                <h3 className="text-3xl font-bold text-slate-100 capitalize">{result.word}</h3>
                {result.phonetic && (
                  <p className="text-indigo-400 font-medium mt-1 text-lg">{result.phonetic}</p>
                )}
              </div>
              {result.phonetics && result.phonetics.some(p => p.audio) && (
                <button 
                  onClick={() => playAudio(result.phonetics)}
                  className="p-4 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-400 rounded-full transition-colors"
                  title="Play pronunciation"
                >
                  <Volume2 size={24} />
                </button>
              )}
            </div>

            <div className="space-y-8">
              {result.meanings.map((meaning, idx) => (
                <div key={idx} className="space-y-4">
                  <div className="flex items-center gap-4">
                    <h4 className="text-lg font-semibold text-slate-200 italic">{meaning.partOfSpeech}</h4>
                    <div className="h-px flex-1 bg-slate-700/50"></div>
                  </div>
                  
                  <ul className="space-y-4">
                    {meaning.definitions.map((def, defIdx) => (
                      <li key={defIdx} className="flex gap-4">
                        <span className="text-indigo-400/50 font-bold">{defIdx + 1}.</span>
                        <div className="space-y-2">
                          <p className="text-slate-300 leading-relaxed">{def.definition}</p>
                          {def.example && (
                            <p className="text-slate-400/80 italic">"{def.example}"</p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>

                  {meaning.synonyms && meaning.synonyms.length > 0 && (
                    <div className="flex flex-wrap gap-2 pt-2">
                      <span className="text-slate-400 text-sm py-1">Synonyms:</span>
                      {meaning.synonyms.map((syn, synIdx) => (
                        <span key={synIdx} className="px-3 py-1 bg-slate-700/30 text-slate-300 text-sm rounded-full border border-slate-700/50">
                          {syn}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
