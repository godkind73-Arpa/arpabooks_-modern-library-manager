
import React, { useState, useEffect } from 'react';
import { getBooksBySubject } from '../services/api';
import { SubjectBook } from '../types';
import BookCard from '../components/BookCard';

const FEATURED_SUBJECTS = [
  { id: 'fiction', name: 'Fiction', icon: '🎨' },
  { id: 'science', name: 'Science', icon: '🔭' },
  { id: 'history', name: 'History', icon: '🏛️' },
  { id: 'biography', name: 'Biography', icon: '👤' },
  { id: 'fantasy', name: 'Fantasy', icon: '🧙' },
  { id: 'mystery', name: 'Mystery', icon: '🔍' },
];

const SubjectsPage: React.FC = () => {
  const [selectedSubject, setSelectedSubject] = useState(FEATURED_SUBJECTS[0].id);
  const [books, setBooks] = useState<SubjectBook[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSubjectBooks = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getBooksBySubject(selectedSubject);
        setBooks(data.works);
      } catch (err) {
        setError('Failed to load books for this subject.');
      } finally {
        setLoading(false);
      }
    };

    fetchSubjectBooks();
  }, [selectedSubject]);

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      <header className="text-center max-w-2xl mx-auto space-y-4">
        <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Browse by Collection</h1>
        <p className="text-slate-600 text-lg">
          Dive into curated selections from our vast library organized by genre and theme.
        </p>
      </header>

      {/* Subject Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        {FEATURED_SUBJECTS.map((subject) => (
          <button
            key={subject.id}
            onClick={() => setSelectedSubject(subject.id)}
            className={`flex flex-col items-center justify-center p-6 rounded-2xl transition-all border-2 ${
              selectedSubject === subject.id
                ? 'bg-indigo-600 border-indigo-600 text-white shadow-lg shadow-indigo-200'
                : 'bg-white border-slate-100 text-slate-600 hover:border-indigo-200 hover:bg-slate-50'
            }`}
          >
            <span className="text-3xl mb-3">{subject.icon}</span>
            <span className="font-bold text-sm">{subject.name}</span>
          </button>
        ))}
      </div>

      <div className="pt-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-slate-900 capitalize">
            Discover {selectedSubject}
          </h2>
          <div className="h-px bg-slate-200 flex-grow mx-8 hidden sm:block"></div>
          <span className="text-sm font-medium text-slate-400">Showing top 12 results</span>
        </div>

        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="animate-pulse bg-slate-200 h-80 rounded-xl"></div>
            ))}
          </div>
        ) : error ? (
          <div className="bg-red-50 text-red-700 p-8 rounded-2xl text-center border border-red-100">
            {error}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {books.map((book) => (
              <BookCard key={book.key} book={book} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SubjectsPage;
