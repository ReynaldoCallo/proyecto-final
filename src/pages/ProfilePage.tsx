import FontSizeSelector from '../components/FontSizeSelector/FontSizeSelector';
import LanguageSelector from '../components/LanguageSelector/LanguageSelector';
import ThemeSelector from '../components/ThemeSelector/ThemeSelector';
import { useLanguage } from '../contexts/LanguageContext/LanguageContext';

function ProfilePage() {
  const { t } = useLanguage();
  return (
    <section className="section page narrow">
      <h1>{t('profile')}</h1>
      <p>{t('profileIntro')}</p>
      <div className="profile-panel">
        <label>Idioma<LanguageSelector /></label>
        <label>Tema<ThemeSelector /></label>
        <label>Tamaño de letra<FontSizeSelector /></label>
      </div>
    </section>
  );
}

export default ProfilePage;
