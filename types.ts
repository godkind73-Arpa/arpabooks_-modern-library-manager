
export interface Author {
  name: string;
}

export interface Book {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  cover_i?: number;
  number_of_pages_median?: number;
  publisher?: string[];
  subject?: string[];
}

export interface SubjectBook {
  key: string;
  title: string;
  authors?: Author[];
  first_publish_year?: number;
  cover_id?: number;
}

export interface WorkDetails {
  title: string;
  description?: string | { value: string };
  covers?: number[];
  subjects?: string[];
  first_publish_date?: string;
}

export interface SearchResponse {
  docs: Book[];
  numFound: number;
}

export interface SubjectResponse {
  works: SubjectBook[];
}
