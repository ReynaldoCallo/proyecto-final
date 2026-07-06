import { useCallback, useMemo, useState } from 'react';
import CardLugar from '../components/CardLugar/CardLugar';
import Pagination from '../components/Pagination/Pagination';
import SearchBar from '../components/SearchBar/SearchBar';
import { useLanguage } from '../contexts/LanguageContext/LanguageContext';
import { lugares } from '../data/tourismData';
import { useSearch } from '../hooks/useSearch';

function LugaresPage() {
  const { t } = useLanguage();
  const selector = useCallback((item: (typeof lugares)[number]) => `${item.nombre} ${item.categoria} ${item.ubicacion}`, []);
  const { query, setQuery, filtered } = useSearch(lugares, selector);
  const [page, setPage] = useState(1);
  const perPage = 4;
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const visible = useMemo(() => filtered.slice((page - 1) * perPage, page * perPage), [filtered, page]);

  return (
    <section className="section page">
      <div className="section-header">
        <h1>{t('places')}</h1>
        <SearchBar value={query} placeholder={t('search')} onChange={(value) => { setQuery(value); setPage(1); }} />
      </div>
      <div className="grid cards-grid">{visible.map((lugar) => <CardLugar key={lugar.id} lugar={lugar} />)}</div>
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </section>
  );
}

export default LugaresPage;
