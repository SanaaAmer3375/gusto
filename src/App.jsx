import { useState } from 'react';
import Navbar from './components/Navbar';
import BackToTop from './components/BackToTop';
import HomePage from './pages/HomePage';
import MenuPage from './pages/MenuPage';

export default function App() {
  const [page, setPage] = useState('home');
  const [activeCategory, setActiveCategory] = useState('all');

  function navigate(target, category = 'all') {
  window.scrollTo({ top: 0, behavior: 'instant' });
  setActiveCategory(category);
  setPage(target);
  }

  return (
    <>
      <Navbar currentPage={page} onNavigate={navigate} />
      {page === 'home' ? (
        <HomePage key="home" onNavigate={navigate} />
      ) : (
        <MenuPage key={`menu-${activeCategory}`} initialCategory={activeCategory} onNavigate={navigate} />
      )}
      <BackToTop />
    </>
  );
}
