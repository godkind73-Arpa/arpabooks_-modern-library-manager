
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getWorkDetails, getCoverUrl } from '../services/api';
import { WorkDetails } from '../types';

const BookDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [details, setDetails] = useState<WorkDetails | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    const fetchDetails = async () => {
      setLoading(true);
      try {
        const data = await getWorkDetails(id);
        setDetails(data);
      } catch (err) {
        setError('Failed to load book details. It might be missing from the Open Library database.');
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  const getDescription = () => {
    if (!details?.description) return 'No description available for this work.';
    if (typeof details.description === 'string') return details.description;
    return details.description.value;
  };

  const handleBack = () => {
    navigate(-1);
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        <p className="mt-4 text-slate-500">Retrieving manuscript details...</p>
      </div>
    );
  }

  if (error || !details) {
    return (
      <div className="max-w-2xl mx-auto text-center py-20">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Error loading record</h2>
        <p className="text-slate-600 mb-8">{error || 'Record not found.'}</p>
        <button
          onClick={handleBack}
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg font-medium"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="animate-in slide-in-from-bottom-4 duration-500">
      <button
        onClick={handleBack}
        className="group flex items-center gap-2 text-slate-500 hover:text-indigo-600 font-medium mb-8 transition-colors"
      >
        <svg className="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to Results
      </button>

      <div className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="flex flex-col lg:flex-row">
          {/* Cover Section */}
          <div className="lg:w-1/3 bg-slate-50 p-8 flex justify-center items-center">
            <div className="w-full max-w-sm aspect-[2/3] shadow-2xl rounded-lg overflow-hidden border border-slate-200 bg-white">
              <img
                src={getCoverUrl(details.covers?.[0], 'L')}
                alt={details.title}
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          {/* Details Section */}
          <div className="lg:w-2/3 p-8 lg:p-12 space-y-8">
            <div>
              <h1 className="text-3xl lg:text-4xl font-extrabold text-slate-900 leading-tight mb-4">
                {details.title}
              </h1>
              <div className="flex flex-wrap gap-2 mb-6">
                {details.subjects?.slice(0, 8).map((subject) => (
                  <span key={subject} className="px-3 py-1 bg-indigo-50 text-indigo-600 text-xs font-semibold rounded-full border border-indigo-100">
                    {subject}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 py-8 border-y border-slate-100">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">First Published</p>
                <p className="text-slate-900 font-medium">{details.first_publish_date || 'Unknown'}</p>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">ID</p>
                <p className="text-slate-900 font-medium">{id}</p>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Availability</p>
                <p className="text-emerald-600 font-medium">Public Archive</p>
              </div>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl font-bold text-slate-900">Summary</h2>
              <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed max-h-80 overflow-y-auto pr-4 scrollbar-thin scrollbar-thumb-slate-200">
                {getDescription()}
              </div>
            </div>

            {details.subjects && details.subjects.length > 0 && (
              <div className="space-y-4 pt-4">
                <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-2">Full Metadata (Subjects)</h2>
                <div className="flex flex-wrap gap-2">
                  {details.subjects.map((subject) => (
                    <span key={subject} className="text-xs text-slate-500 bg-slate-50 px-2 py-1 rounded border border-slate-100">
                      {subject}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetailsPage;
