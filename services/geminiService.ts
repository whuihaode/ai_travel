import { UserPreferences, ItineraryResult } from "../types";

export const generateItinerary = async (prefs: UserPreferences): Promise<ItineraryResult> => {
  const response = await fetch('/api/generate', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(prefs),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    console.error("API Error:", errorData);
    throw new Error(errorData.error || "生成行程时出现问题");
  }

  return response.json();
};
