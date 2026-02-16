
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Book, SubjectBook } from '../types';
import { getCoverUrl } from '../services/api';

interface BookCardProps {
  book: Book | SubjectBook;
}

const BookCard: React.FC<BookCardProps> = ({ book }) => {
  const navigate = useNavigate();

  // Normalize data between search and subject API results
  const title = book.title;
  const authors = 'author_name' in book 
    ? book.author_name?.join(', ') 
    : 'authors' in book 
      ? book.authors?.map(a => a.name).join(', ') 
      : 'Unknown Author';
  const year = book.first_publish_year || 'N/A';
  const coverId = 'cover_i' in book ? book.cover_i : 'cover_id' in book ? book.cover_id : undefined;
  
  // Extract work ID from key "/works/OL45883W"
  const workId = book.key.split('/').pop() || '';

  const handleViewDetails = () => {
    navigate(`/book/${workId}`);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden group hover:shadow-md transition-all flex flex-col">
      <div className="aspect-[2/3] overflow-hidden bg-slate-100 relative">
        <img
          src={getCoverUrl(coverId, 'M')}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-slate-900 font-semibold text-sm line-clamp-2 mb-1 min-h-[2.5rem]" title={title}>
          {title}
        </h3>
        <p className="text-slate-500 text-xs mb-1 line-clamp-1">
          {authors}
        </p>
        <p className="text-slate-400 text-xs mb-4">
          Published: {year}
        </p>
        <button
          onClick={handleViewDetails}
          className="mt-auto w-full py-2 px-4 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-medium hover:bg-indigo-100 transition-colors focus:ring-2 focus:ring-indigo-200"
        >
          View Details
        </button>
      </div>
    </div>
  );
};

export default BookCard;
