import { useState, useMemo } from 'react';
import menuData from '../data/menu.json';

export function useMenuFilter(initialCategory = 'all') {
  const [category, setCategory] = useState(initialCategory);
  const [search, setSearch]     = useState('');
  const [sort, setSort]         = useState('default');

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    let items = menuData.filter(item => {
      const catOk    = category === 'all' || item.category === category;
      const searchOk = !q || item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q);
      return catOk && searchOk;
    });
    if (sort === 'price-asc')  items = [...items].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') items = [...items].sort((a, b) => b.price - a.price);
    if (sort === 'name-asc')   items = [...items].sort((a, b) => a.name.localeCompare(b.name));
    return items;
  }, [category, search, sort]);

  function reset() {
    setCategory('all');
    setSearch('');
    setSort('default');
  }

  const hasFilters = search.trim() !== '' || category !== 'all';

  return { category, setCategory, search, setSearch, sort, setSort, filtered, reset, hasFilters };
}
