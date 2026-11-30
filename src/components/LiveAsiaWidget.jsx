import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

export function LiveAsiaWidget() {
  const { currentLang } = useLanguage();
  const isEn = currentLang === 'en';

  const [now, setNow] = useState(new Date());
  const [weather, setWeather] = useState({
    tokyo: { temp: 18, code: 1 },
    seoul: { temp: 16, code: 0 }
  });

  // Currency converter state (mid-market rate matching Google Finance)
  const [rates, setRates] = useState({ JPY: 7.13059, KRW: 59.424 }); // 1 CZK -> JPY / KRW
  const [czkAmount, setCzkAmount] = useState('1000');
  const [targetCurrency, setTargetCurrency] = useState('JPY');

  // Update clock every 15 seconds
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(timer);
  }, []);

  // Fetch live weather (Open-Meteo free API) & live mid-market exchange rates (matching Google Finance)
  useEffect(() => {
    let isMounted = true;

    async function fetchLiveInfo() {
      try {
        const [tokyoRes, seoulRes, rateRes, backupRateRes] = await Promise.allSettled([
          fetch('https://api.open-meteo.com/v1/forecast?latitude=35.6762&longitude=139.6503&current_weather=true'),
          fetch('https://api.open-meteo.com/v1/forecast?latitude=37.5665&longitude=126.9780&current_weather=true'),
          fetch('https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/czk.json'),
          fetch('https://open.er-api.com/v6/latest/CZK')
        ]);

        if (!isMounted) return;

        if (tokyoRes.status === 'fulfilled' && tokyoRes.value.ok) {
          const data = await tokyoRes.value.json();
          if (data?.current_weather) {
            setWeather(prev => ({
              ...prev,
              tokyo: {
                temp: Math.round(data.current_weather.temperature),
                code: data.current_weather.weathercode
              }
            }));
          }
        }

        if (seoulRes.status === 'fulfilled' && seoulRes.value.ok) {
          const data = await seoulRes.value.json();
          if (data?.current_weather) {
            setWeather(prev => ({
              ...prev,
              seoul: {
                temp: Math.round(data.current_weather.temperature),
                code: data.current_weather.weathercode
              }
            }));
          }
        }

        if (rateRes.status === 'fulfilled' && rateRes.value.ok) {
          const data = await rateRes.value.json();
          if (data?.czk?.jpy && data?.czk?.krw) {
            setRates({
              JPY: data.czk.jpy,
              KRW: data.czk.krw
            });
            return;
          }
        }

        if (backupRateRes.status === 'fulfilled' && backupRateRes.value.ok) {
          const data = await backupRateRes.value.json();
          if (data?.rates?.JPY && data?.rates?.KRW) {
            setRates({
              JPY: data.rates.JPY,
              KRW: data.rates.KRW
            });
          }
        }
      } catch {
        // Fallback values remain active offline
      }
    }

    fetchLiveInfo();
    return () => { isMounted = false; };
  }, []);

  const formatTimeInZone = (timeZone) => {
    try {
      return new Intl.DateTimeFormat(isEn ? 'en-GB' : 'cs-CZ', {
        timeZone,
        hour: '2-digit',
        minute: '2-digit'
      }).format(now);
    } catch {
      return '12:00';
    }
  };

  const getWeatherIcon = (code) => {
    if (code === 0) return 'fa-sun';
    if (code <= 3) return 'fa-cloud-sun';
    if (code <= 67) return 'fa-cloud-rain';
    if (code <= 77) return 'fa-snowflake';
    return 'fa-cloud';
  };

  const numericCzk = parseFloat(czkAmount) || 0;
  const convertedValue = targetCurrency === 'JPY'
    ? numericCzk * rates.JPY
    : numericCzk * rates.KRW;

  const formattedConverted = convertedValue.toLocaleString(isEn ? 'en-US' : 'cs-CZ', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  const oneHundredJpyInCzk = (100 / rates.JPY).toFixed(2);
  const oneThousandKrwInCzk = (1000 / rates.KRW).toFixed(2);

  return (
    <section style={{ maxWidth: '1200px', margin: '0 auto 2.5rem', padding: '0 clamp(0.75rem, 3vw, 2rem)' }}>
      <div
        className="glass"
        style={{
          padding: 'clamp(1.2rem, 3vw, 1.8rem)',
          borderRadius: '22px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          gap: '1.5rem',
          alignItems: 'center'
        }}
      >
        {/* Live Clocks & Weather in Tokyo and Seoul */}
        <div>
          <div style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--accent-color)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <i className="fa-solid fa-satellite-dish"></i>
            {isEn ? 'Live Time & Weather in Asia' : 'Živý čas a počasí v destinacích'}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '0.8rem' }}>
            <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--glass-border)', borderRadius: '14px', padding: '0.85rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>🇯🇵 {isEn ? 'Tokyo (JST)' : 'Tokio (JST)'}</div>
                <div style={{ fontSize: '1.35rem', fontWeight: 800 }}>{formatTimeInZone('Asia/Tokyo')}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <i className={`fa-solid ${getWeatherIcon(weather.tokyo.code)}`} style={{ color: '#f1c40f', fontSize: '1.2rem' }}></i>
                <div style={{ fontSize: '0.95rem', fontWeight: 700 }}>{weather.tokyo.temp}°C</div>
              </div>
            </div>

            <div style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--glass-border)', borderRadius: '14px', padding: '0.85rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', fontWeight: 600 }}>🇰🇷 {isEn ? 'Seoul (KST)' : 'Soul (KST)'}</div>
                <div style={{ fontSize: '1.35rem', fontWeight: 800 }}>{formatTimeInZone('Asia/Seoul')}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <i className={`fa-solid ${getWeatherIcon(weather.seoul.code)}`} style={{ color: '#f1c40f', fontSize: '1.2rem' }}></i>
                <div style={{ fontSize: '0.95rem', fontWeight: 700 }}>{weather.seoul.temp}°C</div>
              </div>
            </div>
          </div>
        </div>

        {/* Live Currency Converter */}
        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', borderRadius: '16px', padding: '1rem 1.2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '0.7rem' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--accent-color)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <i className="fa-solid fa-coins"></i>
              {isEn ? 'Travel Currency Calculator (Google Mid-Market Rate)' : 'Cestovatelská kalkulačka měn (středový kurz Google)'}
            </span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              1 CZK = {rates.JPY.toFixed(2)} JPY &bull; 100 JPY ≈ {oneHundredJpyInCzk} Kč &bull; 1 000 KRW ≈ {oneThousandKrwInCzk} Kč
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative', flex: '1 1 110px' }}>
              <input
                type="number"
                min="0"
                aria-label={isEn ? 'Amount in CZK' : 'Částka v Kč'}
                value={czkAmount}
                onChange={e => setCzkAmount(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.6rem 2.6rem 0.6rem 0.8rem',
                  borderRadius: '10px',
                  border: '1px solid var(--glass-border)',
                  background: 'rgba(0,0,0,0.25)',
                  color: 'var(--text-main)',
                  fontWeight: 700,
                  fontSize: '0.95rem'
                }}
              />
              <span style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                CZK
              </span>
            </div>

            <i className="fa-solid fa-right-left" style={{ color: 'var(--accent-color)', fontSize: '0.9rem' }}></i>

            <div style={{ flex: '1 1 150px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(217, 4, 41, 0.12)', border: '1px solid rgba(217, 4, 41, 0.35)', borderRadius: '10px', padding: '0.45rem 0.75rem' }}>
              <strong style={{ fontSize: '1.05rem', color: 'var(--text-main)' }}>
                {formattedConverted}
              </strong>
              <div style={{ display: 'flex', gap: '4px' }}>
                <button
                  type="button"
                  onClick={() => setTargetCurrency('JPY')}
                  style={{
                    padding: '3px 8px',
                    borderRadius: '6px',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    background: targetCurrency === 'JPY' ? 'var(--accent-color)' : 'rgba(255,255,255,0.08)',
                    color: '#fff'
                  }}
                >
                  ¥ JPY
                </button>
                <button
                  type="button"
                  onClick={() => setTargetCurrency('KRW')}
                  style={{
                    padding: '3px 8px',
                    borderRadius: '6px',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    background: targetCurrency === 'KRW' ? 'var(--accent-color)' : 'rgba(255,255,255,0.08)',
                    color: '#fff'
                  }}
                >
                  ₩ KRW
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
