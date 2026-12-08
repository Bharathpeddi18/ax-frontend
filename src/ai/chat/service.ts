import { apiFetch } from '@/services/api-fetch';

export const serviceAskAi = async (question: string): Promise<string> => {
  const response = await apiFetch('/ai/chat', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
    },
    body: JSON.stringify({ question }),
  });

  const responseJSON = await response.json();

  if (!response.ok) {
    throw new Error(responseJSON?.message || 'Unable to reach AI assistant.');
  }

  return (
    responseJSON?.data
  );
};
