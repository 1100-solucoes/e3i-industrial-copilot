export const apiBaseUrl = 'http://127.0.0.1:8000';

export async function getHealth() {
  const response = await fetch(`${apiBaseUrl}/api/health`);
  if (!response.ok) {
    throw new Error('Falha ao consultar a API.');
  }
  return response.json();
}
