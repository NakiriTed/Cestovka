import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export function NotFoundPage() {
  const { t, currentLang } = useLanguage();
  const isEn = currentLang === 'en';

  return (
    <main style={{ maxWidth: '750px', margin: '0 auto', padding: 'clamp(5rem, 10vw, 7rem) 1.5rem 4rem', textAlign: 'center' }}>
      <div className="glass" style={{ padding: 'clamp(2rem, 5vw, 3.5rem)', borderRadius: '24px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ fontSize: '4.5rem', fontWeight: 900, color: 'var(--accent-color)', lineHeight: 1, marginBottom: '0.5rem', fontFamily: "'Dela Gothic One', sans-serif" }}>
          404
        </div>
        <div style={{ fontSize: '2.2rem', opacity: 0.25, fontFamily: 'serif', marginBottom: '1rem' }}>
          ⛩️ 迷子
        </div>
        <h1 style={{ fontSize: 'clamp(1.5rem, 4vw, 2.2rem)', marginBottom: '1rem' }}>
          {t('error404.heading', isEn ? 'This gate leads nowhere…' : 'Tato brána Torii nikam nevede…')}
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', maxWidth: '540px', margin: '0 auto 1.5rem', lineHeight: 1.6 }}>
          {t('error404.desc', isEn
            ? "The page you're looking for doesn't exist or has been moved. Perhaps you've taken a wrong turn — but that's okay, East Asia is full of unexpected detours! 🌸"
            : 'Stránka, kterou hledáte, neexistuje nebo byla přesunuta. Možná jste špatně odbočili — ale to nevadí, Asie je plná nečekaných odboček! 🌸')}
        </p>

        <div style={{ display: 'inline-block', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: '12px', padding: '0.6rem 1.2rem', fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>
          {t('error404.kanji', isEn
            ? '迷子 (maigo) — Japanese for "lost child / traveler".'
            : '迷子 (maigo) — japonský výraz pro „ztraceného cestovatele“.')}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn-primary" style={{ textDecoration: 'none' }}>
            <i className="fa-solid fa-house"></i> {t('error404.home', isEn ? 'Back Home' : 'Zpět na úvod')}
          </Link>
          <Link to="/planner" className="btn" style={{ background: 'rgba(255,255,255,0.1)', color: 'var(--text-main)', border: '1px solid var(--glass-border)', textDecoration: 'none' }}>
            <i className="fa-solid fa-route"></i> {t('error404.planner', isEn ? 'Trip Planner' : 'Plánovač zájezdů')}
          </Link>
          <Link to="/contact" className="btn" style={{ background: 'rgba(255,255,255,0.1)', color: 'var(--text-main)', border: '1px solid var(--glass-border)', textDecoration: 'none' }}>
            <i className="fa-solid fa-envelope"></i> {t('error404.contact', isEn ? 'Contact' : 'Kontakt')}
          </Link>
        </div>
      </div>
    </main>
  );
}
