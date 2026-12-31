// Central Backend API Configuration

export const API_BASE_URL = "http://127.0.0.1:8000";

// Reusable API request function
export async function apiRequest(
  endpoint: string,
  options: RequestInit = {}
) {
  const response = await fetch(
    `${API_BASE_URL}${endpoint}`,
    {
      ...options,
      headers: {
        ...(options.headers || {}),
      },
    }
  );

  if (!response.ok) {
    throw new Error(
      `API Error: ${response.status} ${response.statusText}`
    );
  }

  return response;
}