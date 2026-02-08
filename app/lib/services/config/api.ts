export const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

export const defaultHeaders = {
  'Content-Type': 'application/json',
};

export async function fetchApi<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  const response = await fetch(url, options);
  
  if (!response.ok) {
    throw new Error(`Error en la petición: ${response.statusText}`);
  }
  
  return response.json();
}
