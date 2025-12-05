import React from 'react';
import { CountryDetail } from '../types';
import { X, Users, Coins, Map, GraduationCap, Thermometer } from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

interface CountryDetailModalProps {
  country: CountryDetail;
  onClose: () => void;
}

const CountryDetailModal: React.FC<CountryDetailModalProps> = ({ country, onClose }) => {
  
  // Format population nicely
  const formattedPopulation = new Intl.NumberFormat('pt-BR', { notation: "compact", compactDisplay: "short" }).format(country.population);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-y-auto flex flex-col md:flex-row overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors backdrop-blur-md"
        >
          <X size={20} />
        </button>

        {/* Left Side: Visuals & Quick Stats */}
        <div className="w-full md:w-2/5 bg-slate-50 relative flex flex-col">
          <div className="h-64 md:h-2/5 w-full relative">
            <img 
              src={`https://flagcdn.com/w640/${country.code.toLowerCase()}.png`} 
              alt={country.name} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-6 left-6 text-white">
              <h2 className="text-4xl font-bold mb-1">{country.name}</h2>
              <p className="text-lg opacity-90">{country.continent}</p>
            </div>
          </div>
          
          <div className="p-6 md:p-8 flex-grow space-y-6 overflow-y-auto">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-white rounded-xl shadow-sm border border-slate-100">
                <div className="flex items-center gap-2 text-blue-600 mb-1">
                  <Map size={18} />
                  <span className="text-xs font-bold uppercase">Capital</span>
                </div>
                <p className="font-semibold text-slate-800">{country.capital}</p>
              </div>
              
              <div className="p-4 bg-white rounded-xl shadow-sm border border-slate-100">
                <div className="flex items-center gap-2 text-green-600 mb-1">
                  <Users size={18} />
                  <span className="text-xs font-bold uppercase">População</span>
                </div>
                <p className="font-semibold text-slate-800">{formattedPopulation}</p>
              </div>

              <div className="p-4 bg-white rounded-xl shadow-sm border border-slate-100">
                <div className="flex items-center gap-2 text-yellow-600 mb-1">
                  <Coins size={18} />
                  <span className="text-xs font-bold uppercase">Moeda</span>
                </div>
                <p className="font-semibold text-slate-800">{country.currency}</p>
              </div>

              <div className="p-4 bg-white rounded-xl shadow-sm border border-slate-100">
                <div className="flex items-center gap-2 text-purple-600 mb-1">
                  <GraduationCap size={18} />
                  <span className="text-xs font-bold uppercase">Idiomas</span>
                </div>
                <p className="font-semibold text-slate-800 text-sm">{country.languages.slice(0, 2).join(', ')}</p>
              </div>
            </div>

            <div>
              <h3 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                <Thermometer size={18} className="text-orange-500"/> Clima (Média °C)
              </h3>
              <div className="h-40 w-full bg-white rounded-xl border border-slate-100 p-2 shadow-sm">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={country.climateStats}>
                    <defs>
                      <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0"/>
                    <XAxis 
                      dataKey="month" 
                      tick={{fontSize: 10}} 
                      axisLine={false} 
                      tickLine={false}
                      interval={2} 
                    />
                    <YAxis 
                      hide={true} 
                      domain={['dataMin - 5', 'dataMax + 5']}
                    />
                    <Tooltip 
                      contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                      itemStyle={{color: '#f97316', fontWeight: 600}}
                    />
                    <Area type="monotone" dataKey="avgTemp" stroke="#f97316" strokeWidth={2} fillOpacity={1} fill="url(#colorTemp)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Content */}
        <div className="w-full md:w-3/5 p-6 md:p-10 overflow-y-auto bg-white">
          <section className="mb-8">
            <h3 className="text-2xl font-bold text-slate-800 mb-4">Sobre</h3>
            <p className="text-slate-600 leading-relaxed text-lg whitespace-pre-line">
              {country.fullDescription}
            </p>
          </section>

          <section className="mb-8">
            <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
              <span className="bg-yellow-100 text-yellow-700 p-1 rounded">✨</span> Curiosidades
            </h3>
            <ul className="grid gap-3">
              {country.funFacts.map((fact, idx) => (
                <li key={idx} className="flex items-start gap-3 bg-slate-50 p-3 rounded-lg border border-slate-100">
                  <span className="text-yellow-500 font-bold mt-0.5">•</span>
                  <span className="text-slate-700">{fact}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="grid md:grid-cols-2 gap-8">
            <section>
              <h3 className="text-xl font-bold text-slate-800 mb-4">Principais Atrações</h3>
              <ul className="space-y-2">
                {country.topAttractions.map((place, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-slate-600">
                    <span className="w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold flex-shrink-0">
                      {idx + 1}
                    </span>
                    {place}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="text-xl font-bold text-slate-800 mb-4">Dicas de Viagem</h3>
              <ul className="space-y-2">
                {country.travelTips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-slate-600 text-sm">
                    <span className="text-green-500 mt-0.5">✓</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountryDetailModal;
