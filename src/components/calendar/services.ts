import { apiFetch } from '@/services/api-fetch';
import { API_KEYS } from '@/constants/keys-api';
import { I_Calendar } from './types';

const CALENDAR_URL = `/${API_KEYS.CONTENT_MANAGEMENT.TITLE}/${API_KEYS.CONTENT_MANAGEMENT.CALENDAR.TITLE}`;

export const createCalendar = async (data:Omit<I_Calendar, 'id' | 'created_at' | 'created_by' | 'creator' | 'modified_at' | 'modified_by' | 'modifier'>) => {
  const response = await apiFetch(CALENDAR_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) throw new Error(result?.message);

  return result?.message;
};

export const updateCalendar = async (id: string, data: Omit<I_Calendar , 'id' | 'created_at' | 'created_by' | 'creator' | 'modified_at' | 'modified_by' | 'modifier'>) => {
  const response = await apiFetch(`${CALENDAR_URL}/${id}`, {
    method: 'PUT',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) throw new Error(result?.message);

  return result?.message;
};

export const deleteCalendar = async (id: string) => {
  const response = await apiFetch(`${CALENDAR_URL}/${id}`, {
    method: 'DELETE',
  });

  const result = await response.json();

  if (!response.ok) throw new Error(result?.message);

  return result?.message;
};

export const fetchCalendarOne = async (id: string): Promise<I_Calendar> => {
  const response = await apiFetch(`${CALENDAR_URL}/${id}`, {
    method: 'GET',
  });

  const result = await response.json();

  if (!response.ok) throw new Error(result?.message);

  return result.data;
};

export const fetchCalendarAll = async (): Promise<I_Calendar[]> => {
  const response = await apiFetch(CALENDAR_URL, {
    method: 'GET',
  });

  const result = await response.json();

  if (!response.ok) throw new Error(result?.message);

  return result.data;
};