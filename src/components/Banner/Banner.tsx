import { ReactNode } from 'react';
import { images } from '../../assets/images';

function Banner({ title, subtitle, children }: { title: string; subtitle: string; children?: ReactNode }) {
  return (
    <section className="banner" style={{ backgroundImage: `linear-gradient(90deg, rgba(4,22,38,.82), rgba(4,22,38,.35)), url(${images.uyuni})` }}>
      <div className="banner-content">
        <h1>{title}</h1>
        <p>{subtitle}</p>
        {children}
      </div>
    </section>
  );
}

export default Banner;
