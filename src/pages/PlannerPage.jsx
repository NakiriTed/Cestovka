import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useData } from '../context/DataContext';
import { useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { db, collection, addDoc } from '../firebase';
import { TripReviews } from '../components/TripReviews';

export function PlannerPage() {
  const { t, currentLang } = useLanguage();
  const isEn = currentLang === 'en';
  const { itineraries, addItinerary, deleteItinerary, resolveImage, getMediaKey } = useData();

  const EN_PLANS = {
    'jp-gold': {
      title: 'Golden Route of Japan (14 days)',
      desc: 'Tokyo, Kyoto, Osaka, Mt. Fuji, and Nara. The most popular route for your first visit to Japan.',
      duration: '14 days',
      country: 'Japan 🇯🇵',
      tag: 'for beginners',
      included: [
        'Round-trip flights Prague – Tokyo – Prague (economy)',
        'Accommodation in 3–4* hotels (13 nights)',
        'Daily breakfast included',
        'Experienced tour guide throughout the trip',
        'Shinkansen bullet train Tokyo – Kyoto',
        'Admission to Mt. Fuji area, Himeji Castle & Senso-ji Temple'
      ],
      notIncluded: [
        'Lunches and dinners',
        'Personal expenses and souvenirs',
        'Travel insurance',
        'Visas (visa-free entry for EU/CZ citizens)'
      ],
      days: [
        { day: 'Day 1', title: 'Departure from Prague/Vienna', desc: 'Airport meeting, check-in, and flight to Tokyo.' },
        { day: 'Day 2', title: 'Arrival in Tokyo & Shibuya', desc: 'Hotel check-in and the famous Shibuya Crossing.' },
        { day: 'Day 3', title: 'Historic & Modern Tokyo', desc: 'Senso-ji Temple, Akihabara, and views from Tokyo Tower.' },
        { day: 'Day 4', title: 'Day Trip to Mt. Fuji (Kawaguchiko)', desc: 'Lake Kawaguchiko and Chureito Pagoda.' },
        { day: 'Day 5–8', title: 'Kyoto & Temples', desc: 'Shinkansen to Kyoto. Golden Pavilion and Fushimi Inari.' },
        { day: 'Day 9–11', title: 'Nara & Culinary Osaka', desc: 'Friendly deer in Nara and Dotonbori food district in Osaka.' },
        { day: 'Day 12–13', title: 'Hiroshima & Miyajima Island', desc: 'Peace Memorial Park and the floating Torii gate.' },
        { day: 'Day 14', title: 'Return Home', desc: 'Last souvenir shopping and flight back home.' }
      ]
    },
    'kr-seoul': {
      title: 'Korean Metropolis & History (10 days)',
      desc: 'Seoul, Busan, historic Gyeongju, and Jeju Island. A blend of royal history, K-pop, and gastronomy.',
      duration: '10 days',
      country: 'South Korea 🇰🇷',
      tag: 'sightseeing',
      included: [
        'Round-trip flights Prague – Seoul – Prague (economy)',
        'Accommodation in 3–4* hotels (9 nights)',
        'Daily breakfast included',
        'Experienced tour guide throughout the trip',
        'KTX high-speed train Seoul – Busan',
        'Admission to Gyeongbokgung Palace'
      ],
      notIncluded: [
        'Lunches and dinners',
        'Personal expenses and souvenirs',
        'Travel insurance',
        'Optional Hanbok rental'
      ],
      days: [
        { day: 'Day 1', title: 'Departure from Prague', desc: 'Check-in and flight to Seoul.' },
        { day: 'Day 2', title: 'Arrival in Seoul & Myeongdong', desc: 'Evening walk through the Myeongdong street-food district.' },
        { day: 'Day 3', title: 'Gyeongbokgung Royal Palace', desc: 'Visiting the royal palace in traditional Hanbok attire.' },
        { day: 'Day 4–6', title: 'KTX High-Speed Train to Busan', desc: 'Haeundae Beach and colorful Gamcheon Culture Village.' },
        { day: 'Day 7–9', title: 'Jeju Island', desc: 'Flight to the volcanic island of Jeju.' },
        { day: 'Day 10', title: 'Return Home', desc: 'Flight from Seoul back to Prague.' }
      ]
    },
    'jp-anime': {
      title: 'Akihabara & Pop-Culture (12 days)',
      desc: 'Anime, Pokémon, arcades in Akihabara, and Universal Studios theme park in Osaka.',
      duration: '12 days',
      country: 'Japan 🇯🇵',
      tag: 'entertainment',
      included: [
        'Round-trip flights Prague – Tokyo – Prague (economy)',
        'Accommodation in 3–4* hotels (11 nights)',
        'Daily breakfast included',
        'Experienced tour guide throughout the trip',
        'Admission to Pokémon Center Tokyo',
        'Admission to Universal Studios Japan in Osaka'
      ],
      notIncluded: [
        'Lunches and dinners',
        'Arcade game tokens',
        'Personal expenses and souvenirs',
        'Travel insurance'
      ],
      days: [
        { day: 'Day 1–4', title: 'Tokyo Pop-Culture Paradise', desc: 'Akihabara, Pokémon Center, Ghibli Museum, Harajuku.' },
        { day: 'Day 5–8', title: 'Kyoto & Nintendo World', desc: 'Historic Kyoto and trip to Super Nintendo World.' },
        { day: 'Day 9–11', title: 'Osaka Universal Studios', desc: 'Full day of fun at Universal Studios Japan.' },
        { day: 'Day 12', title: 'Return Flight', desc: 'Flight back home.' }
      ]
    },
    'jp-kr-xmas': {
      title: 'Christmas Japan & South Korea (16 days)',
      desc: 'Experience a magical Christmas in Kyoto, New Year’s Eve in neon Tokyo, and welcome the New Year in Seoul.',
      duration: '16 days',
      country: 'Japan 🇯🇵 & South Korea 🇰🇷',
      tag: 'sightseeing',
      included: [
        'Flights Prague – Seoul – Osaka / Tokyo – Seoul – Prague',
        'Accommodation in 3–4* hotels (14 nights)',
        'Daily breakfast included',
        'Experienced tour guide throughout the trip',
        'Shinkansen bullet train transfers (Osaka – Kyoto – Tokyo)',
        'New Year’s Eve program in Tokyo and New Year tour in Seoul'
      ],
      notIncluded: [
        'Lunches and dinners',
        'Personal expenses and souvenirs',
        'Travel insurance'
      ],
      days: [
        { day: 'Day 1 (Dec 20)', title: 'Departure from Prague', desc: 'Meeting at Prague Airport, check-in, and flight to Asia.' },
        { day: 'Day 2 (Dec 21)', title: 'Arrival in Seoul & Flight to Osaka', desc: 'Landing at Incheon Airport in Seoul and connecting flight to Osaka, hotel check-in.' },
        { day: 'Day 3 (Dec 22)', title: 'Osaka – Castle & Dotonbori', desc: 'Osaka Castle tour, Shinsekai district, and evening street food in Dotonbori.' },
        { day: 'Day 4 (Dec 23)', title: 'Osaka – Modern Metropolis', desc: 'Umeda Sky Building, Kuromon Market, and Christmas lights in Osaka.' },
        { day: 'Day 5 (Dec 24)', title: 'Transfer Osaka → Kyoto (Christmas Eve)', desc: 'Morning ride to Kyoto, stroll through historic Gion, and Christmas Eve dinner.' },
        { day: 'Day 6 (Dec 25)', title: 'Kyoto – Fushimi Inari & Kiyomizu-dera', desc: 'Thousands of red torii gates at Fushimi Inari and historic Kiyomizu-dera Temple.' },
        { day: 'Day 7 (Dec 26)', title: 'Kyoto – Arashiyama & Golden Pavilion', desc: 'Arashiyama Bamboo Grove and the iconic Golden Pavilion Kinkaku-ji.' },
        { day: 'Day 8 (Dec 27)', title: 'Shinkansen Kyoto → Tokyo', desc: 'High-speed Shinkansen train to Tokyo, evening walk in Shinjuku.' },
        { day: 'Day 9 (Dec 28)', title: 'Tokyo – Asakusa & Akihabara', desc: 'Senso-ji Temple in Asakusa, Sumida Park, and Akihabara electric town.' },
        { day: 'Day 10 (Dec 29)', title: 'Tokyo – Shibuya & Harajuku', desc: 'Meiji Shrine, Harajuku fashion streets, and the famous Shibuya Crossing.' },
        { day: 'Day 11 (Dec 30)', title: 'Tokyo – Odaiba & Tokyo Tower', desc: 'Futuristic Odaiba island, Tsukiji market, and night view from Tokyo Tower.' },
        { day: 'Day 12 (Dec 31)', title: 'New Year’s Eve in Tokyo', desc: 'Shopping and traditional Japanese New Year celebrations (Hatsumode).' },
        { day: 'Day 13 (Jan 1)', title: 'Flight Tokyo → Seoul', desc: 'New Year’s Day flight from Tokyo to South Korea’s capital Seoul.' },
        { day: 'Day 14 (Jan 2)', title: 'Seoul – Royal Palaces & Bukchon', desc: 'Gyeongbokgung Palace, Bukchon Hanok Village, and Insadong.' },
        { day: 'Day 15 (Jan 3)', title: 'Seoul – N Seoul Tower & Myeongdong', desc: 'Namsan Tower views, Myeongdong street food, and Korean BBQ.' },
        { day: 'Day 16 (Jan 4)', title: 'Return Flight from Seoul', desc: 'Transfer to Incheon Airport and flight back to Prague.' }
      ]
    },
    'jp-summer-gym': {
      title: 'Summer Japan: Tokyo to Hiroshima + Fitness & Onsens (17 days)',
      desc: 'Active summer journey across Japan: Tokyo, Mt. Fuji, Kyoto, Nara, Osaka, and Hiroshima with workouts in Japanese gyms.',
      duration: '17 days',
      country: 'Japan 🇯🇵',
      tag: 'adrenaline',
      included: [
        'Flights Prague – Tokyo / Hiroshima – Prague',
        'Accommodation in 3–4* hotels with gym or onsen access (15 nights)',
        'Daily breakfast included',
        'Experienced tour guide throughout the trip',
        'Shinkansen bullet train transfers along the entire route',
        'Admission to selected temples and landmarks'
      ],
      notIncluded: [
        'Lunches and dinners',
        'Day passes to premium gyms (Gold’s Gym Tokyo, etc.)',
        'Personal expenses and travel insurance'
      ],
      days: [
        { day: 'Day 1 (Aug 27)', title: 'Departure from Prague', desc: 'Meeting at Prague Airport and flight to Tokyo.' },
        { day: 'Day 2 (Aug 28)', title: 'Arrival in Tokyo', desc: 'Arrival in Tokyo, hotel check-in, and evening stroll.' },
        { day: 'Day 3 (Aug 29)', title: 'Tokyo – Shibuya & Harajuku', desc: 'Shibuya Crossing, Meiji Shrine, Harajuku, and optional local gym workout.' },
        { day: 'Day 4 (Aug 30)', title: 'Tokyo – Asakusa & Akihabara', desc: 'Historic Senso-ji Temple, Tokyo Skytree, and Akihabara district.' },
        { day: 'Day 5 (Aug 31)', title: 'Tokyo – Shinjuku & Tsukiji', desc: 'Tsukiji Fish Market, Shinjuku Gyoen gardens, and neon Shinjuku.' },
        { day: 'Day 6 (Sep 1)', title: 'Tokyo – Odaiba & Roppongi', desc: 'Odaiba island, teamLab Planets, and evening Roppongi view.' },
        { day: 'Day 7 (Sep 2)', title: 'Transfer Tokyo → Mt. Fuji', desc: 'Travel to Lake Kawaguchiko beneath Mt. Fuji and relax in a traditional onsen.' },
        { day: 'Day 8 (Sep 3)', title: 'Mt. Fuji & Chureito Pagoda', desc: 'Hike up to Chureito Pagoda and panoramic views of sacred Mt. Fuji.' },
        { day: 'Day 9 (Sep 4)', title: 'Transfer Mt. Fuji → Kyoto', desc: 'Shinkansen ride to Kyoto and evening walk through Gion.' },
        { day: 'Day 10 (Sep 5)', title: 'Kyoto – Temples & Bamboo Grove', desc: 'Fushimi Inari, Golden Pavilion, and Arashiyama Bamboo Grove.' },
        { day: 'Day 11 (Sep 6)', title: 'Kyoto & Day Trip to Nara', desc: 'Full-day trip to Nara to see the friendly deer and Great Buddha at Todai-ji.' },
        { day: 'Day 12 (Sep 7)', title: 'Transfer Kyoto → Osaka', desc: 'Short ride to Osaka, Osaka Castle, and evening Dotonbori.' },
        { day: 'Day 13 (Sep 8)', title: 'Osaka – Street Food & Shinsekai', desc: 'Kuromon Market, retro Shinsekai district, and takoyaki tasting.' },
        { day: 'Day 14 (Sep 9)', title: 'Transfer Osaka → Hiroshima', desc: 'Shinkansen to Hiroshima and visit to the Peace Memorial Park.' },
        { day: 'Day 15 (Sep 10)', title: 'Hiroshima & Miyajima Island', desc: 'Ferry to sacred Miyajima Island and the floating Torii gate of Itsukushima.' },
        { day: 'Day 16 (Sep 11)', title: 'Departure from Hiroshima', desc: 'Final souvenir shopping and departure from Hiroshima Airport.' },
        { day: 'Day 17 (Sep 12)', title: 'Arrival Home', desc: 'Arrival back in Prague.' }
      ]
    },
    'jp-kanazawa': {
      title: 'Samurai Trail: Osaka, Kyoto, Kanazawa & Tokyo (16 days)',
      desc: 'Discover Japan from culinary Osaka and white Himeji Castle through Kyoto temples and samurai Kanazawa to modern Tokyo.',
      duration: '16 days',
      country: 'Japan 🇯🇵',
      tag: 'sightseeing',
      included: [
        'Flights Prague – Osaka / Tokyo – Prague',
        'Accommodation in 3–4* hotels (14 nights)',
        'Daily breakfast included',
        'Experienced tour guide throughout the trip',
        'Shinkansen bullet train tickets (including Hokuriku Shinkansen via Kanazawa)',
        'Admission to Himeji Castle and Kenroku-en Garden in Kanazawa'
      ],
      notIncluded: [
        'Lunches and dinners',
        'Personal expenses and souvenirs',
        'Travel insurance'
      ],
      days: [
        { day: 'Day 1 (Sep 4)', title: 'Departure from Prague', desc: 'Meeting at Prague Airport and flight to Japan.' },
        { day: 'Day 2 (Sep 5)', title: 'Arrival in Osaka', desc: 'Arrival at Kansai Airport in Osaka, hotel transfer, and evening walk.' },
        { day: 'Day 3 (Sep 6)', title: 'Osaka – Castle & Dotonbori', desc: 'Osaka Castle tour, Kuromon Market, and neon Dotonbori.' },
        { day: 'Day 4 (Sep 7)', title: 'Osaka & Day Trip to Himeji Castle', desc: 'Trip to Japan’s most magnificent original samurai castle, Himeji.' },
        { day: 'Day 5 (Sep 8)', title: 'Transfer Osaka → Kyoto', desc: 'Ride to Kyoto, Fushimi Inari Shrine, and historic Gion.' },
        { day: 'Day 6 (Sep 9)', title: 'Kyoto – Golden Pavilion & Arashiyama', desc: 'Kinkaku-ji Golden Pavilion, Arashiyama Bamboo Grove, and Kiyomizu-dera.' },
        { day: 'Day 7 (Sep 10)', title: 'Kyoto & Day Trip to Nara', desc: 'Day trip to Nara for the bowing deer in Nara Park and Todai-ji Temple.' },
        { day: 'Day 8 (Sep 11)', title: 'Transfer Kyoto → Kanazawa', desc: 'Train journey to historic Kanazawa and Higashi Chaya geisha district.' },
        { day: 'Day 9 (Sep 12)', title: 'Kanazawa – Kenroku-en & Samurai District', desc: 'Kenroku-en Garden, Nagamachi samurai district, and Omicho Market.' },
        { day: 'Day 10 (Sep 13)', title: 'Shinkansen Kanazawa → Tokyo', desc: 'Hokuriku Shinkansen bullet train to Tokyo, evening Shinjuku.' },
        { day: 'Day 11 (Sep 14)', title: 'Tokyo – Asakusa & Skytree', desc: 'Senso-ji Temple in Asakusa, Sumida River, and Tokyo Skytree.' },
        { day: 'Day 12 (Sep 15)', title: 'Tokyo – Shibuya & Harajuku', desc: 'Meiji Shrine, Harajuku, and the iconic Shibuya Crossing.' },
        { day: 'Day 13 (Sep 16)', title: 'Tokyo – Akihabara & Ginza', desc: 'Akihabara anime district, Imperial Palace gardens, and Ginza.' },
        { day: 'Day 14 (Sep 17)', title: 'Tokyo – Odaiba & Farewell Dinner', desc: 'Odaiba island, souvenir shopping, and farewell group dinner.' },
        { day: 'Day 15 (Sep 18)', title: 'Departure from Tokyo', desc: 'Airport transfer in Tokyo and flight back to Europe.' },
        { day: 'Day 16 (Sep 19)', title: 'Arrival in Prague', desc: 'Arrival back in Prague.' }
      ]
    },
    'jp-grand-2027': {
      title: 'Grand Japan Expedition 2027: Kyushu to Tokyo (26 days)',
      desc: 'The ultimate 26-day expedition across Japan from volcanic southern Kyushu (Kagoshima, Kumamoto, Fukuoka, Nagasaki) through Hiroshima, Osaka, Himeji, Nara, and Nagoya to Mt. Fuji and Tokyo.',
      duration: '26 days',
      country: 'Japan 🇯🇵',
      tag: 'sightseeing',
      included: [
        'Flights Prague – Kagoshima / Tokyo – Prague',
        'Accommodation in 3–4* hotels along the entire route (24 nights)',
        'Daily breakfast included',
        'Experienced tour guide for all 26 days',
        'Nationwide JR Pass for Shinkansen bullet trains (Kyushu + Honshu)',
        'Ferry to Sakurajima volcano and Miyajima Island'
      ],
      notIncluded: [
        'Lunches and dinners',
        'Personal expenses and souvenirs',
        'Travel insurance'
      ],
      days: [
        { day: 'Day 1 (Sep 2)', title: 'Departure from Prague', desc: 'Meeting at Prague Airport and flight to southern Japan.' },
        { day: 'Day 2 (Sep 3)', title: 'Arrival in Kagoshima', desc: 'Arrival in Kagoshima in southern Kyushu and hotel check-in.' },
        { day: 'Day 3 (Sep 4)', title: 'Kagoshima & Sakurajima Volcano', desc: 'Ferry trip to active volcano Sakurajima and Sengan-en gardens.' },
        { day: 'Day 4 (Sep 5)', title: 'Transfer Kagoshima → Kumamoto', desc: 'Shinkansen to Kumamoto and tour of the mighty samurai Kumamoto Castle.' },
        { day: 'Day 5 (Sep 6)', title: 'Transfer Kumamoto → Fukuoka', desc: 'Ride to Fukuoka, evening Yatai street food stalls, and Hakata ramen.' },
        { day: 'Day 6 (Sep 7)', title: 'Fukuoka – Dazaifu & Canal City', desc: 'Dazaifu Tenmangu Shrine, Momochi Beach, and Canal City.' },
        { day: 'Day 7 (Sep 8)', title: 'Transfer Fukuoka → Nagasaki', desc: 'Travel to the historic port city of Nagasaki.' },
        { day: 'Day 8 (Sep 9)', title: 'Nagasaki – Peace Park & Mt. Inasa', desc: 'Peace Park, Dejima Island, and famous night view from Mt. Inasa.' },
        { day: 'Day 9 (Sep 10)', title: 'Nagasaki – Glover Garden & Gunkanjima', desc: 'Historic Glover Garden and cruise to Battleship Island (Gunkanjima).' },
        { day: 'Day 10 (Sep 11)', title: 'Shinkansen Nagasaki → Hiroshima', desc: 'High-speed train journey from Kyushu to Hiroshima on Honshu.' },
        { day: 'Day 11 (Sep 12)', title: 'Hiroshima – Peace Memorial Park', desc: 'Peace Memorial Park, museum, and Hiroshima Okonomiyaki dinner.' },
        { day: 'Day 12 (Sep 13)', title: 'Hiroshima & Miyajima Island', desc: 'Full-day trip to Miyajima Island, floating Torii gate, and Mt. Misen.' },
        { day: 'Day 13 (Sep 14)', title: 'Transfer Hiroshima → Osaka', desc: 'Shinkansen to Osaka, Osaka Castle, and evening Dotonbori.' },
        { day: 'Day 14 (Sep 15)', title: 'Osaka & Day Trip to Himeji Castle', desc: 'Excursion to the white Himeji Castle and Koko-en gardens.' },
        { day: 'Day 15 (Sep 16)', title: 'Osaka (Nara Trip) → Nagoya', desc: 'Visit bowing deer in Nara and evening Shinkansen ride to Nagoya.' },
        { day: 'Day 16 (Sep 17)', title: 'Nagoya – Castle & Technology Museum', desc: 'Nagoya Castle, Atsuta Shrine, and Railway/Toyota Museum.' },
        { day: 'Day 17 (Sep 18)', title: 'Transfer Nagoya → Mt. Fuji', desc: 'Travel to Lake Kawaguchiko at the foot of sacred Mt. Fuji.' },
        { day: 'Day 18 (Sep 19)', title: 'Mt. Fuji – Lake Kawaguchiko & Chureito', desc: 'Chureito Pagoda views, Kachi Kachi ropeway, and evening onsen.' },
        { day: 'Day 19 (Sep 20)', title: 'Mt. Fuji – Oshino Hakkai & Five Lakes', desc: 'Crystal-clear ponds in traditional Oshino Hakkai village.' },
        { day: 'Day 20 (Sep 21)', title: 'Transfer Mt. Fuji → Tokyo', desc: 'Travel to Japan’s capital Tokyo and evening Shinjuku views.' },
        { day: 'Day 21 (Sep 22)', title: 'Tokyo – Asakusa & Akihabara', desc: 'Senso-ji Temple, Sumida River, and Akihabara electric town.' },
        { day: 'Day 22 (Sep 23)', title: 'Tokyo – Shibuya & Harajuku', desc: 'Meiji Shrine, Harajuku, and Shibuya Crossing.' },
        { day: 'Day 23 (Sep 24)', title: 'Tokyo – Tsukiji, Ginza & Tokyo Tower', desc: 'Tsukiji outer market, Hamarikyu gardens, and Tokyo Tower.' },
        { day: 'Day 24 (Sep 25)', title: 'Tokyo – Odaiba & Farewell Evening', desc: 'Futuristic Odaiba island, gift shopping, and farewell dinner.' },
        { day: 'Day 25 (Sep 26)', title: 'Departure from Tokyo', desc: 'Transfer to Tokyo airport and flight home.' },
        { day: 'Day 26 (Sep 27)', title: 'Arrival in Prague', desc: 'Arrival back in Prague.' }
      ]
    }
  };

  const translateTag = (tag) => {
    if (!isEn) return tag;
    const map = { 'vše': 'all', 'pro nováčky': 'for beginners', 'zábava': 'entertainment', 'poznávací': 'sightseeing', 'adrenalin': 'adrenaline', 'oblíbené': 'favorites' };
    return map[tag] || tag;
  };

  const localizePlan = (item) => {
    if (!item || !isEn) return item;
    const tr = EN_PLANS[item.id];
    if (!tr) {
      return {
        ...item,
        tag: translateTag(item.tag),
        country: item.country?.replace('Japonsko', 'Japan').replace('Jižní Korea', 'South Korea'),
        duration: item.duration?.replace('dní', 'days')
      };
    }
    return {
      ...item,
      title: tr.title,
      desc: tr.desc,
      duration: tr.duration,
      country: tr.country,
      tag: tr.tag,
      days: tr.days,
      accommodation: item.accommodation ? {
        ...item.accommodation,
        included: tr.included,
        notIncluded: tr.notIncluded
      } : item.accommodation
    };
  };
  const location = useLocation();
  const { theme } = useTheme();
  const { currentUser } = useAuth();

  const [filter, setFilter] = useState('vše');
  const [sortBy, setSortBy] = useState('default');
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('favorites') || '[]');
    } catch {
      return [];
    }
  });
  const [compareList, setCompareList] = useState([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [activeDetailPlan, setActiveDetailPlan] = useState(null);

  // Custom Itinerary Builder Modal State
  const [isCustomBuilderOpen, setIsCustomBuilderOpen] = useState(false);
  const [customTitle, setCustomTitle] = useState('');
  const [customCountry, setCustomCountry] = useState('Japonsko 🇯🇵');
  const [customDuration, setCustomDuration] = useState('10 dní');
  const [customTag, setCustomTag] = useState('poznávací');
  const [customCities, setCustomCities] = useState(['Tokyo', 'Kyoto', 'Osaka']);
  const [customDays, setCustomDays] = useState([
    { day: 'Den 1-3', title: 'Přílet a objevování metropole', desc: 'Aklimatizace, památky, místní gastronomie a večerní čtvrti.' },
    { day: 'Den 4-7', title: 'Historické chrámy a příroda', desc: 'Přesun rychlovlakem, návštěva tradičních chrámů a zahrad.' },
    { day: 'Den 8-10', title: 'Moderní čtvrti, nákupy a návrat', desc: 'Rozloučení s Asií, nákupy suvenýrů a odlet domů.' }
  ]);
  const [isGeneratingAiPlan, setIsGeneratingAiPlan] = useState(false);
  const [aiPlanError, setAiPlanError] = useState('');

  useEffect(() => {
    const handleReset = () => {
      setActiveDetailPlan(null);
    };
    window.addEventListener('resetPlanner', handleReset);
    return () => window.removeEventListener('resetPlanner', handleReset);
  }, []);

  // Lightbox
  const [lightboxPhoto, setLightboxPhoto] = useState(null); // { src, caption }

  // Caption labels for local /img/ photos
  const PHOTO_CAPTIONS = {
    'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/tokyo-japan.jpg': 'Tokio',
    'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Asakusa.jpg': 'Asakusa, Tokio',
    'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Fuji.png': 'Hora Fudži',
    'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Hakone.jpg': 'Hakone',
    'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Kyoto-Fushimi.jpg': 'Fushimi Inari, Kjóto',
    'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Kyoto-Arashiyama.jpg': 'Arashiyama, Kjóto',
    'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Kyoto-Kiyomizu.jpg': 'Chrám Kiyomizudera, Kjóto',
    'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Kyoto-Nara.jpg': 'Nara',
    'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Osaka-dotonbori.jpg': 'Dotonbori, Ósaka',
    'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Osaka-castle.jpg': 'Ósaský hrad',
    'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Osaka-shinsekai.jpg': 'Shinsekai, Ósaka',
    'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/osaka-station.jpg': 'Ósaké nádraží',
    'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Himeji.jpg': 'Hrad Himeji',
    'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Seoul.jpg': 'Soul (Seoul)',
    'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Akihabara.jpg': 'Akihabara, Tokio',
    'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/SubwayTokyo.png': 'Metro v Tokiu',
    'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Sumida park.jpg': 'Park Sumida, Tokio',
    'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Tokyo_Asakusa_Kannon.jpg': 'Chrám Sensó-dži, Tokio',
    'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/tokyo-landscape.webp': 'Tokio',
    'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/fuji-landscape.jpg': 'Hora Fudži',
    'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/kyoto-landscape.jpg': 'Kjóto',
    'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/shikoku-landscape.jpg': 'Ostrov Šikoku',
    'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/tohoku-landscape.jpg': 'Tōhoku',
  };

  // Booking Wizard Modal State
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  // Close modals and lightbox on ESC
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setLightboxPhoto(null);
        setIsBookingOpen(false);
        setIsCustomBuilderOpen(false);
        setIsCompareModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);
  const [bookingStep, setBookingStep] = useState(1); // 1: Date/Plan, 2: Passenger, 3: Payment, 4: Success
  const [selectedPlanId, setSelectedPlanId] = useState('');
  const [selectedPlan, setSelectedPlan] = useState('');
  const [selectedPlanPrice, setSelectedPlanPrice] = useState(0);
  const [selectedDate, setSelectedDate] = useState('');
  const [availableDatesForBooking, setAvailableDatesForBooking] = useState([]);

  // Form Fields
  const [bookName, setBookName] = useState('');
  const [bookAge, setBookAge] = useState('');
  const [bookEmail, setBookEmail] = useState('');
  const [bookPhone, setBookPhone] = useState('');

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState('stripe'); // 'stripe' | 'qr'
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('123');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  // Leaflet map instance ref for tour route map
  const routeMapRef = useRef(null);
  const routeLeafletInstance = useRef(null);
  const routeTileLayerRef = useRef(null);

  // Handle deep-link from MapPage: ?plan=ID&date=TERM
  useEffect(() => {
    if (!itineraries.length) return;
    const params = new URLSearchParams(location.search);
    const planId = params.get('plan');
    const dateParam = params.get('date');
    if (!planId) return;

    const found = itineraries.find(i => i.id === planId);
    if (!found) return;

    setActiveDetailPlan(found);

    if (dateParam) {
      // Wait a tick so the detail view renders before opening booking
      setTimeout(() => {
        openBooking(found, dateParam);
      }, 150);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.search, itineraries]);

  const cityCoords = {
    'Tokyo': [35.6762, 139.6503],
    'Kyoto': [35.0116, 135.7681],
    'Osaka': [34.6937, 135.5023],
    'Hiroshima': [34.3853, 132.4553],
    'Soul (Seoul)': [37.5665, 126.9780],
    'Pusan (Busan)': [35.1796, 129.0756],
    'Čedžu (Jeju)': [33.4996, 126.5312],
    'Jeju': [33.4996, 126.5312],
    'Fuji (Kawaguchiko)': [35.5031, 138.7679],
    'Kanazawa': [36.5944, 136.6256],
    'Nara': [34.6851, 135.8048],
    'Himeji': [34.8394, 134.6939],
    'Kagoshima': [31.5966, 130.5571],
    'Kumamoto': [32.8032, 130.7079],
    'Fukuoka': [33.5902, 130.4017],
    'Nagasaki': [32.7503, 129.8779],
    'Nagoya': [35.1815, 136.9066]
  };

  // Render Leaflet route map inside plan detail view
  useEffect(() => {
    if (!activeDetailPlan || !routeMapRef.current) return;

    const initRouteMap = () => {
      if (!window.L) return;
      const L = window.L;

      if (routeLeafletInstance.current) {
        routeLeafletInstance.current.remove();
        routeLeafletInstance.current = null;
      }

      const map = L.map(routeMapRef.current, {
        center: [36.0, 137.0],
        zoom: 6,
        scrollWheelZoom: false
      });
      routeLeafletInstance.current = map;

      const theme = document.documentElement.getAttribute('data-theme') || 'dark';
      const cartoKey = 'cb1_3uzm_1_4767ad8acc9bf6ee2987ae8b';
      const tileUrl = theme === 'light'
        ? `https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png?key=${cartoKey}`
        : `https://basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png?key=${cartoKey}`;

      routeTileLayerRef.current = L.tileLayer(tileUrl, {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
      }).addTo(map);

      const cities = activeDetailPlan.cities || ['Tokyo', 'Kyoto', 'Osaka'];
      const latlngs = [];

      cities.forEach((cityName) => {
        const coords = cityCoords[cityName];
        if (coords) {
          latlngs.push(coords);
          const icon = L.divIcon({
            className: '',
            html: `<div style="width:16px; height:16px; background:#ef233c; border-radius:50%; border:2px solid white; box-shadow:0 0 10px rgba(239,35,60,0.8);"></div>`,
            iconSize: [16, 16],
            iconAnchor: [8, 8]
          });
          L.marker(coords, { icon })
            .bindPopup(`<strong>📍 ${cityName}</strong>`)
            .addTo(map);
        }
      });

      const fitMap = () => {
        map.invalidateSize();
        if (latlngs.length > 1) {
          const poly = L.polyline(latlngs, {
            color: '#ef233c', weight: 4, dashArray: '8, 8', opacity: 0.85
          }).addTo(map);
          map.fitBounds(poly.getBounds(), { padding: [40, 40] });
        } else if (latlngs.length === 1) {
          map.setView(latlngs[0], 8);
        }
      };

      // ResizeObserver fires the moment the container gets real pixel dimensions
      const ro = new ResizeObserver((entries) => {
        for (const entry of entries) {
          if (entry.contentRect.width > 0 && entry.contentRect.height > 0) {
            ro.disconnect();
            fitMap();
          }
        }
      });
      ro.observe(routeMapRef.current);
      // Fallback in case observer fires too early
      setTimeout(fitMap, 300);
    };

    if (window.L) {
      initRouteMap();
    } else {
      const script = document.createElement('script');
      script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
      script.onload = initRouteMap;
      document.head.appendChild(script);
    }
  }, [activeDetailPlan]);

  // Swap route map tile layer when theme changes
  useEffect(() => {
    if (!routeLeafletInstance.current || !routeTileLayerRef.current) return;
    const map = routeLeafletInstance.current;
    const cartoKey = 'cb1_3uzm_1_4767ad8acc9bf6ee2987ae8b';
    const newUrl = theme === 'light'
      ? `https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png?key=${cartoKey}`
      : `https://basemaps.cartocdn.com/dark_all/{z}/{x}/{y}.png?key=${cartoKey}`;
    map.removeLayer(routeTileLayerRef.current);
    routeTileLayerRef.current = window.L.tileLayer(newUrl, {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
    }).addTo(map);
  }, [theme]);

  const toggleFavorite = (id, e) => {
    e.stopPropagation();
    setFavorites(prev => {
      const next = prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id];
      try { localStorage.setItem('favorites', JSON.stringify(next)); } catch {}
      return next;
    });
  };

  const toggleCompare = (id, e) => {
    e.stopPropagation();
    setCompareList(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const toggleCustomCity = (city) => {
    setCustomCities(prev =>
      prev.includes(city) ? (prev.length > 1 ? prev.filter(c => c !== city) : prev) : [...prev, city]
    );
  };

  const handleExportPdf = (planObj) => {
    if (!planObj) return;
    const win = window.open('', '_blank', 'width=900,height=800');
    if (!win) {
      window.print();
      return;
    }

    const daysHtml = (planObj.days || []).map(d => `
      <div style="padding: 12px 16px; border-left: 4px solid #d90429; background: #f8f9fa; border-radius: 8px; margin-bottom: 10px; page-break-inside: avoid;">
        <div style="font-weight: 800; color: #d90429; font-size: 13px;">${d.day}</div>
        <div style="font-weight: 700; font-size: 16px; margin: 2px 0 4px;">${d.title}</div>
        <div style="color: #4b5563; font-size: 14px;">${d.desc}</div>
      </div>
    `).join('');

    const hotelsHtml = (planObj.accommodation?.hotels || []).map(h => `
      <li><strong>${h.city}:</strong> ${h.name} (${h.pricePerNight?.toLocaleString('cs-CZ')} ${isEn ? 'CZK/night' : 'Kč/noc'})</li>
    `).join('');

    const includedHtml = (planObj.accommodation?.included || []).map(inc => `<li>✓ ${inc}</li>`).join('');

    win.document.write(`
      <!DOCTYPE html>
      <html lang="${isEn ? 'en' : 'cs'}">
      <head>
        <meta charset="UTF-8" />
        <title>${planObj.title} | ${isEn ? "Ted's Eastern World" : 'Tedův východní svět'}</title>
        <style>
          body { font-family: 'Segoe UI', Arial, sans-serif; color: #111827; max-width: 800px; margin: 0 auto; padding: 32px 24px; line-height: 1.5; }
          .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px solid #d90429; padding-bottom: 16px; margin-bottom: 24px; }
          .brand { font-size: 14px; font-weight: 800; color: #d90429; text-transform: uppercase; letter-spacing: 1px; }
          h1 { font-size: 26px; margin: 6px 0 8px; color: #111827; }
          .price { font-size: 24px; font-weight: 900; color: #d90429; text-align: right; }
          .meta { font-size: 14px; color: #4b5563; }
          h2 { font-size: 18px; color: #d90429; margin: 24px 0 12px; border-bottom: 1px solid #e5e7eb; padding-bottom: 6px; }
          ul { margin: 8px 0; padding-left: 20px; font-size: 14px; }
          li { margin-bottom: 4px; }
          .footer { margin-top: 32px; padding-top: 16px; border-top: 1px solid #e5e7eb; font-size: 12px; color: #6b7280; text-align: center; }
        </style>
      </head>
      <body>
        <div class="header">
          <div>
            <div class="brand">⛩️ ${isEn ? "Ted's Eastern World • Official Trip Itinerary" : 'Tedův východní svět • Oficiální itinerář zájezdu'}</div>
            <h1>${planObj.title}</h1>
            <div class="meta">${planObj.country} &bull; ${planObj.duration} &bull; ${(planObj.cities || []).join(' ➔ ')}</div>
          </div>
          <div class="price">
            ${planObj.price.toLocaleString('cs-CZ')} Kč
            <div style="font-size: 12px; color: #6b7280; font-weight: 600;">${(planObj.dates || [])[0] || (isEn ? 'Sold Out' : 'Vyprodáno')}</div>
          </div>
        </div>
        <p style="font-size: 15px; color: #374151; margin-bottom: 20px;">${planObj.desc}</p>
        ${hotelsHtml ? `<h2>${isEn ? 'Accommodation Along the Route' : 'Ubytování na trase'}</h2><ul>${hotelsHtml}</ul>` : ''}
        ${includedHtml ? `<h2>${isEn ? "What's Included in Price" : 'Co je zahrnuto v ceně'}</h2><ul style="list-style:none; padding-left:0;">${includedHtml}</ul>` : ''}
        <h2>${isEn ? 'Day-by-Day Program' : 'Program zájezdu den po dni'}</h2>
        ${daysHtml}
        <div class="footer">
          © 2026 ${isEn ? "Ted's Eastern World" : 'Tedův východní svět'} • sykoratadeas2001@gmail.com • https://cestovka-sigma.vercel.app
        </div>
        <script>
          window.onload = function() { setTimeout(function() { window.print(); }, 250); };
        </script>
      </body>
      </html>
    `);
    win.document.close();
  };

  const handleGenerateAiDays = async () => {
    setIsGeneratingAiPlan(true);
    setAiPlanError('');
    const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
    if (!apiKey) {
      setAiPlanError('AI plánovač momentálně není dostupný (chybí API klíč v prostředí). Můžete pokračovat s výchozím programem.');
      setIsGeneratingAiPlan(false);
      return;
    }
    try {
      const prompt = `Sestav cestovní itinerář den po dni pro zemi "${customCountry}", délku "${customDuration}", styl "${customTag}" a města: ${customCities.join(', ')}.
Vrať POUZE čisté JSON pole objektů (4 až 6 bloků dnů) v češtině bez markdownu ve formátu:
[{"day": "Den 1-2", "title": "Název bloku", "desc": "Stručný popis aktivit a památek"}]`;

      const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents: [{ role: 'user', parts: [{ text: prompt }] }] })
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const raw = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      const arrMatch = raw.match(/\[[\s\S]*\]/);
      if (arrMatch) {
        const parsed = JSON.parse(arrMatch[0]);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setCustomDays(parsed);
          return;
        }
      }
      setAiPlanError('Odpověď AI se nepodařilo zpracovat. Zkuste to prosím znovu.');
    } catch (err) {
      console.error('AI itinerary generation error:', err);
      setAiPlanError('AI služba je momentálně nedostupná. Zkontrolujte připojení nebo uložte výchozí program.');
    } finally {
      setIsGeneratingAiPlan(false);
    }
  };

  const handleSaveCustomItinerary = async (e) => {
    e.preventDefault();
    const daysNum = parseInt(customDuration, 10) || 10;
    const estimatedPrice = daysNum * 4500 + customCities.length * 1500;
    const defaultImgKey = customCountry.includes('Korea')
      ? 'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Seoul.jpg'
      : 'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/tokyo-japan.jpg';
    const resolvedCover = resolveImage(defaultImgKey);

    const newPlan = {
      id: `custom-${Date.now()}`,
      title: customTitle.trim() || `Vlastní cesta: ${customCities.join(' & ')} (${customDuration})`,
      tag: customTag,
      country: customCountry,
      duration: customDuration,
      price: estimatedPrice,
      image: resolvedCover,
      desc: `Vlastní sestavený itinerář na míru (${customCities.join(' ➔ ')}).`,
      dates: ['Dle vlastního výběru (2026)'],
      cities: customCities,
      photos: [resolvedCover],
      days: customDays,
      isCustom: true,
      ownerId: currentUser?.uid || null,
      createdAt: new Date().toISOString()
    };

    try {
      await addItinerary(newPlan);
    } catch (err) {
      console.log('Custom itinerary saved in local state:', err);
    }

    setIsCustomBuilderOpen(false);
    setActiveDetailPlan(newPlan);
  };

  const openBooking = (plan, selectedDateStr = null, e) => {
    if (e) e.stopPropagation();
    const id = typeof plan === 'object' ? plan.id : (activeDetailPlan?.id || 'custom');
    const title = typeof plan === 'string' ? plan : plan.title;
    const price = typeof plan === 'object' ? plan.price : 49900;
    const dates = typeof plan === 'object' ? (plan.dates || []) : [];

    setSelectedPlanId(id);
    setSelectedPlan(title);
    setSelectedPlanPrice(price);
    setAvailableDatesForBooking(dates);
    setSelectedDate(selectedDateStr || dates[0] || 'Dle dohody');
    setBookingStep(1);
    setBookingSuccess(false);
    setIsBookingOpen(true);
  };

  const handleFinalizeBooking = async (e) => {
    e.preventDefault();
    setIsProcessingPayment(true);
    const planIdToUse = selectedPlanId || activeDetailPlan?.id || 'custom';

    // Send Web3Forms API email notification to admin
    try {
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          access_key: '6705e9e6-2ced-4d72-9b02-95f2a0e1a1fc', // Web3Forms Access Key z požadavku
          subject: `Nová Rezervace: ${selectedPlan}`,
          from_name: 'Tedova Asie CMS',
          to_email: 'sykoratadeas2001@gmail.com',
          message: `Nová rezervace zájezdu!
---------------------------------
Zájezd: ${selectedPlan}
Termín: ${selectedDate}
Cena: ${selectedPlanPrice.toLocaleString('cs-CZ')} Kč
Jméno: ${bookName} (${bookAge} let)
E-mail: ${bookEmail}
Telefon: ${bookPhone}
Způsob platby: ${paymentMethod === 'stripe' ? 'Online karta (Stripe) - Zaplaceno' : 'Bankovní převod / QR kód'}
`
        })
      });
    } catch (err) {
      console.log('Web3Forms notification error:', err);
    }

    // Uložení do Firestore
    try {
      if (currentUser) {
        await addDoc(collection(db, 'reservations'), {
          userId: currentUser.uid,
          planId: planIdToUse,
          planTitle: selectedPlan,
          date: selectedDate,
          price: selectedPlanPrice,
          name: bookName,
          email: bookEmail,
          phone: bookPhone,
          paymentMethod: paymentMethod,
          status: 'pending',
          createdAt: new Date().toISOString()
        });
      }
    } catch (err) {
      console.log('Firestore save error:', err);
    }

    // STRIPE INTEGRACE
    if (paymentMethod === 'stripe') {
      try {
        const response = await fetch('/api/createStripeCheckout', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            planTitle: selectedPlan,
            price: selectedPlanPrice,
            email: bookEmail,
            planId: planIdToUse
          })
        });

        const data = await response.json();
        if (data.url) {
          window.location.href = data.url; // Přesměrování na Stripe platbu
          return;
        } else {
          alert(`Chyba při vytváření Stripe platby: ${data.error || 'Neznámá chyba'}`);
          setIsProcessingPayment(false);
          return;
        }
      } catch (err) {
        console.error('Stripe checkout error:', err);
        alert('Chyba při komunikaci se Stripe bránou.');
        setIsProcessingPayment(false);
        return;
      }
    }

    // Klasické dokončení pro "QR Platbu"
    setTimeout(() => {
      setIsProcessingPayment(false);
      setBookingSuccess(true);
      setBookingStep(4);
    }, 1200);
  };

  const filteredItineraries = itineraries.filter(item => {
    if (filter === 'vše') return true;
    if (filter === 'oblíbené') return favorites.includes(item.id);
    return item.tag === filter;
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    return 0;
  });

  return (
    <main className="planner-wrap" style={{ maxWidth: '1200px', margin: '0 auto', padding: '6rem 2rem 3rem' }}>
      
      {/* Detailed Plan View with Route Map and Location Photos */}
      {activeDetailPlan ? (() => {
        const dp = localizePlan(activeDetailPlan);
        return (
        <div className="glass planner-detail-card" style={{ padding: 'clamp(1.25rem, 4vw, 3rem)', borderRadius: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.8rem', marginBottom: '1.5rem' }}>
            <button 
              className="btn" 
              style={{ background: 'rgba(255,255,255,0.1)', color: '#fff' }}
              onClick={() => setActiveDetailPlan(null)}
            >
              <i className="fa-solid fa-arrow-left"></i> {isEn ? 'Back to All Trips' : 'Zpět na přehled zájezdů'}
            </button>

            <button
              type="button"
              className="btn"
              onClick={() => handleExportPdf(dp)}
              style={{ background: 'rgba(217, 4, 41, 0.14)', border: '1px solid var(--accent-color)', color: 'var(--text-main)', display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '0.65rem 1.25rem', fontSize: '0.92rem' }}
            >
              <i className="fa-solid fa-file-pdf" style={{ color: 'var(--accent-color)' }}></i>
              {isEn ? 'Download Itinerary (PDF)' : 'Stáhnout itinerář (PDF)'}
            </button>
          </div>

          <div className="planner-detail-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div style={{ flex: '1 1 300px', minWidth: 0 }}>
              <span className="phrase-category-tag" style={{ position: 'static', fontSize: '0.85rem', padding: '4px 12px', marginBottom: '0.5rem', display: 'inline-block' }}>
                {dp.country} &bull; {dp.tag}
              </span>
              <h1 style={{ fontSize: 'clamp(1.6rem, 5vw, 2.5rem)', margin: '0.5rem 0', lineHeight: 1.2 }}>{dp.title}</h1>
              <p style={{ color: 'var(--text-muted)', fontSize: 'clamp(0.95rem, 2.5vw, 1.1rem)', maxWidth: '700px' }}>{dp.desc}</p>
            </div>
            <div className="planner-detail-price-box" style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--accent-color)' }}>
                {dp.price.toLocaleString('cs-CZ')} Kč
              </div>
              <span style={{ color: 'var(--text-muted)' }}><i className="fa-regular fa-clock"></i> {dp.duration}</span>
              
              {/* Sold out vs dates switcher */}
              {(!dp.dates || dp.dates.length === 0) ? (
                <div style={{ marginTop: '1rem', background: 'rgba(231, 76, 60, 0.2)', color: '#e74c3c', border: '1px solid #e74c3c', padding: '8px 16px', borderRadius: '12px', fontWeight: 'bold' }}>
                  <i className="fa-solid fa-circle-exclamation"></i> {isEn ? 'All dates are currently sold out' : 'Termíny jsou momentálně plně obsazeny'}
                </div>
              ) : (
                <div style={{ marginTop: '1rem' }}>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.3rem' }}>{isEn ? 'Available dates:' : 'Dostupné termíny:'}</div>
                  <select 
                    aria-label={isEn ? 'Available dates' : 'Dostupné termíny'}
                    style={{ padding: '0.5rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.5)', color: '#fff', marginBottom: '0.8rem' }}
                    onChange={(e) => openBooking(dp, e.target.value)}
                  >
                    {dp.dates.map((d, idx) => (
                      <option key={idx} value={d}>{d}</option>
                    ))}
                  </select>

                  <div>
                    <button className="btn btn-primary" onClick={(e) => openBooking(dp, dp.dates[0], e)}>
                      <i className="fa-solid fa-calendar-check"></i> {isEn ? 'Book This Trip' : 'Rezervovat tento zájezd'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid var(--glass-border)', margin: '2.5rem 0' }} />

          {/* Location Photos Section */}
          <div style={{ marginBottom: '3rem' }}>
            <h2><i className="fa-solid fa-camera" style={{ color: 'var(--accent-color)' }}></i> {isEn ? 'Places You Will Visit' : 'Místa, kam se podíváte'}</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginTop: '1.2rem' }}>
              {(dp.photos || [dp.image]).map((p, idx) => {
                const caption = PHOTO_CAPTIONS[getMediaKey(p)] || PHOTO_CAPTIONS[p] || '';
                return (
                  <div
                    key={idx}
                    className="glass"
                    onClick={() => setLightboxPhoto({ src: p, caption })}
                    style={{
                      height: '200px', borderRadius: '16px', overflow: 'hidden',
                      position: 'relative', cursor: 'zoom-in',
                      transition: 'transform 0.25s, box-shadow 0.25s'
                    }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.03)'; e.currentTarget.style.boxShadow = '0 8px 32px rgba(239,35,60,0.35)'; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = ''; }}
                  >
                    <img src={p} alt={caption || (isEn ? 'Trip destination' : 'Místo zájezdu')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    {caption && (
                      <div style={{
                        position: 'absolute', bottom: 0, left: 0, right: 0,
                        background: 'linear-gradient(transparent, rgba(0,0,0,0.75))',
                        color: '#fff', padding: '20px 12px 10px',
                        fontSize: '0.85rem', fontWeight: 600,
                        display: 'flex', alignItems: 'center', gap: '6px'
                      }}>
                        <i className="fa-solid fa-location-dot" style={{ color: 'var(--accent-color)', fontSize: '0.8rem' }}></i>
                        {caption}
                      </div>
                    )}
                    <div style={{
                      position: 'absolute', top: '10px', right: '10px',
                      background: 'rgba(0,0,0,0.45)', borderRadius: '50%',
                      width: '30px', height: '30px', display: 'flex',
                      alignItems: 'center', justifyContent: 'center',
                      color: '#fff', fontSize: '0.75rem'
                    }}>
                      <i className="fa-solid fa-expand"></i>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Accommodation Section */}
          {dp.accommodation && (
            <div style={{ marginBottom: '3rem' }}>
              <h2><i className="fa-solid fa-bed" style={{ color: 'var(--accent-color)' }}></i> {isEn ? 'Accommodation Along the Route' : 'Ubytování po trasách'}</h2>

              {/* Hotels grid */}
              {(dp.accommodation.hotels || []).length > 0 && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1.2rem', marginBottom: '1.5rem' }}>
                  {dp.accommodation.hotels.map((hotel, i) => (
                    <div key={i} className="glass" style={{ padding: '1.2rem', borderRadius: '16px', position: 'relative', overflow: 'hidden' }}>
                      <div style={{
                        position: 'absolute', top: 0, left: 0, right: 0, height: '3px',
                        background: 'linear-gradient(90deg, var(--accent-color), #ff6b9d)'
                      }} />
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '0.5rem' }}>
                        <i className="fa-solid fa-location-dot" style={{ color: 'var(--accent-color)', fontSize: '0.8rem' }}></i>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{hotel.city}</span>
                      </div>
                      <div style={{ fontWeight: 700, fontSize: '0.95rem', marginBottom: '0.6rem', lineHeight: 1.3 }}>{hotel.name}</div>
                      {hotel.pricePerNight > 0 && (
                        <div style={{ display: 'inline-flex', alignItems: 'baseline', gap: '4px', background: 'rgba(239,35,60,0.12)', border: '1px solid rgba(239,35,60,0.3)', borderRadius: '8px', padding: '3px 10px' }}>
                          <span style={{ fontWeight: 800, color: 'var(--accent-color)', fontSize: '1rem' }}>{hotel.pricePerNight.toLocaleString('cs-CZ')}</span>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{isEn ? 'CZK / night' : 'Kč / noc'}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Included / Not Included */}
              <div className="glass" style={{ padding: 'clamp(1.1rem, 3vw, 1.5rem) clamp(1.1rem, 3vw, 2rem)', borderRadius: '20px' }}>
                <div className="included-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '1.5rem' }}>
                  <div>
                    <div style={{ fontWeight: 700, color: '#2ecc71', marginBottom: '0.7rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <i className="fa-solid fa-circle-check"></i> {isEn ? "What's Included" : 'Co je v ceně'}
                    </div>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {(dp.accommodation.included || []).map((item, i) => (
                        <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.9rem' }}>
                          <i className="fa-solid fa-check" style={{ color: '#2ecc71', marginTop: '3px', flexShrink: 0 }}></i>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div style={{ fontWeight: 700, color: '#e74c3c', marginBottom: '0.7rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <i className="fa-solid fa-circle-xmark"></i> {isEn ? 'Not Included' : 'Co není v ceně'}
                    </div>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      {(dp.accommodation.notIncluded || []).map((item, i) => (
                        <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '0.9rem' }}>
                          <i className="fa-solid fa-xmark" style={{ color: '#e74c3c', marginTop: '3px', flexShrink: 0 }}></i>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Transport & Subway Warning Section */}
          {(activeDetailPlan.country.includes('Japonsko') || activeDetailPlan.country.includes('Korea') || activeDetailPlan.country.includes('Japan')) && (
            <div style={{ marginBottom: '3rem', background: 'rgba(239, 35, 60, 0.08)', padding: '2rem', borderRadius: '20px', border: '1px solid rgba(239, 35, 60, 0.3)' }}>
              <h2 style={{ color: 'var(--accent-color)', marginBottom: '1rem' }}>
                <i className="fa-solid fa-train-subway"></i> {isEn ? 'Local Transport & Subway System' : 'Specifika lokální dopravy a metra'}
              </h2>
              <p style={{ color: '#fff', fontSize: '1.05rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                {isEn ? (
                  <>
                    Whether you are in Tokyo, Osaka, or Seoul — <strong>navigating the local subway system can be overwhelming.</strong> These are among the largest transit networks in the world, operated by multiple private companies with complex underground transfers.
                    <br /><br />
                    Don’t worry — our experienced tour guide is included in the trip price and will lead you through this underground labyrinth stress-free!
                  </>
                ) : (
                  <>
                    Ať už jste v Tokiu, Ósace, nebo Soulu – <strong>orientace v místním metru opravdu není žádná sranda.</strong> Jedná se o jedny z nejrozsáhlejších dopravních sítí na světě. Různé linky často vlastní různé soukromé společnosti, přestupy pod zemí mohou trvat i 15 minut chůze a ve špičce vás čeká neuvěřitelné množství lidí. 
                    <br /><br />
                    Ale nebojte se – v ceně zájezdu je náš zkušený průvodce, který vás celým tímto "podzemním labyrintem" provede bez stresu a ukáže vám ty nejlepší triky, jak se vyhnout davům.
                  </>
                )}
              </p>
              
              <div 
                className="glass" 
                style={{ borderRadius: '16px', overflow: 'hidden', cursor: 'zoom-in', position: 'relative', border: '2px solid rgba(255,255,255,0.1)' }}
                onClick={() => setLightboxPhoto({ 
                  src: resolveImage(activeDetailPlan.country.includes('Japonsko') 
                    ? 'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/SubwayTokyo.png' 
                    : 'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/seoul_subway_map.webp'), 
                  caption: `${isEn ? 'Subway Map' : 'Mapa metra'} - ${dp.country}` 
                })}
              >
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, padding: '0.8rem', background: 'rgba(0,0,0,0.7)', textAlign: 'center', fontWeight: 'bold', zIndex: 2 }}>
                  <i className="fa-solid fa-magnifying-glass-plus"></i> {isEn ? 'Click to enlarge subway map' : 'Rozkliknout ukázku mapy metra'} ({dp.country.replace(/ .*/, '')})
                </div>
                <img 
                  src={resolveImage(activeDetailPlan.country.includes('Japonsko') 
                    ? 'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/SubwayTokyo.png' 
                    : 'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/seoul_subway_map.webp')} 
                  alt={`${isEn ? 'Subway Map' : 'Mapa metra'} ${dp.country}`} 
                  style={{ width: '100%', height: '220px', objectFit: 'cover', opacity: 0.8, filter: 'brightness(0.9)', transition: 'transform 0.3s' }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'} 
                />
              </div>
            </div>
          )}

          {/* Interactive Route Map Section */}
          <div style={{ marginBottom: '3rem' }}>
            <h2><i className="fa-solid fa-route" style={{ color: 'var(--accent-color)' }}></i> {isEn ? 'Interactive Trip Route Map' : 'Interaktivní trasa zájezdu na mapě'}</h2>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>
              {isEn ? 'Route stops:' : 'Zastávky na trase:'} {(dp.cities || ['Tokyo', 'Kyoto', 'Osaka']).join(' ➔ ')}
            </p>
            <div 
              ref={routeMapRef} 
              style={{ width: '100%', height: '400px', borderRadius: '20px', border: '1px solid var(--glass-border)', overflow: 'hidden' }}
            />
          </div>

          {/* Day-by-Day Program */}
          <h2><i className="fa-solid fa-list-check" style={{ color: 'var(--accent-color)' }}></i> {isEn ? 'Day-by-Day Itinerary' : 'Program zájezdu den po dni'}</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', marginTop: '1.5rem' }}>
            {(dp.days || []).map((d, idx) => (
              <div key={idx} className="glass" style={{ padding: '1.5rem', borderRadius: '16px', borderLeft: '4px solid var(--accent-color)' }}>
                <span style={{ color: 'var(--accent-color)', fontWeight: 'bold', fontSize: '0.9rem' }}>{d.day}</span>
                <h3 style={{ fontSize: '1.2rem', margin: '0.3rem 0' }}>{d.title}</h3>
                <p style={{ color: 'var(--text-muted)', margin: 0 }}>{d.desc}</p>
              </div>
            ))}
          </div>

          {(!dp.dates || dp.dates.length === 0) ? (
            <div style={{ marginTop: '3rem', textAlign: 'center', color: '#e74c3c' }}>
              <h3>{isEn ? 'Dates for this trip are currently sold out' : 'Termíny pro tento zájezd jsou v tuto chvíli vyprodané'}</h3>
              <p style={{ color: 'var(--text-muted)' }}>{isEn ? 'Stay tuned—we will announce new dates soon!' : 'Sledujte naše stránky, brzy vypíšeme nové termíny!'}</p>
            </div>
          ) : (
            <div style={{ marginTop: '3rem', textAlign: 'center' }}>
              <button className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }} onClick={(e) => openBooking(dp, dp.dates[0], e)}>
                <i className="fa-solid fa-paper-plane"></i> {isEn ? 'Book This Trip' : 'Mám zájem o tento zájezd'}
              </button>
            </div>
          )}

          {/* Recenze k zájezdu */}
          <TripReviews planId={activeDetailPlan.id} />

        </div>
        );
      })() : (
        <>
          <div className="glass planner-header" style={{ textAlign: 'center', padding: '2rem', borderRadius: '20px', marginBottom: '2rem' }}>
            <h1 style={{ fontSize: '2.4rem' }}>{t('planner.header.title', 'Vyberte si váš vysněný plán')}</h1>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1.2rem' }}>
              {t('planner.header.desc', 'Připravili jsme pro vás detailní itineráře. Klikněte na zájezd pro zobrazení fotek míst a trasy na mapě.')}
            </p>
            <button
              type="button"
              className="btn btn-primary"
              data-testid="custom-builder-open"
              onClick={() => setIsCustomBuilderOpen(true)}
              style={{ padding: '0.75rem 1.6rem', fontSize: '0.95rem' }}
            >
              <i className="fa-solid fa-wand-magic-sparkles"></i> {isEn ? 'Build Custom Itinerary (AI Planner)' : 'Sestavit vlastní itinerář (AI Plánovač)'}
            </button>
          </div>

          <div className="itinerary-section">
            <div className="filter-bar" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
              <div className="filter-group" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {['vše', 'pro nováčky', 'zábava', 'poznávací', 'adrenalin', 'oblíbené'].map(f => {
                  const label = translateTag(f);
                  return (
                  <button 
                    key={f}
                    className={`filter-btn ${filter === f ? 'active' : ''}`}
                    onClick={() => setFilter(f)}
                  >
                    {f === 'oblíbené' ? <><i className="fa-solid fa-heart" style={{ color: '#e74c3c' }}></i> {isEn ? 'Favorites' : 'Oblíbené'}</> : label.charAt(0).toUpperCase() + label.slice(1)}
                  </button>
                  );
                })}
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <i className="fa-solid fa-sort-amount-down" style={{ color: 'var(--accent-color)' }}></i>
                <select aria-label={isEn ? 'Sort trips' : 'Řazení zájezdů'} className="sort-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option value="default">{isEn ? 'Recommended' : 'Doporučené'}</option>
                  <option value="price-asc">{isEn ? 'Lowest Price' : 'Nejlevnější'}</option>
                  <option value="price-desc">{isEn ? 'Highest Price' : 'Nejdražší'}</option>
                </select>
              </div>
            </div>

            {/* Itinerary Cards Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 310px), 1fr))', gap: '1.5rem' }}>
              {filteredItineraries.map(rawItem => {
                const item = localizePlan(rawItem);
                const isSoldOut = !item.dates || item.dates.length === 0;

                return (
                  <div 
                    key={item.id} 
                    role="button"
                    tabIndex={0}
                    className="glass" 
                    style={{ borderRadius: '20px', overflow: 'hidden', display: 'flex', flexDirection: 'column', cursor: 'pointer', transition: 'transform 0.3s' }}
                    onClick={() => setActiveDetailPlan(rawItem)}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActiveDetailPlan(rawItem); } }}
                  >
                    <div style={{ position: 'relative', height: '200px', background: '#222', overflow: 'hidden' }}>
                      <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <span className="phrase-category-tag" style={{ position: 'absolute', top: 15, left: 15, zIndex: 2 }}>{item.tag}</span>
                      
                      {isSoldOut && (
                        <span style={{ position: 'absolute', bottom: 15, left: 15, background: 'rgba(231,76,60,0.95)', color: '#fff', padding: '4px 12px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold', zIndex: 2 }}>
                          <i className="fa-solid fa-circle-exclamation"></i> {isEn ? 'Sold Out' : 'Plně obsazeno'}
                        </span>
                      )}

                      <button 
                        type="button"
                        aria-label={favorites.includes(item.id) ? (isEn ? 'Remove from favorites' : 'Odebrat z oblíbených') : (isEn ? 'Add to favorites' : 'Přidat do oblíbených')}
                        aria-pressed={favorites.includes(item.id)}
                        onClick={(e) => toggleFavorite(item.id, e)} 
                        style={{ position: 'absolute', top: 15, right: 15, zIndex: 2, background: 'rgba(0,0,0,0.5)', border: 'none', color: favorites.includes(item.id) ? '#e74c3c' : '#fff', borderRadius: '50%', width: '36px', height: '36px', cursor: 'pointer' }}
                      >
                        <i className="fa-solid fa-heart"></i>
                      </button>
                    </div>

                    <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <div>
                        <h3 style={{ fontSize: '1.4rem', marginBottom: '0.5rem' }}>{item.title}</h3>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>{item.desc}</p>
                        
                        {/* Interactive Dates Pills / Sold Out Notice */}
                        {isSoldOut ? (
                          <div style={{ margin: '0.8rem 0', background: 'rgba(231,76,60,0.12)', padding: '0.6rem 0.8rem', borderRadius: '10px', border: '1px solid rgba(231,76,60,0.3)', color: '#ff6b6b', fontSize: '0.85rem', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <i className="fa-solid fa-circle-exclamation"></i> {isEn ? 'All dates are currently sold out' : 'Termíny jsou momentálně plně obsazeny'}
                          </div>
                        ) : (
                          <div style={{ margin: '0.8rem 0' }}>
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                              <i className="fa-regular fa-calendar-check" style={{ color: 'var(--accent-color)' }}></i> {isEn ? 'Choose a date:' : 'Vyberte si termín:'}
                            </span>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                              {item.dates.map((d, dIdx) => (
                                <button
                                  key={dIdx}
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    openBooking(item, d, e);
                                  }}
                                  style={{
                                    background: 'rgba(239,35,60,0.12)',
                                    border: '1px solid var(--accent-color)',
                                    color: 'var(--text-main)',
                                    padding: '4px 10px',
                                    borderRadius: '20px',
                                    fontSize: '0.8rem',
                                    fontWeight: 600,
                                    cursor: 'pointer',
                                    transition: 'all 0.2s'
                                  }}
                                  title={isEn ? 'Click to book this date' : 'Klikněte pro rezervaci na tento termín'}
                                >
                                  📅 {d}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>

                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '1rem 0' }}>
                          <span style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent-color)' }}>{item.price.toLocaleString('cs-CZ')} Kč</span>
                          <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}><i className="fa-regular fa-clock"></i> {item.duration}</span>
                        </div>

                        <div style={{ display: 'flex', gap: '10px' }}>
                          {isSoldOut ? (
                            <button 
                              className="btn" 
                              disabled
                              style={{ flex: 1, background: 'rgba(255,255,255,0.1)', color: '#888', cursor: 'not-allowed' }}
                            >
                              {isEn ? 'Sold Out' : 'Obsazeno'}
                            </button>
                          ) : (
                            <button 
                              className="btn btn-primary" 
                              style={{ flex: 1 }}
                              onClick={(e) => openBooking(item, item.dates[0], e)}
                            >
                              <i className="fa-solid fa-calendar-check"></i> {isEn ? 'Book Now' : 'Rezervovat'}
                            </button>
                          )}
                          <button 
                            className="btn" 
                            style={{ background: compareList.includes(item.id) ? 'var(--accent-color)' : 'rgba(255,255,255,0.1)', color: '#fff', border: '1px solid var(--glass-border)' }}
                            onClick={(e) => toggleCompare(item.id, e)}
                            title={isEn ? 'Compare' : 'Porovnat'}
                          >
                            <i className="fa-solid fa-scale-balanced"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}


      {/* Booking & Payment Wizard Modal */}
      {isBookingOpen && (
        <div className="booking-modal active" role="dialog" aria-modal="true" aria-label={isEn ? 'Trip Booking & Payment' : 'Rezervace a platba zájezdu'} onClick={() => setIsBookingOpen(false)}>
          <div className="glass modal-content" style={{ maxWidth: '620px' }} onClick={e => e.stopPropagation()}>
            <button type="button" aria-label={isEn ? 'Close' : 'Zavřít'} className="close-modal" onClick={() => setIsBookingOpen(false)}><i className="fa-solid fa-xmark"></i></button>
            <h3 style={{ marginBottom: '1rem', color: 'var(--accent-color)' }}>{isEn ? 'Trip Booking & Payment' : 'Rezervace & Platba zájezdu'}</h3>

            <div className="step-indicator" style={{ marginBottom: '1.5rem' }}>
              <div className={`step-dot ${bookingStep >= 1 ? 'active' : ''}`}>
                <div className="step-dot-circle">1</div>
                <div className="step-dot-label">{isEn ? 'Date' : 'Termín'}</div>
              </div>
              <div className="step-line"></div>
              <div className={`step-dot ${bookingStep >= 2 ? 'active' : ''}`}>
                <div className="step-dot-circle">2</div>
                <div className="step-dot-label">{isEn ? 'Details' : 'Údaje'}</div>
              </div>
              <div className="step-line"></div>
              <div className={`step-dot ${bookingStep >= 3 ? 'active' : ''}`}>
                <div className="step-dot-circle">3</div>
                <div className="step-dot-label">{isEn ? 'Payment' : 'Platba'}</div>
              </div>
            </div>

            {bookingStep === 4 || bookingSuccess ? (
              <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                <i className="fa-solid fa-circle-check" style={{ fontSize: '3.5rem', color: '#2ecc71', marginBottom: '1rem' }}></i>
                <h2>{isEn ? 'Reservation Confirmed!' : 'Rezervace byla úspěšně přijata!'}</h2>
                <p style={{ color: 'var(--text-muted)', marginTop: '0.5rem', fontSize: '1.05rem' }}>
                  {isEn ? <>Thank you! Confirmation and instructions have been sent to <strong>{bookEmail}</strong>.</> : <>Děkujeme! Potvrzení rezervace a pokyny byly odeslány na e-mail <strong>{bookEmail}</strong>.</>}
                </p>

                {paymentMethod === 'qr' && (
                  <div className="glass" style={{ margin: '1.5rem 0', padding: '1.2rem', textAlign: 'center', background: 'rgba(255,255,255,0.05)', borderRadius: '16px' }}>
                    <h4>{isEn ? 'Bank Transfer Instructions:' : 'Instrukce k platbě převodem:'}</h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: '0.4rem 0' }}>{isEn ? 'Account:' : 'Číslo účtu:'} <strong>2800123456/2010</strong> &bull; VS: <strong>2026001</strong></p>
                    <p style={{ fontSize: '0.9rem', color: 'var(--accent-color)', fontWeight: 'bold' }}>{isEn ? 'Amount due:' : 'Částka k úhradě:'} {selectedPlanPrice.toLocaleString('cs-CZ')} Kč</p>
                  </div>
                )}

                <button className="btn btn-primary" style={{ marginTop: '1rem', padding: '0.8rem 2rem' }} onClick={() => setIsBookingOpen(false)}>
                  {isEn ? 'Close' : 'Zavřít okno'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleFinalizeBooking}>
                {/* Step 1: Select Date */}
                {bookingStep === 1 && (
                  <div className="step-content active">
                    <div className="booking-summary-box" style={{ background: 'rgba(255,255,255,0.04)', padding: '1.2rem', borderRadius: '14px', marginBottom: '1.5rem' }}>
                      <div className="booking-summary-row" style={{ marginBottom: '0.5rem' }}>
                        <span><i className="fa-solid fa-map-location-dot"></i> {isEn ? 'Trip' : 'Zájezd'}</span>
                        <strong style={{ color: 'var(--accent-color)' }}>{selectedPlan}</strong>
                      </div>
                      <div className="booking-summary-row">
                        <span><i className="fa-solid fa-tag"></i> {isEn ? 'Price' : 'Cena'}</span>
                        <strong>{selectedPlanPrice.toLocaleString('cs-CZ')} Kč</strong>
                      </div>
                    </div>

                    <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                      <label htmlFor="booking-date-select" style={{ fontWeight: 600, display: 'block', marginBottom: '0.5rem' }}>
                        <i className="fa-regular fa-calendar-days"></i> {isEn ? 'Select departure date:' : 'Vyberte termín odletu:'}
                      </label>
                      {availableDatesForBooking.length > 0 ? (
                        <select 
                          id="booking-date-select"
                          value={selectedDate} 
                          onChange={e => setSelectedDate(e.target.value)}
                          style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(15,15,25,0.9)', color: '#fff' }}
                        >
                          {availableDatesForBooking.map((d, idx) => (
                            <option key={idx} value={d}>{d}</option>
                          ))}
                        </select>
                      ) : (
                        <input 
                          id="booking-date-select"
                          type="text" 
                          value={selectedDate} 
                          onChange={e => setSelectedDate(e.target.value)} 
                          style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.05)', color: '#fff' }} 
                        />
                      )}
                    </div>

                    <div className="step-nav" style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
                      <button type="button" className="btn btn-primary" onClick={() => setBookingStep(2)}>
                        {isEn ? 'Continue to Details' : 'Pokračovat k údajům'} <i className="fa-solid fa-arrow-right"></i>
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 2: Passenger Details */}
                {bookingStep === 2 && (
                  <div className="step-content active">
                    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '12px', marginBottom: '1rem' }}>
                      <div className="form-group">
                        <label htmlFor="book-name">{isEn ? 'Full Name' : 'Jméno a příjmení'}</label>
                        <input id="book-name" type="text" required value={bookName} onChange={e => setBookName(e.target.value)} placeholder="Jan Novák" style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.05)', color: '#fff' }} />
                      </div>
                      <div className="form-group">
                        <label htmlFor="book-age">{isEn ? 'Age' : 'Věk'}</label>
                        <input id="book-age" type="number" required value={bookAge} onChange={e => setBookAge(e.target.value)} placeholder="30" style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.05)', color: '#fff' }} />
                      </div>
                    </div>
                    <div className="form-group" style={{ marginBottom: '1rem' }}>
                      <label htmlFor="book-email">{isEn ? 'E-mail for confirmation' : 'E-mail pro zaslání potvrzení'}</label>
                      <input id="book-email" type="email" required value={bookEmail} onChange={e => setBookEmail(e.target.value)} placeholder="jan@email.cz" style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.05)', color: '#fff' }} />
                    </div>
                    <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                      <label htmlFor="book-phone">{isEn ? 'Phone Number' : 'Telefonní číslo'}</label>
                      <input id="book-phone" type="tel" required value={bookPhone} onChange={e => setBookPhone(e.target.value)} placeholder="+420 123 456 789" style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.05)', color: '#fff' }} />
                    </div>

                    <div className="step-nav" style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem' }}>
                      <button type="button" className="btn" style={{ background: 'rgba(255,255,255,0.1)', color: '#fff' }} onClick={() => setBookingStep(1)}>
                        <i className="fa-solid fa-arrow-left"></i> {isEn ? 'Back' : 'Zpět'}
                      </button>
                      <button type="button" className="btn btn-primary" onClick={() => { if(bookName && bookEmail && bookPhone) setBookingStep(3); else alert(isEn ? 'Please fill in all fields!' : 'Vyplňte prosím všechna pole!'); }}>
                        {isEn ? 'To Payment' : 'K platbě'} <i className="fa-solid fa-arrow-right"></i>
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 3: Payment Choice */}
                {bookingStep === 3 && (
                  <div className="step-content active">
                    <h4 style={{ marginBottom: '1rem' }}>{isEn ? 'Select Payment Method' : 'Zvolte způsob platby'}</h4>

                    <div style={{ display: 'flex', gap: '10px', marginBottom: '1.2rem' }}>
                      <button 
                        type="button" 
                        className={`mode-tab-btn ${paymentMethod === 'stripe' ? 'active' : ''}`}
                        onClick={() => setPaymentMethod('stripe')}
                        style={{ flex: 1, padding: '0.7rem' }}
                      >
                        <i className="fa-brands fa-stripe fa-lg" style={{ color: '#6772e5' }}></i> {isEn ? 'Card Online (Stripe)' : 'Kartou Online (Stripe)'}
                      </button>
                      <button 
                        type="button" 
                        className={`mode-tab-btn ${paymentMethod === 'qr' ? 'active' : ''}`}
                        onClick={() => setPaymentMethod('qr')}
                        style={{ flex: 1, padding: '0.7rem' }}
                      >
                        <i className="fa-solid fa-qrcode"></i> {isEn ? 'QR Payment / Transfer' : 'QR Platba / Převod'}
                      </button>
                    </div>

                    {paymentMethod === 'stripe' ? (
                      <div className="glass" style={{ padding: '1.2rem', borderRadius: '14px', background: 'rgba(255,255,255,0.03)' }}>
                        <div className="form-group" style={{ marginBottom: '0.8rem' }}>
                          <label htmlFor="card-num" style={{ fontSize: '0.85rem' }}>{isEn ? 'Card Number' : 'Číslo karty'}</label>
                          <input id="card-num" type="text" value={cardNumber} onChange={e => setCardNumber(e.target.value)} style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.4)', color: '#fff' }} />
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                          <div className="form-group">
                            <label htmlFor="card-exp" style={{ fontSize: '0.85rem' }}>{isEn ? 'Expiry' : 'Platnost'}</label>
                            <input id="card-exp" type="text" value={cardExpiry} onChange={e => setCardExpiry(e.target.value)} style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.4)', color: '#fff' }} />
                          </div>
                          <div className="form-group">
                            <label htmlFor="card-cvc" style={{ fontSize: '0.85rem' }}>CVC / CVV</label>
                            <input id="card-cvc" type="password" value={cardCvc} onChange={e => setCardCvc(e.target.value)} style={{ width: '100%', padding: '0.6rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(0,0,0,0.4)', color: '#fff' }} />
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="glass" style={{ padding: '1.2rem', borderRadius: '14px', textAlign: 'center', background: 'rgba(255,255,255,0.03)' }}>
                        <div style={{ background: '#fff', padding: '10px', display: 'inline-block', borderRadius: '12px', marginBottom: '0.8rem' }}>
                          {/* QR Code image simulation */}
                          <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=SPD*1.0*ACC:CZ6808000000001234567890*AM:49900.00*CC:CZK*MSG:TedovaAsia" alt="QR Platba" style={{ width: '130px', height: '130px' }} />
                        </div>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: 0 }}>
                          {isEn ? 'Scan the QR code in your mobile banking app.' : 'Naskenujte QR kód ve své bankovní aplikaci (Česká spořitelna, AirBank, ČSOB, KB atd.).'}
                        </p>
                      </div>
                    )}

                    <div className="step-nav" style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem' }}>
                      <button type="button" className="btn" style={{ background: 'rgba(255,255,255,0.1)', color: '#fff' }} onClick={() => setBookingStep(2)}>
                        <i className="fa-solid fa-arrow-left"></i> {isEn ? 'Back' : 'Zpět'}
                      </button>
                      <button type="submit" className="btn btn-primary" disabled={isProcessingPayment} style={{ padding: '0.8rem 1.8rem' }}>
                        {isProcessingPayment ? <><i className="fa-solid fa-spinner fa-spin"></i> {isEn ? 'Processing...' : 'Zpracovávám...'}</> : <><i className="fa-solid fa-lock"></i> {isEn ? 'Pay' : 'Zaplatit'} {selectedPlanPrice.toLocaleString('cs-CZ')} Kč</>}
                      </button>
                    </div>
                  </div>
                )}
              </form>
            )}
          </div>
        </div>
      )}
      {/* Photo Lightbox Modal */}
      {lightboxPhoto && (
        <div
          onClick={() => setLightboxPhoto(null)}
          style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            background: 'rgba(0,0,0,0.92)',
            display: 'flex', flexDirection: 'column',
            alignItems: 'center', justifyContent: 'center',
            padding: '1.5rem',
            animation: 'fadeIn 0.2s ease'
          }}
        >
          <button
            onClick={() => setLightboxPhoto(null)}
            style={{
              position: 'fixed', top: '1.2rem', right: '1.4rem',
              background: 'rgba(255,255,255,0.12)',
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#fff', borderRadius: '50%',
              width: '44px', height: '44px',
              fontSize: '1.2rem', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              backdropFilter: 'blur(8px)',
              transition: 'background 0.2s'
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,35,60,0.6)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
            title="Zavřít (ESC)"
          >
            <i className="fa-solid fa-xmark"></i>
          </button>

          <img
            src={lightboxPhoto.src}
            alt={lightboxPhoto.caption}
            onClick={e => e.stopPropagation()}
            style={{
              maxWidth: '90vw', maxHeight: '82vh',
              objectFit: 'contain',
              borderRadius: '16px',
              boxShadow: '0 24px 80px rgba(0,0,0,0.8)'
            }}
          />

          {lightboxPhoto.caption && (
            <div
              onClick={e => e.stopPropagation()}
              style={{
                marginTop: '1rem',
                display: 'flex', alignItems: 'center', gap: '8px',
                color: '#fff', fontSize: '1rem', fontWeight: 600
              }}
            >
              <i className="fa-solid fa-location-dot" style={{ color: 'var(--accent-color)' }}></i>
              {lightboxPhoto.caption}
            </div>
          )}

          <div style={{ marginTop: '0.5rem', color: 'rgba(255,255,255,0.35)', fontSize: '0.75rem' }}>
            Klikněte mimo obrázek nebo stiskněte <kbd style={{ background: 'rgba(255,255,255,0.1)', padding: '1px 6px', borderRadius: '4px' }}>ESC</kbd> pro zavření
          </div>
        </div>
      )}

      {/* Floating Compare Button */}
      {compareList.length > 0 && !activeDetailPlan && !isCompareModalOpen && (
        <div style={{ position: 'fixed', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', zIndex: 900 }}>
          <button 
            className="btn btn-primary" 
            style={{ padding: '1rem 2rem', borderRadius: '30px', boxShadow: '0 10px 30px rgba(239,35,60,0.4)', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '10px' }}
            onClick={() => setIsCompareModalOpen(true)}
          >
            <i className="fa-solid fa-scale-balanced"></i> Porovnat vybrané ({compareList.length})
          </button>
        </div>
      )}

      {/* Compare Modal */}
      {isCompareModalOpen && (
        <div 
          className="cms-modal active" 
          onClick={() => setIsCompareModalOpen(false)}
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(8px)', zIndex: 1000 }}
        >
          <div 
            className="glass" 
            style={{ width: '100%', maxWidth: '1200px', maxHeight: '90vh', overflowY: 'auto', padding: '2rem', borderRadius: '24px', position: 'relative' }} 
            onClick={e => e.stopPropagation()}
          >
            <button 
              onClick={() => setIsCompareModalOpen(false)} 
              style={{ position: 'absolute', top: '20px', right: '20px', background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', width: '40px', height: '40px', borderRadius: '50%', fontSize: '1.2rem', cursor: 'pointer' }}
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
            <h2 style={{ marginBottom: '2rem', fontSize: '1.8rem' }}><i className="fa-solid fa-scale-balanced" style={{ color: 'var(--accent-color)' }}></i> Porovnání zájezdů</h2>
            
            {(() => {
              const allComparedCities = Array.from(new Set(
                compareList.flatMap(id => {
                  const p = itineraries.find(it => it.id === id);
                  return p ? (p.cities || []) : [];
                })
              )).sort();

              return (
                <div style={{ display: 'grid', gridTemplateColumns: `repeat(${compareList.length}, minmax(280px, 1fr))`, gap: '1.5rem' }}>
                  {compareList.map(id => {
                    const plan = itineraries.find(it => it.id === id);
                    if (!plan) return null;
                    return (
                      <div key={id} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)', borderRadius: '16px', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ height: '180px', position: 'relative' }}>
                          <img src={plan.image} alt={plan.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          <button 
                            onClick={() => setCompareList(prev => prev.filter(p => p !== id))} 
                            style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(231,76,60,0.9)', border: 'none', color: '#fff', borderRadius: '50%', width: '32px', height: '32px', cursor: 'pointer' }}
                            title="Odebrat z porovnání"
                          >
                            <i className="fa-solid fa-trash"></i>
                          </button>
                        </div>
                        <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                          <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem', minHeight: '60px' }}>{plan.title}</h3>
                          <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--accent-color)', marginBottom: '1.5rem' }}>
                            {plan.price.toLocaleString('cs-CZ')} Kč
                          </div>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', fontSize: '0.95rem', flex: 1 }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>
                              <span style={{ color: 'var(--text-muted)' }}>Délka:</span>
                              <span style={{ fontWeight: 600 }}>{plan.duration}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>
                              <span style={{ color: 'var(--text-muted)' }}>Země:</span>
                              <span style={{ fontWeight: 600 }}>{plan.country}</span>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>
                              <span style={{ color: 'var(--text-muted)' }}>Styl:</span>
                              <span style={{ fontWeight: 600 }}>{plan.tag}</span>
                            </div>
                            
                            <div style={{ marginTop: '0.8rem' }}>
                              <span style={{ color: 'var(--text-muted)', display: 'block', marginBottom: '0.8rem', fontWeight: 'bold' }}>Města v programu:</span>
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                {allComparedCities.map(city => {
                                  const includesCity = (plan.cities || []).includes(city);
                                  return (
                                    <div key={city} style={{ display: 'flex', alignItems: 'center', gap: '8px', color: includesCity ? '#fff' : 'rgba(255,255,255,0.3)' }}>
                                      {includesCity ? (
                                        <i className="fa-solid fa-check" style={{ color: '#2ecc71', width: '16px' }}></i>
                                      ) : (
                                        <i className="fa-solid fa-xmark" style={{ color: '#e74c3c', width: '16px' }}></i>
                                      )}
                                      <span style={{ textDecoration: includesCity ? 'none' : 'line-through' }}>{city}</span>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                          
                          <button 
                            className="btn btn-primary" 
                            style={{ width: '100%', marginTop: '2rem' }}
                            onClick={() => {
                              setIsCompareModalOpen(false);
                              setActiveDetailPlan(plan);
                            }}
                          >
                            Detail zájezdu
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })()}
            {compareList.length === 0 && (
              <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                Nebyly vybrány žádné zájezdy k porovnání.
              </div>
            )}
          </div>
        </div>
      )}

      {/* Custom Itinerary Builder Modal */}
      {isCustomBuilderOpen && (
        <div className="booking-modal active" role="dialog" aria-modal="true" aria-label={isEn ? 'Build Custom Itinerary' : 'Sestavit vlastní itinerář'} onClick={() => setIsCustomBuilderOpen(false)}>
          <div className="glass modal-content" style={{ maxWidth: '680px', maxHeight: '90vh', overflowY: 'auto' }} onClick={e => e.stopPropagation()}>
            <button type="button" aria-label={isEn ? 'Close' : 'Zavřít'} className="close-modal" onClick={() => setIsCustomBuilderOpen(false)}><i className="fa-solid fa-xmark"></i></button>
            <h3 style={{ marginBottom: '0.4rem', color: 'var(--accent-color)' }}>
              <i className="fa-solid fa-wand-magic-sparkles"></i> {isEn ? 'Build Custom Itinerary' : 'Sestavit vlastní itinerář'}
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.2rem' }}>
              {isEn ? 'Combine cities, duration, and travel style, and let AI generate your day-by-day program.' : 'Nakombinujte si města, délku a styl cesty a nechte si vygenerovat program pomocí AI.'}
            </p>

            <form onSubmit={handleSaveCustomItinerary}>
              <div className="form-group" style={{ marginBottom: '1rem' }}>
                <label htmlFor="custom-title">{isEn ? 'Your Itinerary Title' : 'Název vašeho itineráře'}</label>
                <input
                  id="custom-title"
                  type="text"
                  value={customTitle}
                  onChange={e => setCustomTitle(e.target.value)}
                  placeholder={isEn ? 'e.g. My Spring Trip to Japan' : 'Např. Moje jarní cesta po Japonsku'}
                  style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(255,255,255,0.05)', color: '#fff' }}
                />
              </div>

              <div className="custom-builder-row" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 160px), 1fr))', gap: '12px', marginBottom: '1rem' }}>
                <div className="form-group">
                  <label htmlFor="custom-country">{isEn ? 'Country' : 'Země'}</label>
                  <select id="custom-country" value={customCountry} onChange={e => setCustomCountry(e.target.value)} style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(15,15,25,0.9)', color: '#fff' }}>
                    <option value="Japonsko 🇯🇵">{isEn ? 'Japan 🇯🇵' : 'Japonsko 🇯🇵'}</option>
                    <option value="Jižní Korea 🇰🇷">{isEn ? 'South Korea 🇰🇷' : 'Jižní Korea 🇰🇷'}</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="custom-duration">{isEn ? 'Duration' : 'Délka cesty'}</label>
                  <select id="custom-duration" value={customDuration} onChange={e => setCustomDuration(e.target.value)} style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(15,15,25,0.9)', color: '#fff' }}>
                    <option value="7 dní">{isEn ? '7 days' : '7 dní'}</option>
                    <option value="10 dní">{isEn ? '10 days' : '10 dní'}</option>
                    <option value="12 dní">{isEn ? '12 days' : '12 dní'}</option>
                    <option value="14 dní">{isEn ? '14 days' : '14 dní'}</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="custom-tag">{isEn ? 'Style' : 'Styl'}</label>
                  <select id="custom-tag" value={customTag} onChange={e => setCustomTag(e.target.value)} style={{ width: '100%', padding: '0.7rem', borderRadius: '8px', border: '1px solid var(--glass-border)', background: 'rgba(15,15,25,0.9)', color: '#fff' }}>
                    <option value="poznávací">{isEn ? 'Sightseeing' : 'Poznávací'}</option>
                    <option value="pro nováčky">{isEn ? 'For beginners' : 'Pro nováčky'}</option>
                    <option value="zábava">{isEn ? 'Entertainment' : 'Zábava'}</option>
                    <option value="adrenalin">{isEn ? 'Adrenaline' : 'Adrenalin'}</option>
                  </select>
                </div>
              </div>

              <div className="form-group" style={{ marginBottom: '1.2rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem' }}>{isEn ? 'Route stops (displayed on the interactive map):' : 'Zastávky na trase (vykreslí se na interaktivní mapě):'}</label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  {Object.keys(cityCoords).map(city => {
                    const active = customCities.includes(city);
                    return (
                      <button
                        key={city}
                        type="button"
                        onClick={() => toggleCustomCity(city)}
                        style={{
                          padding: '6px 12px',
                          borderRadius: '20px',
                          border: active ? '1px solid var(--accent-color)' : '1px solid var(--glass-border)',
                          background: active ? 'var(--accent-color)' : 'rgba(255,255,255,0.06)',
                          color: '#fff',
                          fontSize: '0.85rem',
                          cursor: 'pointer'
                        }}
                      >
                        {active ? '✓ ' : '+ '}{city}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div style={{ marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                <label style={{ fontWeight: 600 }}>{isEn ? 'Day-by-Day Program:' : 'Program den po dni:'}</label>
                <button
                  type="button"
                  className="btn"
                  onClick={handleGenerateAiDays}
                  disabled={isGeneratingAiPlan}
                  style={{ background: 'rgba(239,35,60,0.18)', border: '1px solid var(--accent-color)', color: '#fff', padding: '6px 14px', fontSize: '0.85rem' }}
                >
                  {isGeneratingAiPlan ? <><i className="fa-solid fa-spinner fa-spin"></i> {isEn ? 'Generating with Gemini AI...' : 'Generuji přes Gemini AI...'}</> : <><i className="fa-solid fa-robot"></i> {isEn ? 'Generate Program with AI' : 'Vygenerovat program pomocí AI'}</>}
                </button>
              </div>

              {aiPlanError && (
                <div role="alert" style={{ marginBottom: '1rem', padding: '0.8rem', borderRadius: '10px', background: 'rgba(231, 76, 60, 0.14)', border: '1px solid #e74c3c', color: '#ff8a80', fontSize: '0.85rem' }}>
                  <i className="fa-solid fa-triangle-exclamation"></i> {aiPlanError}
                </div>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '1.5rem' }}>
                {customDays.map((d, idx) => (
                  <div key={idx} style={{ background: 'rgba(255,255,255,0.04)', padding: '0.8rem', borderRadius: '12px', borderLeft: '3px solid var(--accent-color)' }}>
                    <div style={{ fontWeight: 700, color: 'var(--accent-color)', fontSize: '0.85rem' }}>{d.day} – {d.title}</div>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '2px' }}>{d.desc}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                <button type="button" className="btn" style={{ background: 'rgba(255,255,255,0.1)', color: '#fff' }} onClick={() => setIsCustomBuilderOpen(false)}>
                  {isEn ? 'Cancel' : 'Zrušit'}
                </button>
                <button type="submit" className="btn btn-primary">
                  <i className="fa-solid fa-check"></i> {isEn ? 'Save & View Itinerary' : 'Uložit a zobrazit itinerář'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
