import CardLugar from '../components/CardLugar/CardLugar';
import ImageGallery from '../components/ImageGallery/ImageGallery';
import { useLanguage } from '../contexts/LanguageContext/LanguageContext';
import { lugares } from '../data/tourismData';

function GalleryPage() {
  const { t } = useLanguage();
  return (
    <section className="section page">
      <h1>{t('gallery')}</h1>
      <ImageGallery />
      <div className="grid cards-grid">{lugares.map((lugar) => <CardLugar key={lugar.id} lugar={lugar} />)}</div>
    </section>
  );
}

export default GalleryPage;
