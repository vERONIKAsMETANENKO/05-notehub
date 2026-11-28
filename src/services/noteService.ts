import axios from 'axios';
import type { NewNote, Note } from '../types/note';

export interface FetchNotesParams {
  page: number;
  perPage?: number;
  search?: string;
}

export interface FetchNotesResponse {
  notes: Note[];
  totalPages: number;
}

const notehub = axios.create({
  baseURL: 'https://notehub-public.goit.study/api',
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_NOTEHUB_TOKEN}`,
  },
});

export async function fetchNotes({
  page,
  perPage = 12,
  search,
}: FetchNotesParams): Promise<FetchNotesResponse> {
  const { data } = await notehub.get<FetchNotesResponse>('/notes', {
    params: { page, perPage, ...(search ? { search } : {}) },
  });
  return data;
}

export async function createNote(note: NewNote): Promise<Note> {
  const { data } = await notehub.post<Note>('/notes', note);
  return data;
}

export async function deleteNote(id: string): Promise<Note> {
  const { data } = await notehub.delete<Note>(`/notes/${id}`);
  return data;
}
