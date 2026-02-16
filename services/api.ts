
import { SearchResponse, WorkDetails, SubjectResponse } from '../types';

const BASE_URL = 'https://openlibrary.org';

export const searchBooks = async (
  title: string,
  author: string,
  subject: string,
  limit: number = 10
): Promise<SearchResponse> => {
  let url = `${BASE_URL}/search.json?limit=${limit}`;
  if (title) url += `&title=${encodeURIComponent(title)}`;
  if (author) url += `&author=${encodeURIComponent(author)}`;
  if (subject && subject !== 'All Subjects') url += `&subject=${encodeURIComponent(subject)}`;

  const response = await fetch(url);
  if (!response.ok) throw new Error('Failed to fetch books');
  return response.json();
};

export const getWorkDetails = async (workId: string): Promise<WorkDetails> => {
  const response = await fetch(`${BASE_URL}/works/${workId}.json`);
  if (!response.ok) throw new Error('Failed to fetch book details');
  return response.json();
};

export const getBooksBySubject = async (subject: string, limit: number = 12): Promise<SubjectResponse> => {
  const response = await fetch(`${BASE_URL}/subjects/${subject.toLowerCase()}.json?limit=${limit}`);
  if (!response.ok) throw new Error('Failed to fetch subject books');
  return response.json();
};

export const getCoverUrl = (id?: number, size: 'S' | 'M' | 'L' = 'M') => {
  if (!id) return 'https://picsum.photos/seed/book/200/300';
  return `https://covers.openlibrary.org/b/id/${id}-${size}.jpg`;
};
