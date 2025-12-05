export interface CountrySummary {
  name: string;
  code: string; // ISO 2-letter code for flags
  continent: string;
  briefDescription: string;
  imageUrl?: string;
}

export interface ClimateData {
  month: string;
  avgTemp: number; // Celsius
}

export interface CountryDetail extends CountrySummary {
  capital: string;
  population: number;
  languages: string[];
  currency: string;
  fullDescription: string;
  funFacts: string[];
  topAttractions: string[];
  climateStats: ClimateData[];
  travelTips: string[];
}

// Helper types for AI Schema
export enum Continent {
  Africa = "África",
  Asia = "Ásia",
  Europe = "Europa",
  NorthAmerica = "América do Norte",
  SouthAmerica = "América do Sul",
  Oceania = "Oceania",
  Antarctica = "Antártida"
}
