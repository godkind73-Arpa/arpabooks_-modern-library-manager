
import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { searchBooks } from '../services/api';
import { Book } from '../types';
import BookCard from '../components/BookCard';

const SUBJECTS = [
  'All Subjects',
  'Fiction',
  'Science',
  'History',
  'Biography',
  'Fantasy',
  'Mystery',
  'Romance',
  'Thriller',
  'Non-fiction'
];

// Curated list for "Our Special Booklist"
const SPECIAL_BOOKS: Book[] = [
  {
    key: '/works/OL27448W',
    title: 'The Hobbit',
    author_name: ['J.R.R. Tolkien'],
    first_publish_year: 1937,
    cover_i: 14595237
  },
  {
    key: '/works/OL73536W',
    title: 'The Great Gatsby',
    author_name: ['F. Scott Fitzgerald'],
    first_publish_year: 1925,
    cover_i: 14594274
  },
  {
    key: '/works/OL1168083W',
    title: '1984',
    author_name: ['George Orwell'],
    first_publish_year: 1949,
    cover_i: 14594031
  },
  {
    key: '/works/OL45883W',
    title: "Harry Potter and the Philosopher's Stone",
    author_name: ['J.K. Rowling'],
    first_publish_year: 1997,
    cover_i: 10521270
  },
  {
    key: '/works/OL257943W',
    title: 'Pride and Prejudice',
    author_name: ['Jane Austen'],
    first_publish_year: 1813,
    cover_i: 14595603
  },
  {
    key: '/works/OL66264W',
    title: 'The Little Prince',
    author_name: ['Antoine de Saint-Exupéry'],
    first_publish_year: 1943,
    cover_i: 14595217
  }
];

const BookListPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  
  // Form State
  const [title, setTitle] = useState(searchParams.get('title') || '');
  const [author, setAuthor] = useState(searchParams.get('author') || '');
  const [subject, setSubject] = useState(searchParams.get('subject') || 'All Subjects');
  const [limit, setLimit] = useState(Number(searchParams.get('limit')) || 10);
  
  // Data State
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(searchParams.toString() !== '');

  const performSearch = useCallback(async () => {
    // Check if there's actually anything to search for
    if (!title && !author && (subject === 'All Subjects' || !subject)) {
      setHasSearched(false);
      setBooks([]);
      return;
    }

    setLoading(true);
    setError(null);
    setHasSearched(true);
    try {
      const results = await searchBooks(title, author, subject, limit);
      setBooks(results.docs);
    } catch (err) {
      setError('Error fetching data from Open Library. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [title, author, subject, limit]);

  // Handle URL params changes (e.g. back button)
  useEffect(() => {
    if (searchParams.toString() !== '') {
      performSearch();
    }
  }, [searchParams, performSearch]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params: Record<string, string> = {};
    if (title) params.title = title;
    if (author) params.author = author;
    if (subject && subject !== 'All Subjects') params.subject = subject;
    params.limit = limit.toString();
    setSearchParams(params); // This triggers the useEffect
  };

  const handleClear = () => {
    setTitle('');
    setAuthor('');
    setSubject('All Subjects');
    setLimit(10);
    setSearchParams({});
    setBooks([]);
    setHasSearched(false);
  };

  return (
    <div className="space-y-12 pb-12">
      {/* Search Header Section */}
      <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
        <div className="mb-8">
          <h1 className="text-3xl font-extrabold text-slate-900">ArpaBooks Explorer</h1>
          <p className="text-slate-500 mt-2">Discover millions of titles from the world's largest open library.</p>
        </div>
        
        <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {/* Title Input */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <svg className="w-4 h-4 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
              Book Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Search by title..."
              className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-400"
            />
          </div>

          {/* Author Input */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <svg className="w-4 h-4 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
              Author Name
            </label>
            <input
              type="text"
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="Search by author..."
              className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all placeholder:text-slate-400"
            />
          </div>

          {/* Subject Dropdown */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <svg className="w-4 h-4 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 7h.01M7 11h.01M7 15h.01M11 7h.01M11 11h.01M11 15h.01M15 7h.01M15 11h.01M15 15h.01" /></svg>
              Subject
            </label>
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none appearance-none transition-all cursor-pointer"
            >
              {SUBJECTS.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Limit / Page Size */}
          <div className="flex flex-col gap-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
              <svg className="w-4 h-4 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7" /></svg>
              Limit
            </label>
            <select
              value={limit}
              onChange={(e) => setLimit(Number(e.target.value))}
              className="px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all cursor-pointer"
            >
              <option value={10}>10 items</option>
              <option value={20}>20 items</option>
              <option value={50}>50 items</option>
            </select>
          </div>

          {/* Buttons */}
          <div className="flex items-end gap-3">
            <button
              type="submit"
              className="flex-1 bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-md shadow-indigo-100 flex items-center justify-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
              Search
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="px-6 py-2.5 bg-slate-200 text-slate-700 rounded-xl font-bold hover:bg-slate-300 transition-all"
            >
              Clear
            </button>
          </div>
        </form>
      </section>

      {/* Content Area */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-24 bg-white rounded-3xl border border-slate-100">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <svg className="w-6 h-6 text-indigo-600 animate-pulse" fill="currentColor" viewBox="0 0 24 24"><path d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
            </div>
          </div>
          <p className="mt-6 text-slate-500 font-bold tracking-tight">Accessing the library stacks...</p>
        </div>
      ) : hasSearched ? (
        <section className="animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div className="flex items-center gap-4 mb-8">
            <h2 className="text-2xl font-bold text-slate-900">Search Results</h2>
            <div className="h-px bg-slate-200 flex-grow"></div>
            <span className="text-sm font-bold text-slate-400 bg-slate-100 px-3 py-1 rounded-full">{books.length} results</span>
          </div>
          
          {error ? (
            <div className="bg-red-50 text-red-700 p-8 rounded-2xl border border-red-100 text-center font-medium">
              {error}
            </div>
          ) : books.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
              {books.map((book) => (
                <BookCard key={book.key} book={book} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-white rounded-3xl border border-slate-100">
              <div className="text-slate-300 mb-4">
                <svg className="w-20 h-20 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L5.594 15.12a2 2 0 01-1.583-1.97V4.77a2 2 0 011.887-1.992l.319-.018a10 10 0 003.107.317 10 10 0 013.107.317l.21.035a10 10 0 013.107.317 10 10 0 003.107.317l.325.022a2 2 0 011.887 1.992v1.5a2 2 0 01-2 2h-1a2 2 0 00-2 2v2a2 2 0 002 2h1a2 2 0 012 2v.11a2 2 0 01-1.595 1.961z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900">No matches found</h3>
              <p className="text-slate-500 mt-1">Try broadening your search criteria.</p>
              <button onClick={handleClear} className="mt-6 text-indigo-600 font-bold hover:underline">Clear all filters</button>
            </div>
          )}
        </section>
      ) : (
        <section className="space-y-8 animate-in fade-in duration-700">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-bold text-slate-900">Our Special Booklist</h2>
            <div className="h-px bg-slate-200 flex-grow"></div>
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-4 py-2 rounded-full border border-indigo-100">
              <span className="flex h-2 w-2 rounded-full bg-indigo-600 animate-ping"></span>
              Trending Now
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
            {SPECIAL_BOOKS.map((book) => (
              <BookCard key={book.key} book={book} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default BookListPage;
