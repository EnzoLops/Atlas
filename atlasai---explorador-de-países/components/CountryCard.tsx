import React from 'react';
import { CountrySummary } from '../types';
import { ArrowRight, MapPin } from 'lucide-react';

interface CountryCardProps {
  country: CountrySummary;
  onClick: (country: CountrySummary) => void;
}

const CountryCard: React.FC<CountryCardProps> = ({ country, onClick }) => {
  // Fallback for missing images, using flag as a small hero or a generic pattern if fails
  const flagUrl = `https://flagcdn.com/w640/${country.code.toLowerCase()}.png`;

  return (
    <div 
      className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer border border-slate-100 flex flex-col h-full transform hover:-translate-y-1"
      onClick={() => onClick(country)}
    >
      <div className="relative h-48 overflow-hidden bg-slate-200">
        <img 
          src={flagUrl} 
          alt={`Bandeira de ${country.name}`}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
        <div className="absolute bottom-3 left-4 text-white">
          <p className="text-xs font-medium uppercase tracking-wider opacity-90 mb-1 flex items-center gap-1">
             <MapPin size={12} /> {country.continent}
          </p>
          <h3 className="text-2xl font-bold">{country.name}</h3>
        </div>
      </div>
      
      <div className="p-5 flex-grow flex flex-col justify-between">
        <p className="text-slate-600 text-sm leading-relaxed mb-4">
          {country.briefDescription}
        </p>
        
        <button className="text-blue-600 font-semibold text-sm flex items-center gap-2 group-hover:gap-3 transition-all mt-auto">
          Explorar Detalhes <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default CountryCard;
