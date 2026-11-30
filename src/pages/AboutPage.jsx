import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export function AboutPage() {
  const { t, currentLang } = useLanguage();
  const isEn = currentLang === 'en';

  const stats = isEn
    ? [
        { icon: 'fa-route', value: '7+', label: 'Curated Author Itineraries' },
        { icon: 'fa-city', value: '16+', label: 'Cities Across Japan & Korea' },
        { icon: 'fa-users', value: '8–12', label: 'Travelers per Small Group' },
        { icon: 'fa-robot', value: '24/7', label: 'AI Tutor & Travel Assistant' }
      ]
    : [
        { icon: 'fa-route', value: '7+', label: 'Autorských itinerářů' },
        { icon: 'fa-city', value: '16+', label: 'Měst v Japonsku a Koreji' },
        { icon: 'fa-users', value: '8–12', label: 'Cestovatelů v malé skupině' },
        { icon: 'fa-robot', value: '24/7', label: 'AI Lektor & Asistent na cestě' }
      ];

  const steps = isEn
    ? [
        { num: '01', title: 'Choose a Trip or Build Your Own with AI', desc: 'Pick one of our tested routes (from the 10-day Korea trip to the 26-day Grand Japan Expedition) or use our Gemini AI Planner to build a custom plan.' },
        { num: '02', title: 'Language & Cultural Preparation', desc: 'Before departure, practice essential Japanese and Korean phrases with our interactive 3D flashcards, audio pronunciation, and AI quiz.' },
        { num: '03', title: 'Stress-Free Travel in a Small Group', desc: 'We handle flights, verified 3–4* hotels, Shinkansen/KTX bullet trains, and complex subway transfers so you can focus purely on the experience.' },
        { num: '04', title: 'Community & Shared Memories', desc: 'Meet travel buddies in our community forum, share photos in the gallery, and review the places you visited.' }
      ]
    : [
        { num: '01', title: 'Výběr trasy nebo sestavení na míru s AI', desc: 'Vyberete si některou z našich prověřených tras (od 10denní Koreje až po 26denní velkou expedici Japonskem) nebo si v AI Plánovači nakombinujete vlastní města.' },
        { num: '02', title: 'Jazyková a kulturní příprava před odletem', desc: 'Ještě před cestou si můžete zdarma natrénovat základní japonské a korejské fráze, písmo Hiragana/Katakana/Hangul i výslovnost s naším AI lektorem.' },
        { num: '03', title: 'Cestování bez stresu v malé skupině', desc: 'Postaráme se o letenky, ověřené 3–4* hotely, jízdenky na rychlovlaky Šinkansen/KTX i orientaci v tokijském a soulském metru.' },
        { num: '04', title: 'Komunita, fórum a sdílené zážitky', desc: 'V našem cestovatelském fóru najdete parťáka do dvoulůžkového pokoje, sdílíte fotky v galerii a hodnotíte navštívená místa.' }
      ];

  return (
    <main className="about-wrap" style={{ maxWidth: '1050px', margin: '0 auto', padding: 'clamp(4.5rem, 8vw, 6rem) clamp(0.85rem, 3vw, 2rem) 3rem' }}>
      {/* Hero Bio Card */}
      <div className="glass" style={{ padding: 'clamp(1.5rem, 4vw, 3rem)', borderRadius: '24px', marginBottom: '2rem' }}>
        <span className="phrase-category-tag" style={{ position: 'static', display: 'inline-block', marginBottom: '0.8rem' }}>
          <i className="fa-solid fa-torii-gate"></i> {isEn ? 'Project Story & Philosophy' : 'Příběh projektu & Filozofie'}
        </span>
        <h1 style={{ fontSize: 'clamp(1.8rem, 5vw, 2.6rem)', marginBottom: '1.2rem' }}>
          {t('about.title', 'O mně — Tedův východní svět')}
        </h1>
        <p style={{ lineHeight: '1.8', fontSize: '1.08rem', color: 'var(--text-main)' }}>
          {t('about.bio', 'Ahoj! Jmenuji se Tadeáš (Ted). Asijská kultura, gastronomie a cestování po Japonsku a Jižní Koreji mě naprosto pohltily.')}
        </p>
        <p style={{ lineHeight: '1.8', fontSize: '1.05rem', color: 'var(--text-muted)', marginTop: '1rem' }}>
          {t('about.travelDesc', 'Založil jsem projekt Tedův východní svět, abych pomohl lidem objevovat tyto nádherné země bez obav z jazykové bariéry.')}
        </p>
        <p style={{ lineHeight: '1.8', fontSize: '1.05rem', color: 'var(--text-muted)', marginTop: '1rem' }}>
          {isEn
            ? 'Many travelers dream of seeing Mount Fuji, walking through the thousands of red Torii gates in Kyoto, or tasting authentic street food in Seoul and Osaka — yet worry about the complex subway systems, unfamiliar scripts, or rigid big-bus tours. Our platform combines personal small-group expeditions with modern interactive tools: an AI itinerary builder, interactive route maps, and a built-in language tutor.'
            : 'Spousta lidí sní o tom, že uvidí horu Fudži, projde se tisíci rumělkovými branami v Kjótu nebo ochutná pravý pouliční street food v Ósace a Soulu — ale odrazuje je složitá doprava, neznámé písmo nebo neosobní masové zájezdy s padesátičlennou skupinou. Proto jsem spojil osobní výpravy v malých skupinkách (8–12 lidí) s moderní webovou platformou, která vás na cestu kompletně připraví.'}
        </p>

        {/* Stats Row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 200px), 1fr))', gap: '1.2rem', marginTop: '2rem' }}>
          {stats.map((st, idx) => (
            <div key={idx} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--glass-border)', borderRadius: '16px', padding: '1.2rem', textAlign: 'center' }}>
              <i className={`fa-solid ${st.icon}`} style={{ color: 'var(--accent-color)', fontSize: '1.6rem', marginBottom: '0.5rem' }}></i>
              <div style={{ fontSize: '1.8rem', fontWeight: 900, color: 'var(--text-main)' }}>{st.value}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{st.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* How Our Expeditions Work */}
      <div className="glass" style={{ padding: 'clamp(1.5rem, 4vw, 2.5rem)', borderRadius: '24px', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: 'clamp(1.4rem, 4vw, 2rem)', marginBottom: '1.5rem', color: 'var(--accent-color)' }}>
          <i className="fa-solid fa-compass"></i> {isEn ? 'How Traveling With Us Works' : 'Jak probíhá cesta s námi'}
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 220px), 1fr))', gap: '1.2rem' }}>
          {steps.map((s, idx) => (
            <div key={idx} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', borderRadius: '16px', padding: '1.3rem', position: 'relative' }}>
              <div style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--accent-color)', marginBottom: '0.4rem' }}>
                {isEn ? `STEP ${s.num}` : `KROK ${s.num}`}
              </div>
              <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{s.title}</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.6 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Banner */}
      <div className="glass" style={{ padding: '2rem', borderRadius: '24px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '0.6rem' }}>
          {isEn ? 'Ready for Your East Asian Adventure?' : 'Jste připraveni vyrazit do Asie?'}
        </h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.98rem' }}>
          {isEn ? 'Explore our upcoming departures or message us with any questions.' : 'Prohlédněte si aktuální vypsané termíny nebo mi napište, pokud se chcete na cokoliv zeptat.'}
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/planner" className="btn btn-primary" style={{ textDecoration: 'none' }}>
            <i className="fa-solid fa-calendar-check"></i> {isEn ? 'Explore Trips' : 'Zobrazit zájezdy'}
          </Link>
          <Link to="/contact" className="btn" style={{ background: 'rgba(255,255,255,0.1)', color: 'var(--text-main)', border: '1px solid var(--glass-border)', textDecoration: 'none' }}>
            <i className="fa-solid fa-paper-plane"></i> {isEn ? 'Contact Ted' : 'Napsat Tedovi'}
          </Link>
        </div>
      </div>
    </main>
  );
}
