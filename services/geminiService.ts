
import { GoogleGenAI, Type } from "@google/genai";
import { BirthData, EsotericProfile } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateEsotericProfile = async (data: BirthData): Promise<EsotericProfile> => {
  const prompt = `
    Actúa como el Maestro Djwhal Khul (El Tibetano). Realiza una CARTA NATAL ESOTÉRICA definitiva basada en tus tratados con Alice Bailey.
    Nombre: ${data.fullName}, ${data.birthDate} ${data.birthTime}, ${data.city}, ${data.country}.
    Coordenadas: Lat ${data.latitude || 'N/A'}, Lon ${data.longitude || 'N/A'}.

    MATRIZ DE CÁLCULO:
    1. EJE DE ENCARNACIÓN (TIERRA): Posición opuesta exacta al Sol (180°). Casa y Mandato físico.
    2. EJE AKÁSHICO (SOL-VULCANO): Sol como estrella de origen. Vulcano (planeta sagrado) como forjador de la voluntad.
    3. MATRIZ QABALLAH & HUMAN DESIGN: Mapea los centros del BodyGraph con las Sephirot. Define si están activos/definidos.
    4. SIETE RAYOS: Intensidades relativas (1-100) para cada rayo.
    5. PLANETAS ESOTÉRICOS: Incluye posición exacta, si son sagrados y su lección akáshica.

    Idioma: Español.
    Retorna estrictamente JSON.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-pro-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          quickSummary: { type: Type.STRING },
          soulRay: { 
            type: Type.OBJECT, 
            properties: { 
              name: { type: Type.STRING }, 
              rayNumber: { type: Type.NUMBER }, 
              description: { type: Type.STRING },
              value: { type: Type.NUMBER },
              color: { type: Type.STRING }
            } 
          },
          personalityRay: { type: Type.OBJECT, properties: { name: { type: Type.STRING }, rayNumber: { type: Type.NUMBER } } },
          monadicRay: { type: Type.OBJECT, properties: { rayNumber: { type: Type.NUMBER } } },
          incarnationRay: { type: Type.OBJECT, properties: { rayNumber: { type: Type.NUMBER } } },
          keyEsotericAnchors: {
            type: Type.OBJECT,
            properties: {
              plutoPlacement: { type: Type.OBJECT, properties: { house: { type: Type.NUMBER }, sign: { type: Type.STRING }, transformationMandate: { type: Type.STRING } } },
              physicalIncarnationEarth: { type: Type.OBJECT, properties: { house: { type: Type.NUMBER }, sign: { type: Type.STRING }, mandate: { type: Type.STRING } } },
              akashicOriginAxis: { type: Type.OBJECT, properties: { sunHouse: { type: Type.NUMBER }, vulcanHouse: { type: Type.NUMBER }, originStarMessage: { type: Type.STRING } } },
              soulPurposeAnchor: { type: Type.OBJECT, properties: { rulerName: { type: Type.STRING }, house: { type: Type.NUMBER }, serviceField: { type: Type.STRING } } }
            }
          },
          qaballahMatrix: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                sephirah: { type: Type.STRING },
                centerName: { type: Type.STRING },
                associatedRay: { type: Type.NUMBER },
                state: { type: Type.STRING }
              }
            }
          },
          houseRegencies: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                houseNumber: { type: Type.NUMBER },
                sign: { type: Type.STRING },
                esotericRuler: { type: Type.STRING },
                activationStatus: { type: Type.STRING }
              }
            }
          },
          esotericAstrology: {
            type: Type.OBJECT,
            properties: {
              risingSign: { type: Type.STRING },
              sunSign: { type: Type.STRING },
              moonSign: { type: Type.STRING },
              allPlanets: { 
                type: Type.ARRAY, 
                items: { 
                  type: Type.OBJECT, 
                  properties: { 
                    name: { type: Type.STRING }, 
                    house: { type: Type.NUMBER }, 
                    degree: { type: Type.NUMBER },
                    associatedRay: { type: Type.NUMBER }, 
                    akashicLesson: { type: Type.STRING },
                    isSacred: { type: Type.BOOLEAN },
                    rayColor: { type: Type.STRING }
                  } 
                } 
              }
            }
          },
          humanDesign: {
            type: Type.OBJECT,
            properties: {
              type: { type: Type.STRING },
              profile: { type: Type.STRING },
              incarnationCross: { type: Type.STRING }
            }
          },
          masterWisdom: {
            type: Type.OBJECT,
            properties: { djwhalKhulMessage: { type: Type.STRING }, soulState: { type: Type.STRING } }
          }
        }
      }
    }
  });

  return JSON.parse(response.text.trim());
};
