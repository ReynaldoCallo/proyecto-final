import { Link } from 'react-router-dom';
import { FaRoute, FaSmile, FaUsers, FaWifi } from 'react-icons/fa';
import Banner from '../components/Banner/Banner';
import Button from '../components/Button/Button';
import CardLugar from '../components/CardLugar/CardLugar';
import Hero from '../components/Hero/Hero';
import ImageGallery from '../components/ImageGallery/ImageGallery';
import Loader from '../components/Loader/Loader';
import { useLanguage } from '../contexts/LanguageContext/LanguageContext';
import { lugares } from '../data/tourismData';
import { useWeather } from '../hooks/useWeather';

function HomePage() {
  const { t } = useLanguage();
  const { weather, loading, error } = useWeather('Potosi,BO');
  const featured = lugares.filter((lugar) => lugar.destacado).slice(0, 4);

  return (
    <>
      <Banner title={t('heroTitle')} subtitle={t('heroText')}>
        <Link to="/lugares"><Button>{t('explore')}</Button></Link>
      </Banner>
      <Hero title={t('infoTitle')} text={t('infoText')} />
      <section className="section">
        <div className="section-header">
          <h2>{t('featured')}</h2>
          <Link to="/lugares"><Button variant="secondary">{t('explore')}</Button></Link>
        </div>
        <div className="grid cards-grid">{featured.map((lugar) => <CardLugar key={lugar.id} lugar={lugar} />)}</div>
      </section>
      <section className="section split">
        <ImageGallery />
        <div className="info-block">
          <h2>{t('weather')}</h2>
          {loading && <Loader />}
          {!loading && weather && (
            <div className="weather-box">
              {weather.icon && <img src={weather.icon} alt={weather.description} />}
              <strong>{weather.city}</strong>
              <span>{weather.description}</span>
              <p>{t('temperature')}: {weather.temperature} C</p>
              <p>{t('humidity')}: {weather.humidity}%</p>
              <p>{t('wind')}: {weather.wind} m/s</p>
            </div>
          )}
          {!loading && error && <p className="notice">{t('apiNotice')}</p>}
        </div>
      </section>
      <section className="stats">
        <div><FaUsers /><strong>220K</strong><span>{t('statsVisitors')}</span></div>
        <div><FaRoute /><strong>48</strong><span>{t('statsRoutes')}</span></div>
        <div><FaWifi /><strong>135</strong><span>{t('statsServices')}</span></div>
        <div><FaSmile /><strong>94%</strong><span>{t('statsSatisfaction')}</span></div>
      </section>
    </>
  );
}

export default HomePage;
