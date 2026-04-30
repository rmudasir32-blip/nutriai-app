import * as FileSystem from 'expo-file-system/legacy';
import { FoodItem } from '../types';
import { mockScanResult } from '../data/foods';

const OPENAI_API_KEY = process.env.EXPO_PUBLIC_OPENAI_API_KEY ?? '';
const OPENAI_MODEL = process.env.EXPO_PUBLIC_OPENAI_MODEL ?? 'gpt-4o-mini';

export const isAIConfigured = Boolean(OPENAI_API_KEY);

const SYSTEM_PROMPT = `You are a nutrition expert. Given a photo of food, return ONE JSON object and NOTHING else.
Schema:
{
  "name": string,            // short name, title case
  "emoji": string,           // 1 relevant emoji
  "kcal": number,            // per serving
  "protein": number,         // grams per serving
  "carbs": number,           // grams per serving
  "fat": number,             // grams per serving
  "servingSize": number,     // grams per serving
  "ingredients": string[]    // 3-6 main ingredients
}
If you are unsure, still make your best estimate. Never wrap in markdown or prose.`;

async function imageUriToBase64(uri: string): Promise<string> {
  // expo-file-system legacy supports readAsStringAsync with base64 encoding
  const data = await FileSystem.readAsStringAsync(uri, {
    encoding: FileSystem.EncodingType.Base64,
  });
  return data;
}

function parseFoodJson(raw: string, fallbackName: string): FoodItem {
  const trimmed = raw.trim().replace(/^```(json)?/i, '').replace(/```$/, '').trim();
  const parsed = JSON.parse(trimmed);
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: String(parsed.name ?? fallbackName),
    emoji: String(parsed.emoji ?? '🍽️'),
    kcal: Math.round(Number(parsed.kcal) || 0),
    protein: Math.round(Number(parsed.protein) || 0),
    carbs: Math.round(Number(parsed.carbs) || 0),
    fat: Math.round(Number(parsed.fat) || 0),
    servingSize: Math.round(Number(parsed.servingSize) || 200),
    ingredients: Array.isArray(parsed.ingredients)
      ? parsed.ingredients.map((x: unknown) => String(x))
      : [],
  };
}

/**
 * Analyze a food photo and return a FoodItem.
 *
 * When EXPO_PUBLIC_OPENAI_API_KEY is set, this hits the OpenAI Vision API
 * (gpt-4o / gpt-4o-mini by default). Otherwise it falls back to the
 * random mock scanner so the UX stays identical in development.
 */
export async function scanFoodImage(imageUri: string | null): Promise<FoodItem> {
  if (!isAIConfigured || !imageUri) {
    return mockScanResult();
  }

  try {
    const b64 = await imageUriToBase64(imageUri);
    const resp = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: OPENAI_MODEL,
        response_format: { type: 'json_object' },
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          {
            role: 'user',
            content: [
              { type: 'text', text: 'Analyze this meal photo.' },
              {
                type: 'image_url',
                image_url: { url: `data:image/jpeg;base64,${b64}` },
              },
            ],
          },
        ],
      }),
    });

    if (!resp.ok) {
      console.warn('[ai] OpenAI error', resp.status, await resp.text());
      return mockScanResult();
    }

    const json = await resp.json();
    const content: string = json?.choices?.[0]?.message?.content ?? '';
    if (!content) return mockScanResult();
    return parseFoodJson(content, 'Scanned Meal');
  } catch (err) {
    console.warn('[ai] scanFoodImage failed, falling back to mock', err);
    return mockScanResult();
  }
}
