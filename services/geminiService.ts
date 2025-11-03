import { GoogleGenAI, Type } from "@google/genai";
import type { Appointment, Service, Insight } from '../types';

const API_KEY = process.env.API_KEY;

const ai = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

export const generateBusinessInsights = async (
  appointments: Appointment[],
  services: Service[]
): Promise<Insight[]> => {
  if (!ai) {
    console.error("Gemini API key is not set. Please set the API_KEY environment variable.");
    return [{ title: "API Key Not Configured", description: "Please set up your API_KEY to use AI features." }];
  }

  const model = 'gemini-2.5-flash';

  const prompt = `
    You are a business analyst AI for a small business using 'Appoint4Me'.
    Analyze the provided business data and generate exactly three actionable, concise, and encouraging insights.
    For each insight, provide a short, catchy title and a one-sentence description.
    Focus on identifying trends, popular services, and potential growth opportunities.

    Business Data:
    Services Offered: ${JSON.stringify(services, null, 2)}
    Upcoming Appointments: ${JSON.stringify(appointments.map(a => ({ service: a.serviceName, date: a.date.toISOString().split('T')[0] })), null, 2)}
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            insights: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: {
                    type: Type.STRING,
                    description: "A short, catchy title for the insight."
                  },
                  description: {
                    type: Type.STRING,
                    description: "A one-sentence description of the insight."
                  }
                },
                required: ["title", "description"]
              }
            }
          },
          required: ["insights"]
        }
      }
    });
    
    const parsedResponse = JSON.parse(response.text);
    return parsedResponse.insights || [];
  } catch (error) {
    console.error("Error generating insights:", error);
    return [{ title: "Error", description: "Sorry, I couldn't generate insights at the moment. Please try again later." }];
  }
};