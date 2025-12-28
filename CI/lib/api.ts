import * as SecureStore from "expo-secure-store";

const API_URL = "https://university-ai-backend.onrender.com";
// ⚠️ Android Emulator → http://10.0.2.2:3000

export async function apiFetch(
  path: string,
  options: RequestInit = {}
) {
  const token = await SecureStore.getItemAsync("token");

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || "API error");
  }

  return data;
}
