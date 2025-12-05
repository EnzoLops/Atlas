import { GoogleGenAI, Type, Schema } from "@google/genai";
import { CountryDetail, CountrySummary } from '../types';

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Schema for Search Results
const searchResponseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    countries: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "Nome do país em Português" },
          code: { type: Type.STRING, description: "Código ISO 3166-1 alpha-2 (lowercase) do país" },
          continent: { type: Type.STRING, description: "Nome do continente em Português" },
          briefDescription: { type: Type.STRING, description: "Uma frase curta descrevendo o país" },
        },
        required: ["name", "code", "continent", "briefDescription"],
      },
    },
  },
  required: ["countries"],
};

// Schema for Detailed Country Data
const countryDetailSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    capital: { type: Type.STRING, description: "Capital do país" },
    population: { type: Type.NUMBER, description: "População aproximada" },
    languages: { type: Type.ARRAY, items: { type: Type.STRING } },
    currency: { type: Type.STRING, description: "Moeda oficial" },
    fullDescription: { type: Type.STRING, description: "Descrição detalhada sobre cultura, história e geografia (aprox 3 parágrafos)" },
    funFacts: { type: Type.ARRAY, items: { type: Type.STRING }, description: "3 a 5 curiosidades interessantes" },
    topAttractions: { type: Type.ARRAY, items: { type: Type.STRING }, description: "5 principais atrações turísticas" },
    travelTips: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Dicas de segurança, melhor época para ir, costumes locais" },
    climateStats: {
      type: Type.ARRAY,
      description: "Temperatura média mensal (Jan-Dez) para gráficos",
      items: {
        type: Type.OBJECT,
        properties: {
          month: { type: Type.STRING },
          avgTemp: { type: Type.NUMBER },
        },
        required: ["month", "avgTemp"],
      },
    },
  },
  required: ["capital", "population", "languages", "currency", "fullDescription", "funFacts", "topAttractions", "travelTips", "climateStats"],
};

export const searchCountriesWithGemini = async (query: string): Promise<CountrySummary[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `O usuário está procurando países que correspondam a esta busca: "${query}". 
      Retorne uma lista de 6 a 10 países que melhor se encaixam. 
      Se a busca for vaga (ex: "praia"), sugira países famosos por isso.
      Se for um nome de país específico, retorne ele e seus vizinhos ou países similares.
      A resposta DEVE ser em Português.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: searchResponseSchema,
      },
    });

    const data = JSON.parse(response.text || "{}");
    return data.countries || [];
  } catch (error) {
    console.error("Error searching countries:", error);
    return [];
  }
};

export const getCountryDetailsWithGemini = async (country: CountrySummary): Promise<CountryDetail | null> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Gere um guia turístico detalhado e dados estatísticos para o país: ${country.name}. 
      Seja preciso com números (população) e criativo com as descrições.
      Certifique-se de que os meses em climateStats estejam abreviados em Português (Jan, Fev, Mar, etc).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: countryDetailSchema,
        thinkingConfig: { thinkingBudget: 0 } // Fast response needed
      },
    });

    const details = JSON.parse(response.text || "{}");
    
    // Merge the basic summary with the details
    return {
      ...country,
      ...details
    };
  } catch (error) {
    console.error("Error fetching country details:", error);
    return null;
  }
};
