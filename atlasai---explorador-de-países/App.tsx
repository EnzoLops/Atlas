import React, { useState, useEffect } from 'react';
import { Search, Globe, Loader2, Sparkles, AlertCircle } from 'lucide-react';
import { CountrySummary, CountryDetail } from './types';
import { INITIAL_COUNTRIES } from './constants';
import { searchCountriesWithGemini, getCountryDetailsWithGemini } from './services/geminiService';
import CountryCard from './components/CountryCard';
import CountryDetailModal from './components/CountryDetailModal';

const App: React.FC = () => {
  const [countries, setCountries] = useState<CountrySummary[]>(INITIAL_COUNTRIES);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<CountryDetail | null>(null);
  const [isLoadingDetails, setIsLoadingDetails] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) {
      setCountries(INITIAL_COUNTRIES);
      return;
    }

    setIsSearching(true);
    setError(null);
    try {
      const results = await searchCountriesWithGemini(searchQuery);
      if (results.length === 0) {
        setError("Nenhum país encontrado. Tente termos diferentes.");
        setCountries([]);
      } else {
        setCountries(results);
      }
    } catch (err) {
      setError("Erro ao conectar com o explorador. Tente novamente.");
      console.error(err);
    } finally {
      setIsSearching(false);
    }
  };

  const onCountryClick = async (country: CountrySummary) => {
    setIsLoadingDetails(true);
    try {
        const details = await getCountryDetailsWithGemini(country);
        if (details) {
            setSelectedCountry(details);
        }
    } catch (e) {
        console.error("Failed to load details", e);
        // Optionally handle error UI here
    } finally {
        setIsLoadingDetails(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-900 bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-blue-600">
            <Globe className="h-6 w-6" />
            <span className="text-xl font-bold tracking-tight text-slate-900">AtlasAI</span>
          </div>
          <div className="text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full hidden sm:block">
            Explorador Inteligente
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex flex-col max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Search Section */}
        <div className="max-w-2xl mx-auto w-full mb-12 text-center">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
            Explore o Mundo
          </h1>
          <p className="text-slate-600 mb-8 text-lg">
            Descubra culturas, climas e curiosidades de qualquer lugar do planeta.
          </p>
          
          <form onSubmit={handleSearch} className="relative group">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Ex: Países com praias tropicais, Europa histórica..."
              className="w-full pl-12 pr-4 py-4 bg-white border-2 border-slate-200 rounded-2xl shadow-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all outline-none text-lg"
              disabled={isSearching}
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={20} />
            
            <button 
              type="submit"
              disabled={isSearching || !searchQuery.trim()}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSearching ? <Loader2 className="animate-spin" size={20} /> : <Sparkles size={20} />}
            </button>
          </form>
        </div>

        {/* Loading Detail Overlay */}
        {isLoadingDetails && (
          <div className="fixed inset-0 bg-slate-900/20 backdrop-blur-[1px] z-50 flex items-center justify-center">
            <div className="bg-white p-6 rounded-2xl shadow-xl flex flex-col items-center gap-4 animate-bounce-short">
              <Loader2 className="h-8 w-8 text-blue-600 animate-spin" />
              <p className="font-medium text-slate-700">Carregando informações...</p>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-8 p-4 bg-red-50 text-red-700 rounded-xl border border-red-100 flex items-center gap-3 max-w-2xl mx-auto">
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        {/* Countries Grid */}
        {countries.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-fr">
            {countries.map((country, index) => (
              <CountryCard 
                key={`${country.code}-${index}`} 
                country={country} 
                onClick={onCountryClick}
              />
            ))}
          </div>
        ) : (
           !isSearching && (
            <div className="text-center py-20 text-slate-400">
              <p className="text-lg">Nenhum país encontrado para sua busca.</p>
            </div>
           )
        )}
      </main>

      {/* Modal */}
      {selectedCountry && (
        <CountryDetailModal 
          country={selectedCountry} 
          onClose={() => setSelectedCountry(null)} 
        />
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-12 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
          Enzo Isidoro Lopes
        </div>
      </footer>
    </div>
  );
};

export default App;