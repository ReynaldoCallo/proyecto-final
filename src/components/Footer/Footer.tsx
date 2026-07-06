import { FaFacebook, FaInstagram, FaMapMarkedAlt, FaWhatsapp } from 'react-icons/fa';
import { useLanguage } from '../../contexts/LanguageContext/LanguageContext';

function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="footer">
      <div>
        <strong>{t('appName')}</strong>
        <p>{t('projectText')}</p>
      </div>
      <div className="footer-icons">
        <FaFacebook />
        <FaInstagram />
        <FaWhatsapp />
        <FaMapMarkedAlt />
      </div>
    </footer>
  );
}

export default Footer;
