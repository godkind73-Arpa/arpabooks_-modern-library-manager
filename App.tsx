
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import BookListPage from './pages/BookListPage';
import BookDetailsPage from './pages/BookDetailsPage';
import SubjectsPage from './pages/SubjectsPage';

const App: React.FC = () => {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          {/* Redirect root to /books */}
          <Route path="/" element={<Navigate to="/books" replace />} />
          
          <Route path="/books" element={<BookListPage />} />
          <Route path="/book/:id" element={<BookDetailsPage />} />
          <Route path="/subjects" element={<SubjectsPage />} />
          
          {/* Fallback for undefined routes */}
          <Route path="*" element={<Navigate to="/books" replace />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
