import React, { createContext, useContext, useState, useEffect } from 'react';
import { db, collection, getDocs, setDoc, doc, deleteDoc } from '../firebase';

const DataContext = createContext();

const DATA_VERSION = '7'; // bump this whenever INITIAL data changes

const INITIAL_ITINERARIES = [
  {
    id: 'jp-gold',
    title: 'Zlatý okruh Japonskem (14 dní)',
    tag: 'pro nováčky',
    country: 'Japonsko 🇯🇵',
    duration: '14 dní',
    price: 64900,
    image: 'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/tokyo-japan.jpg',
    desc: 'Tokio, Kjótó, Ósaka, Fudži a Nara. Nejpopulárnější trasa pro první návštěvu Japonska.',
    dates: ['14. 5. - 28. 5. 2026', '1. 9. - 15. 9. 2026'],
    cities: ['Tokyo', 'Fuji (Kawaguchiko)', 'Kyoto', 'Nara', 'Osaka', 'Hiroshima'],
    photos: [
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/tokyo-japan.jpg',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Asakusa.jpg',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Fuji.png',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Kyoto-Fushimi.jpg',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Kyoto-Arashiyama.jpg',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Kyoto-Kiyomizu.jpg',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Kyoto-Nara.jpg',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Osaka-dotonbori.jpg',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Himeji.jpg'
    ],
    accommodation: {
      hotels: [
        { city: 'Tokio', name: 'Hotel Shinjuku Granbell', pricePerNight: 3200 },
        { city: 'Kawaguchiko (Fudži)', name: 'Fuji Marriott Resort', pricePerNight: 4100 },
        { city: 'Kjóto', name: 'Ryokan Arashiyama Benkei', pricePerNight: 2900 },
        { city: 'Ósaka', name: 'Dormy Inn Namba', pricePerNight: 2200 },
        { city: 'Hirošima', name: 'Sheraton Grand Hiroshima', pricePerNight: 2500 }
      ],
      included: [
        'Letenky Praha – Tokio – Praha (economy)',
        'Ubytování ve 3–4* hotelech (13 nocí)',
        'Snídaně každý den',
        'Průvodce po celou dobu zájezdu',
        'Bullet train (Šinkansen) Tokio – Kjóto',
        'Vstupné na Fudži, Hrad Himeji a Chrám Senso-ji'
      ],
      notIncluded: [
        'Obědy a večeře',
        'Osobní výdaje a suvenýry',
        'Cestovní pojištění',
        'Víza (Japonsko – bezvisový styk pro ČR)'
      ]
    },
    days: [
      { day: 'Den 1', title: 'Odlet z Prahy/Vídně', desc: 'Sraz na letišti, odbavení a let do Tokia.' },
      { day: 'Den 2', title: 'Přílet do Tokia & Shibuya', desc: 'Ubytování v hotelu, slavná křižovatka Shibuya.' },
      { day: 'Den 3', title: 'Historické & Moderní Tokio', desc: 'Chrám Senso-ji, Akihabara a výhled z Tokyo Tower.' },
      { day: 'Den 4', title: 'Výlet k hoře Fudži (Kawaguchiko)', desc: 'Jezero Kawaguchiko a pagoda Chureito.' },
      { day: 'Den 5-8', title: 'Kjótó & Chrámy', desc: 'Šinkansenem do Kjótó. Zlatý pavilon a Fushimi Inari.' },
      { day: 'Den 9-11', title: 'Nara & Kulinářská Ósaka', desc: 'Jelínci v Naru a gurmánská čtvrť Dotonbori v Ósace.' },
      { day: 'Den 12-13', title: 'Hirošima & Ostrov Mijadžima', desc: 'Památník míru a plovoucí brána Torii.' },
      { day: 'Den 14', title: 'Návrat do ČR', desc: 'Poslední nákupy suvenýrů a odlet domů.' }
    ]
  },
  {
    id: 'kr-seoul',
    title: 'Korejská metropole & Historie (10 dní)',
    tag: 'poznávací',
    country: 'Jižní Korea 🇰🇷',
    duration: '10 dní',
    price: 49900,
    image: 'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Seoul.jpg',
    desc: 'Soul, Pusan, historické Gyeongju a ostrov Jeju. Spojení historie s K-popem a gastronomií.',
    dates: ['1. 6. - 10. 6. 2026', '10. 10. - 20. 10. 2026'],
    cities: ['Soul (Seoul)', 'Pusan (Busan)', 'Čedžu (Jeju)'],
    photos: [
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Seoul.jpg'
    ],
    accommodation: {
      hotels: [
        { city: 'Soul', name: 'Hotel Lotte City Mapo', pricePerNight: 2300 },
        { city: 'Pusan', name: 'Hotel Haeundae', pricePerNight: 1900 }
      ],
      included: [
        'Letenky Praha – Soul – Praha (economy)',
        'Ubytování ve 3–4* hotelech (9 nocí)',
        'Snídaně každý den',
        'Průvodce po celou dobu zájezdu',
        'Vysokorychlostní vlak KTX Soul – Pusan',
        'Vstup do paláce Gyeongbokgung'
      ],
      notIncluded: [
        'Obědy a večeře',
        'Osobní výdaje a suvenýry',
        'Cestovní pojištění',
        'Hanbok oblečení na pronájem'
      ]
    },
    days: [
      { day: 'Den 1', title: 'Odlet z Prahy', desc: 'Příprava a let do Soulu.' },
      { day: 'Den 2', title: 'Přílet do Soulu & Myeongdong', desc: 'Procházka nákupní a gurmánskou čtvrtí Myeongdong.' },
      { day: 'Den 3', title: 'Královský palác Gyeongbokgung', desc: 'Návštěva paláce v tradičním oděvu Hanbok.' },
      { day: 'Den 4-6', title: 'Rychlovlakem KTX do Pusanu', desc: 'Pláž Haeundae a barevná vesnice Gamcheon.' },
      { day: 'Den 7-9', title: 'Ostrov Čedžu (Jeju)', desc: 'Přelet na sopečný ostrov Jeju.' },
      { day: 'Den 10', title: 'Návrat do ČR', desc: 'Odlet ze Soulu zpět do Prahy.' }
    ]
  },
  {
    id: 'jp-anime',
    title: 'Akihabara & Pop-Kultura (12 dní)',
    tag: 'zábava',
    country: 'Japonsko 🇯🇵',
    duration: '12 dní',
    price: 58900,
    image: 'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Akihabara.jpg',
    desc: 'Anime, pokémoni, herny v Akihabaře a zábavní park Universal Studios v Ósace.',
    dates: [], // Obsazeno pro ukázku plně obsazeného termínu
    cities: ['Tokyo', 'Kyoto', 'Osaka'],
    photos: [
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Akihabara.jpg',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/SubwayTokyo.png',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Tokyo_Asakusa_Kannon.jpg',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Osaka-castle.jpg',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Osaka-shinsekai.jpg'
    ],
    accommodation: {
      hotels: [
        { city: 'Tokio', name: 'APA Hotel Shinjuku Kabukicho Tower', pricePerNight: 2600 },
        { city: 'Kjóto', name: 'Super Hotel Kyoto', pricePerNight: 1800 },
        { city: 'Ósaka', name: 'Dormy Inn Premium Namba', pricePerNight: 2200 }
      ],
      included: [
        'Letenky Praha – Tokio – Praha (economy)',
        'Ubytování ve 3–4* hotelech (11 nocí)',
        'Snídaně každý den',
        'Průvodce po celou dobu zájezdu',
        'Vstup do Pokémon Center Tokyo',
        'Vstup do Universal Studios Japan Ósaka'
      ],
      notIncluded: [
        'Obědy a večeře',
        'Aktivity v herních hernách (mince)',
        'Osobní výdaje a suvenýry',
        'Cestovní pojištění'
      ]
    },
    days: [
      { day: 'Den 1-4', title: 'Tokijský pop-kulturní ráj', desc: 'Akihabara, Pokémon Center, Ghibli Museum, Harajuku.' },
      { day: 'Den 5-8', title: 'Kjótó & Nintendo world', desc: 'Kjótó a výlet do nového Super Nintendo World.' },
      { day: 'Den 9-11', title: 'Ósaka Universal Studios', desc: 'Zábava v Universal Studios Japan.' },
      { day: 'Den 12', title: 'Odlet zpět', desc: 'Návrat do ČR.' }
    ]
  },
  {
    id: 'jp-kr-xmas',
    title: 'Vánoční Japonsko a Korea (16 dní)',
    tag: 'poznávací',
    country: 'Japonsko 🇯🇵 & Jižní Korea 🇰🇷',
    duration: '16 dní',
    price: 72900,
    image: 'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Osaka-dotonbori.jpg',
    desc: 'Zažijte kouzelné Vánoce v Kjótu, Silvestr v neonovém Tokiu a přivítejte Nový rok v jihokorejském Soulu.',
    dates: ['20. 12. 2026 - 4. 1. 2027'],
    cities: ['Soul (Seoul)', 'Osaka', 'Kyoto', 'Tokyo'],
    photos: [
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Osaka-dotonbori.jpg',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Osaka-castle.jpg',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Kyoto-Fushimi.jpg',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Kyoto-Kiyomizu.jpg',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/tokyo-japan.jpg',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Asakusa.jpg',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Seoul.jpg'
    ],
    accommodation: {
      hotels: [
        { city: 'Ósaka', name: 'Dormy Inn Premium Namba', pricePerNight: 2400 },
        { city: 'Kjóto', name: 'Ryokan Arashiyama Benkei', pricePerNight: 2900 },
        { city: 'Tokio', name: 'Hotel Shinjuku Granbell', pricePerNight: 3300 },
        { city: 'Soul', name: 'Hotel Lotte City Mapo', pricePerNight: 2400 }
      ],
      included: [
        'Letenky Praha – Soul – Ósaka / Tokio – Soul – Praha',
        'Ubytování ve 3–4* hotelech (14 nocí)',
        'Snídaně každý den',
        'Průvodce po celou dobu zájezdu',
        'Přesuny rychlovlakem Šinkansen (Ósaka – Kjóto – Tokio)',
        'Silvestrovský program v Tokiu a novoroční prohlídka Soulu'
      ],
      notIncluded: [
        'Obědy a večeře',
        'Osobní výdaje a suvenýry',
        'Cestovní pojištění'
      ]
    },
    days: [
      { day: 'Den 1 (20. 12.)', title: 'Odlet z Prahy', desc: 'Sraz na letišti v Praze, odbavení a odlet do Asie.' },
      { day: 'Den 2 (21. 12.)', title: 'Přílet do Soulu a přelet do Ósaky', desc: 'Přílet na letiště Incheon v Soulu a navazující přelet do japonské Ósaky, ubytování.' },
      { day: 'Den 3 (22. 12.)', title: 'Ósaka – Hrad & Dotonbori', desc: 'Prohlídka Ósaského hradu, čtvrti Shinsekai a večerní gurmánské uličky Dotonbori.' },
      { day: 'Den 4 (23. 12.)', title: 'Ósaka – Moderní metropole', desc: 'Umeda Sky Building, tržnice Kuromon a vánoční atmosféra v ulicích Ósaky.' },
      { day: 'Den 5 (24. 12.)', title: 'Přesun Ósaka → Kjóto (Štědrý den)', desc: 'Ranní přejezd do Kjóta, procházka historickou čtvrtí Gion a štědrovečerní večeře.' },
      { day: 'Den 6 (25. 12.)', title: 'Kjóto – Fushimi Inari & Kiyomizu-dera', desc: 'Tisíce rumělkových bran Fushimi Inari a slavný dřevěný chrám Kiyomizu-dera.' },
      { day: 'Den 7 (26. 12.)', title: 'Kjóto – Arashiyama & Zlatý pavilon', desc: 'Bambusový háj Arashiyama a ikonický Zlatý pavilon Kinkaku-dži.' },
      { day: 'Den 8 (27. 12.)', title: 'Šinkansenem Kjóto → Tokio', desc: 'Přesun rychlovlakem Šinkansen do Tokia, večerní Shinjuku.' },
      { day: 'Den 9 (28. 12.)', title: 'Tokio – Asakusa & Akihabara', desc: 'Nejstarší chrám Sensó-dži v Asakuse, plavba kolem Sumida parku a elektro-čtvrť Akihabara.' },
      { day: 'Den 10 (29. 12.)', title: 'Tokio – Shibuya & Harajuku', desc: 'Svatyně Meidži, módní čtvrť Harajuku a nejrušnější křižovatka světa Shibuya.' },
      { day: 'Den 11 (30. 12.)', title: 'Tokio – Odaiba & Tokyo Tower', desc: 'Futuristický ostrov Odaiba, rybí trh Tsukiji a noční výhled z Tokyo Tower.' },
      { day: 'Den 12 (31. 12.)', title: 'Silvestr v Tokiu', desc: 'Volnější program, nákupy a tradiční japonské oslavy příchodu Nového roku (Hatsumóde).' },
      { day: 'Den 13 (1. 1.)', title: 'Přelet Tokio → Soul', desc: 'Novoroční přelet z Tokia do jihokorejského hlavního města Soulu, ubytování.' },
      { day: 'Den 14 (2. 1.)', title: 'Soul – Královské paláce & Bukchon', desc: 'Palác Gyeongbokgung, tradiční vesnička Bukchon Hanok a čtvrť Insadong.' },
      { day: 'Den 15 (3. 1.)', title: 'Soul – N Seoul Tower & Myeongdong', desc: 'Výhled z věže Namsan, nákupy kosmetiky, street food v Myeongdongu a korejské BBQ.' },
      { day: 'Den 16 (4. 1.)', title: 'Odlet ze Soulu domů', desc: 'Rozloučení s Koreou, transfer na letiště Incheon a odlet zpět do Prahy.' }
    ]
  },
  {
    id: 'jp-summer-gym',
    title: 'Letní Japonsko: Od Tokia po Hirošimu + Fitness & Onseny (17 dní)',
    tag: 'adrenalin',
    country: 'Japonsko 🇯🇵',
    duration: '17 dní',
    price: 74900,
    image: 'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Fuji.png',
    desc: 'Velká letní jízda Japonskem pro aktivní cestovatele: Tokio, hora Fudži, Kjóto, Nara, Ósaka a Hirošima s možností tréninku v japonských gymech.',
    dates: ['27. 8. - 12. 9. 2026'],
    cities: ['Tokyo', 'Fuji (Kawaguchiko)', 'Kyoto', 'Nara', 'Osaka', 'Hiroshima'],
    photos: [
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Fuji.png',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/tokyo-japan.jpg',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Asakusa.jpg',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Kyoto-Fushimi.jpg',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Kyoto-Nara.jpg',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Osaka-dotonbori.jpg'
    ],
    accommodation: {
      hotels: [
        { city: 'Tokio', name: 'Hotel Shinjuku Granbell (s fitness)', pricePerNight: 3100 },
        { city: 'Fudži (Kawaguchiko)', name: 'Fuji Onsen Resort', pricePerNight: 3800 },
        { city: 'Kjóto', name: 'Hotel Granvia Kyoto', pricePerNight: 2800 },
        { city: 'Ósaka', name: 'Dormy Inn Namba', pricePerNight: 2300 },
        { city: 'Hirošima', name: 'Sheraton Grand Hiroshima', pricePerNight: 2500 }
      ],
      included: [
        'Letenky Praha – Tokio / Hirošima – Praha',
        'Ubytování ve 3–4* hotelech s dostupným gymem či onsenem (15 nocí)',
        'Snídaně každý den',
        'Průvodce po celou dobu zájezdu',
        'Přesuny rychlovlaky Šinkansen po celé trase',
        'Vstupy do vybraných chrámů a památek'
      ],
      notIncluded: [
        'Obědy a večeře',
        'Jednorázové vstupy do prémiových fitness center (Gold’s Gym Tokyo apod.)',
        'Osobní výdaje a cestovní pojištění'
      ]
    },
    days: [
      { day: 'Den 1 (27. 8.)', title: 'Odlet z Prahy', desc: 'Sraz na letišti v Praze a odlet do Tokia.' },
      { day: 'Den 2 (28. 8.)', title: 'Přílet do Tokia', desc: 'Přílet do Tokia, ubytování v hotelu a večerní aklimatizace.' },
      { day: 'Den 3 (29. 8.)', title: 'Tokio – Shibuya & Harajuku', desc: 'Křižovatka Shibuya, svatyně Meidži, Harajuku a možnost návštěvy místního gymu.' },
      { day: 'Den 4 (30. 8.)', title: 'Tokio – Asakusa & Akihabara', desc: 'Historický chrám Sensó-dži, Tokyo Skytree a herní čtvrť Akihabara.' },
      { day: 'Den 5 (31. 8.)', title: 'Tokio – Shinjuku & Tsukiji', desc: 'Rybí trh Tsukiji, zahrady Shinjuku Gyoen a noční neonové Shinjuku.' },
      { day: 'Den 6 (1. 9.)', title: 'Tokio – Odaiba & Roppongi', desc: 'Moderní ostrov Odaiba, teamLab Planets a večerní vyhlídka v Roppongi.' },
      { day: 'Den 7 (2. 9.)', title: 'Přesun Tokio → Fudži', desc: 'Přejezd k jezeru Kawaguchiko pod horou Fudži, relax v tradičním onsenu.' },
      { day: 'Den 8 (3. 9.)', title: 'Hora Fudži & Pagoda Chureito', desc: 'Výšlap k pagodě Chureito a panoramatické výhledy na posvátnou horu Fudži.' },
      { day: 'Den 9 (4. 9.)', title: 'Přesun Fudži → Kjóto', desc: 'Přejezd Šinkansenem do bývalého císařského města Kjóto, večerní Gion.' },
      { day: 'Den 10 (5. 9.)', title: 'Kjóto – Chrámy & Bambusový háj', desc: 'Fushimi Inari, Zlatý pavilon a bambusový háj v Arashiyamě.' },
      { day: 'Den 11 (6. 9.)', title: 'Kjóto & Výlet do Nary', desc: 'Celodenní výlet do Nary za volně žijícími jelínky a obřím Buddhou v chrámu Tódaidži.' },
      { day: 'Den 12 (7. 9.)', title: 'Přesun Kjóto → Ósaka', desc: 'Krátký přejezd do Ósaky, prohlídka Ósaského hradu a večerní Dotonbori.' },
      { day: 'Den 13 (8. 9.)', title: 'Ósaka – Street Food & Shinsekai', desc: 'Tržnice Kuromon, retro čtvrť Shinsekai s věží Tsutenkaku a ochutnávka takoyaki.' },
      { day: 'Den 14 (9. 9.)', title: 'Přesun Ósaka → Hirošima', desc: 'Rychlovlakem Šinkansen do Hirošimy, návštěva Památníku míru (Atomic Bomb Dome).' },
      { day: 'Den 15 (10. 9.)', title: 'Hirošima & Ostrov Mijadžima', desc: 'Trajektem na posvátný ostrov Mijadžima k plovoucí bráně Torii svatyně Icukušima.' },
      { day: 'Den 16 (11. 9.)', title: 'Odlet z Hirošimy', desc: 'Poslední nákupy suvenýrů, přesun na letiště a odlet z Hirošimy.' },
      { day: 'Den 17 (12. 9.)', title: 'Přílet domů', desc: 'Návrat zpět do České republiky.' }
    ]
  },
  {
    id: 'jp-kanazawa',
    title: 'Samurajská cesta: Ósaka, Kjóto, Kanazawa & Tokio (16 dní)',
    tag: 'poznávací',
    country: 'Japonsko 🇯🇵',
    duration: '16 dní',
    price: 69900,
    image: 'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Himeji.jpg',
    desc: 'Poznejte Japonsko od kulinářské Ósaky a bílého hradu Himeji přes chrámy v Kjótu a samurajskou Kanazawu až po moderní Tokio.',
    dates: ['4. 9. - 19. 9. 2026'],
    cities: ['Osaka', 'Himeji', 'Kyoto', 'Nara', 'Kanazawa', 'Tokyo'],
    photos: [
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Himeji.jpg',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Osaka-castle.jpg',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Osaka-dotonbori.jpg',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Kyoto-Fushimi.jpg',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Kyoto-Nara.jpg',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/tokyo-japan.jpg'
    ],
    accommodation: {
      hotels: [
        { city: 'Ósaka', name: 'Dormy Inn Premium Namba', pricePerNight: 2300 },
        { city: 'Kjóto', name: 'Ryokan Arashiyama Benkei', pricePerNight: 2900 },
        { city: 'Kanazawa', name: 'Hotel Intergate Kanazawa', pricePerNight: 2400 },
        { city: 'Tokio', name: 'Hotel Shinjuku Granbell', pricePerNight: 3200 }
      ],
      included: [
        'Letenky Praha – Ósaka / Tokio – Praha',
        'Ubytování ve 3–4* hotelech (14 nocí)',
        'Snídaně každý den',
        'Průvodce po celou dobu zájezdu',
        'Jízdenky na rychlovlaky Šinkansen (včetně trasy Hokuriku přes Kanazawu)',
        'Vstupné na hrad Himeji a do zahrad Kenroku-en v Kanazawě'
      ],
      notIncluded: [
        'Obědy a večeře',
        'Osobní výdaje a suvenýry',
        'Cestovní pojištění'
      ]
    },
    days: [
      { day: 'Den 1 (4. 9.)', title: 'Odlet z Prahy', desc: 'Sraz na letišti v Praze a odlet do Japonska.' },
      { day: 'Den 2 (5. 9.)', title: 'Přílet do Ósaky', desc: 'Přílet na letiště Kansai v Ósace, přesun na hotel a večerní procházka.' },
      { day: 'Den 3 (6. 9.)', title: 'Ósaka – Hrad & Dotonbori', desc: 'Prohlídka Ósaského hradu, tržnice Kuromon a večerní neonové Dotonbori.' },
      { day: 'Den 4 (7. 9.)', title: 'Ósaka & Výlet na hrad Himeji', desc: 'Výlet k nejkrásnějšímu původnímu samurajskému hradu Himeji (Hrad Bílé volavky).' },
      { day: 'Den 5 (8. 9.)', title: 'Přesun Ósaka → Kjóto', desc: 'Přejezd do Kjóta, návštěva svatyně Fushimi Inari a historické čtvrti Gion.' },
      { day: 'Den 6 (9. 9.)', title: 'Kjóto – Zlatý pavilon & Arashiyama', desc: 'Zlatý pavilon Kinkaku-dži, bambusový háj Arashiyama a chrám Kiyomizu-dera.' },
      { day: 'Den 7 (10. 9.)', title: 'Kjóto & Výlet do Nary', desc: 'Výlet do Nary za krotkými jelínky v parku a chrámem Tódaidži.' },
      { day: 'Den 8 (11. 9.)', title: 'Přesun Kjóto → Kanazawa', desc: 'Přejezd vlakem do historické Kanazawy, procházka čtvrtí gejš Higashi Chaya.' },
      { day: 'Den 9 (12. 9.)', title: 'Kanazawa – Zahrady Kenroku-en & Samurajové', desc: 'Prohlídka jedné ze tří nejkrásnějších zahrad Japonska Kenroku-en, samurajské čtvrti Nagamachi a trhu Omicho.' },
      { day: 'Den 10 (13. 9.)', title: 'Šinkansenem Kanazawa → Tokio', desc: 'Přejezd rychlovlakem Hokuriku Šinkansen do Tokia, večerní Shinjuku.' },
      { day: 'Den 11 (14. 9.)', title: 'Tokio – Asakusa & Skytree', desc: 'Chrám Sensó-dži v Asakuse, plavba po řece Sumida a vyhlídka Tokyo Skytree.' },
      { day: 'Den 12 (15. 9.)', title: 'Tokio – Shibuya & Harajuku', desc: 'Svatyně Meidži, Harajuku a slavná křižovatka Shibuya.' },
      { day: 'Den 13 (16. 9.)', title: 'Tokio – Akihabara & Ginza', desc: 'Čtvrť elektroniky a anime Akihabara, císařský palác a luxusní třída Ginza.' },
      { day: 'Den 14 (17. 9.)', title: 'Tokio – Odaiba & Rozlučková večeře', desc: 'Umělý ostrov Odaiba, poslední nákupy suvenýrů a společná rozlučková večeře.' },
      { day: 'Den 15 (18. 9.)', title: 'Odlet z Tokia', desc: 'Transfer na letiště v Tokiu a odlet zpět do Evropy.' },
      { day: 'Den 16 (19. 9.)', title: 'Přílet do Prahy', desc: 'Přílet zpět do Prahy.' }
    ]
  },
  {
    id: 'jp-grand-2027',
    title: 'Velká expedice Japonskem 2027: Od Kjúšú až po Tokio (26 dní)',
    tag: 'poznávací',
    country: 'Japonsko 🇯🇵',
    duration: '26 dní',
    price: 114900,
    image: 'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/kyoto-landscape.jpg',
    desc: 'Ultimátní 26denní cesta napříč Japonskem od sopečného jihu ostrova Kjúšú (Kagošima, Kumamoto, Fukuoka, Nagasaki) přes Hirošimu, Ósaku, Himeji, Naru a Nagoju až po horu Fudži a Tokio.',
    dates: ['2. 9. - 27. 9. 2027'],
    cities: ['Kagoshima', 'Kumamoto', 'Fukuoka', 'Nagasaki', 'Hiroshima', 'Osaka', 'Himeji', 'Nara', 'Nagoya', 'Fuji (Kawaguchiko)', 'Tokyo'],
    photos: [
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/kyoto-landscape.jpg',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Himeji.jpg',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Osaka-castle.jpg',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Kyoto-Nara.jpg',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/Fuji.png',
      'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/tokyo-japan.jpg'
    ],
    accommodation: {
      hotels: [
        { city: 'Kagošima', name: 'SHIROYAMA Hotel Kagoshima', pricePerNight: 2600 },
        { city: 'Fukuoka', name: 'Hotel Nikko Fukuoka', pricePerNight: 2500 },
        { city: 'Nagasaki', name: 'Hilton Nagasaki', pricePerNight: 2800 },
        { city: 'Hirošima', name: 'Sheraton Grand Hiroshima', pricePerNight: 2500 },
        { city: 'Ósaka', name: 'Dormy Inn Premium Namba', pricePerNight: 2400 },
        { city: 'Nagoja', name: 'Nagoya JR Gate Tower Hotel', pricePerNight: 2700 },
        { city: 'Fudži (Kawaguchiko)', name: 'Fuji Marriott Resort', pricePerNight: 3900 },
        { city: 'Tokio', name: 'Hotel Shinjuku Granbell', pricePerNight: 3200 }
      ],
      included: [
        'Letenky Praha – Kagošima / Tokio – Praha',
        'Ubytování ve 3–4* hotelech po celé trase (24 nocí)',
        'Snídaně každý den',
        'Průvodce po celou dobu 26denní expedice',
        'Celostátní JR Pass na rychlovlaky Šinkansen (Kjúšú + Honšú)',
        'Trajekt k sopce Sakuradžima a na ostrov Mijadžima'
      ],
      notIncluded: [
        'Obědy a večeře',
        'Osobní výdaje a suvenýry',
        'Cestovní pojištění'
      ]
    },
    days: [
      { day: 'Den 1 (2. 9.)', title: 'Odlet z Prahy', desc: 'Sraz na letišti v Praze a odlet na jih Japonska.' },
      { day: 'Den 2 (3. 9.)', title: 'Přílet do Kagošimy', desc: 'Přílet do Kagošimy na jihu ostrova Kjúšú, ubytování a výhled na záliv.' },
      { day: 'Den 3 (4. 9.)', title: 'Kagošima & Sopka Sakuradžima', desc: 'Plavba trajektem k aktivní sopce Sakuradžima a tradiční zahrady Sengan-en.' },
      { day: 'Den 4 (5. 9.)', title: 'Přesun Kagošima → Kumamoto', desc: 'Přejezd Šinkansenem do Kumamota a prohlídka monumentálního samurajského hradu Kumamoto.' },
      { day: 'Den 5 (6. 9.)', title: 'Přesun Kumamoto → Fukuoka', desc: 'Přejezd do Fukuoky, večerní pouliční stánky Yatai a slavný Hakata Tonkotsu ramen.' },
      { day: 'Den 6 (7. 9.)', title: 'Fukuoka – Svatyně Dazaifu & Canal City', desc: 'Návštěva svatyně Dazaifu Tenmangú, pláže Momochi a komplexu Canal City.' },
      { day: 'Den 7 (8. 9.)', title: 'Přesun Fukuoka → Nagasaki', desc: 'Přejezd do přístavního města Nagasaki s unikátní evropskou a čínskou historií.' },
      { day: 'Den 8 (9. 9.)', title: 'Nagasaki – Park míru & Hora Inasa', desc: 'Park míru, čtvrť Dejima a jeden ze tří nejkrásnějších nočních výhledů v Japonsku z hory Inasa.' },
      { day: 'Den 9 (10. 9.)', title: 'Nagasaki – Zahrady Glover & Ostrov Gunkandžima', desc: 'Historické zahrady Glover Garden a plavba k opuštěnému hornickému ostrovu Gunkandžima (Battleship Island).' },
      { day: 'Den 10 (11. 9.)', title: 'Šinkansenem Nagasaki → Hirošima', desc: 'Přejezd rychlovlakem z ostrova Kjúšú na ostrov Honšú do Hirošimy.' },
      { day: 'Den 11 (12. 9.)', title: 'Hirošima – Památník míru', desc: 'Prohlídka Peace Memorial Park, muzea a ochutnávka místní speciality Hirošima Okonomiyaki.' },
      { day: 'Den 12 (13. 9.)', title: 'Hirošima & Ostrov Mijadžima', desc: 'Celodenní výlet trajektem na ostrov Mijadžima k plovoucí bráně Torii a výjezd lanovkou na horu Misen.' },
      { day: 'Den 13 (14. 9.)', title: 'Přesun Hirošima → Ósaka', desc: 'Přejezd Šinkansenem do Ósaky, procházka kolem Ósaského hradu a večerní Dotonbori.' },
      { day: 'Den 14 (15. 9.)', title: 'Ósaka & Výlet na hrad Himeji', desc: 'Výlet k ikonickému bílému hradu Himeji a zahradám Koko-en.' },
      { day: 'Den 15 (16. 9.)', title: 'Ósaka (výlet do Nary) → Nagoja', desc: 'Návštěva jelínků a chrámu Tódaidži v Naře a podvečerní přejezd Šinkansenem do Nagoje.' },
      { day: 'Den 16 (17. 9.)', title: 'Nagoja – Hrad & Muzeum technologií', desc: 'Prohlídka hradu Nagoja, svatyně Atsuta a železničního či automobilového muzea Toyota.' },
      { day: 'Den 17 (18. 9.)', title: 'Přesun Nagoja → Hora Fudži', desc: 'Přejezd do oblasti Pěti jezer (Kawaguchiko) přímo pod posvátnou horu Fudži.' },
      { day: 'Den 18 (19. 9.)', title: 'Fudži – Jezero Kawaguchiko & Pagoda Chureito', desc: 'Ikonické výhledy na horu Fudži od pagody Chureito, lanovka Kachi Kachi a večerní onsen.' },
      { day: 'Den 19 (20. 9.)', title: 'Fudži – Oshino Hakkai & Okolí jezer', desc: 'Křišťálové prameny v tradiční vesničce Oshino Hakkai a příroda v okolí Fudži.' },
      { day: 'Den 20 (21. 9.)', title: 'Přesun Fudži → Tokio', desc: 'Přejezd do hlavního města Tokia, ubytování a večerní vyhlídka v Shinjuku.' },
      { day: 'Den 21 (22. 9.)', title: 'Tokio – Asakusa & Akihabara', desc: 'Chrám Sensó-dži v Asakuse, plavba po řece Sumida a čtvrť elektroniky a anime Akihabara.' },
      { day: 'Den 22 (23. 9.)', title: 'Tokio – Shibuya & Harajuku', desc: 'Svatyně Meidži, módní čtvrť Harajuku a křižovatka Shibuya.' },
      { day: 'Den 23 (24. 9.)', title: 'Tokio – Tsukiji, Ginza & Tokyo Tower', desc: 'Gurmánský trh Tsukiji, zahrady Hamarikyu a večerní Tokyo Tower.' },
      { day: 'Den 24 (25. 9.)', title: 'Tokio – Odaiba & Rozlučkový večer', desc: 'Futuristický ostrov Odaiba, nákupy dárků a slavnostní rozlučková večeře.' },
      { day: 'Den 25 (26. 9.)', title: 'Odlet z Tokia', desc: 'Transfer na letiště v Tokiu a odlet zpět do České republiky.' },
      { day: 'Den 26 (27. 9.)', title: 'Přílet do Prahy', desc: 'Návrat do Prahy s nezapomenutelnými zážitky z celé země vycházejícího slunce.' }
    ]
  }
];

const INITIAL_GALLERY = [
  { id: 1, type: 'photo', title: 'Svatyně Fushimi Inari', country: 'Japonsko', city: 'Kyoto', place: 'Kjótó, Japonsko', src: 'https://images.unsplash.com/photo-1478436127897-769e1b3f0f36?auto=format&fit=crop&w=1200&q=80' },
  { id: 2, type: 'photo', title: 'Tokyo Tower v noci', country: 'Japonsko', city: 'Tokyo', place: 'Tokio, Japonsko', src: 'https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=1200&q=80' },
  { id: 3, type: 'photo', title: 'Tradiční palác Gyeongbokgung', country: 'Jižní Korea', city: 'Soul', place: 'Soul, Jižní Korea', src: 'https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=1200&q=80' },
  { id: 4, type: 'photo', title: 'Bambusový háj Arashiyama', country: 'Japonsko', city: 'Kyoto', place: 'Kjótó, Japonsko', src: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80' },
  { id: 5, type: 'photo', title: 'Gurmánská čtvrť Dotonbori', country: 'Japonsko', city: 'Osaka', place: 'Ósaka, Japonsko', src: 'https://images.unsplash.com/photo-1590559899731-a382839e5549?auto=format&fit=crop&w=1200&q=80' },
  { id: 6, type: 'photo', title: 'Hora Fudži a Pagoda Chureito', country: 'Japonsko', city: 'Fuji', place: 'Kawaguchiko, Japonsko', src: 'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?auto=format&fit=crop&w=1200&q=80' },
  { id: 7, type: 'video', title: 'Tedův Východní Svět - Cestování po Asii', country: 'Japonsko', city: 'Tokyo', place: 'Japonsko & Korea', src: 'https://www.youtube.com/embed/EDXnc--w5gU' }
];

const INITIAL_THREADS = [
  {
    id: 1,
    title: 'Jaké jsou nejlepší ramen restaurace v Tokiu?',
    author: 'Tadeáš (Ted)',
    category: 'Cestopisy & Tipy',
    date: '24. 09. 2026',
    content: 'Pokud chystáte cestu do Tokia, určitě doporučuji navštívit Ichiran v Shibuyi nebo Afuri v Ebisu s osvěžující příchutí Yuzu. Máte vy nějaké své nejoblíbenější tajné místo?',
    replies: [
      { id: 101, author: 'Martin_P', date: '24. 09. 2026', text: 'Určitě doporučuji Fuunji v Shinjuku na Tsukemen (namáčecí nudle). Vždycky je tam fronta, ale stojí to za každou minutu!' },
      { id: 102, author: 'Tadeáš (Ted)', date: '24. 09. 2026', text: 'Díky za tip! Fuunji mám taky na seznamu pro další skupinu.' }
    ]
  },
  {
    id: 2,
    title: 'Hledám parťáka na červnový zájezd do Japonska & Koreje',
    author: 'Petr_K',
    category: 'Hledám parťáka',
    date: '22. 09. 2026',
    content: 'Ahoj všem! Chystám se na kombinovaný zájezd v termínu 1. 6. - 16. 6. 2026. Hledám k sobě parťáka/parťáčku na dvoulůžkový pokoj, abychom nemuseli připlácet za single pokoj. Napište mi sem nebo do zpráv!',
    replies: [
      { id: 201, author: 'Jana_M', date: '23. 09. 2026', text: 'Ahoj Petře, uvažuji o tomto termínu! Napíšu ti zprávu do profilu.' }
    ]
  }
];

export function DataProvider({ children }) {
  const [itineraries, setItineraries] = useState([]);
  const [galleryItems, setGalleryItems] = useState([]);
  const [threads, setThreads] = useState([]);
  const [mediaMap, setMediaMap] = useState({});
  const [reverseMediaMap, setReverseMediaMap] = useState({});
  const [loading, setLoading] = useState(true);

  const extractFileName = (url) => {
    if (typeof url !== 'string') return '';
    const storagePrefix = 'https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/';
    if (url.startsWith(storagePrefix)) return decodeURIComponent(url.slice(storagePrefix.length));
    if (url.startsWith('/img/')) return decodeURIComponent(url.slice(5));
    return url;
  };

  const resolveWithMap = (url, mMap) => {
    if (!url || typeof url !== 'string') return url;
    if (url.startsWith('data:')) return url;
    const fileName = extractFileName(url);
    return mMap[fileName] || mMap[url] || url;
  };

  const resolveItineraryImages = (item, mMap) => ({
    ...item,
    image: resolveWithMap(item.image, mMap),
    photos: Array.isArray(item.photos) ? item.photos.map(p => resolveWithMap(p, mMap)) : item.photos,
  });

  const resolveImage = (url) => resolveWithMap(url, mediaMap);
  const getMediaKey = (src) => reverseMediaMap[src] || src;

  // Fetch data on mount
  useEffect(() => {
    async function loadData() {
      try {
        const [itinsSnap, mediaSnap, galSnap, threadsSnap] = await Promise.all([
          getDocs(collection(db, 'itineraries')),
          getDocs(collection(db, 'itineraries', '_media', 'items')),
          getDocs(collection(db, 'gallery')),
          getDocs(collection(db, 'forum_threads')),
        ]);

        const mMap = {};
        const revMap = {};
        mediaSnap.docs.forEach(d => {
          const data = d.data();
          if (data.dataUrl) {
            const name = data.name || d.id;
            mMap[d.id] = data.dataUrl;
            mMap[name] = data.dataUrl;
            const fullUrl = `https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/${name}`;
            mMap[fullUrl] = data.dataUrl;
            revMap[data.dataUrl] = fullUrl;
          }
        });
        setMediaMap(mMap);
        setReverseMediaMap(revMap);

        const loadedItins = itinsSnap.docs
          .filter(d => d.id !== '_media')
          .map(d => resolveItineraryImages({ id: d.id, ...d.data() }, mMap));

        const loadedGal = galSnap.docs.map(d => {
          const item = { id: isNaN(d.id) ? d.id : Number(d.id), ...d.data() };
          return { ...item, src: resolveWithMap(item.src, mMap) };
        });

        const loadedThreads = threadsSnap.docs.map(d => ({ id: isNaN(d.id) ? d.id : Number(d.id), ...d.data() }));

        const fallbackItins = INITIAL_ITINERARIES.map(it => resolveItineraryImages(it, mMap));
        setItineraries(loadedItins.length ? loadedItins : fallbackItins);
        setGalleryItems(loadedGal.length ? loadedGal : INITIAL_GALLERY);
        setThreads(loadedThreads.length ? loadedThreads : INITIAL_THREADS);
      } catch (err) {
        console.error('Chyba při načítání dat z Firestore:', err);
        setItineraries(INITIAL_ITINERARIES);
        setGalleryItems(INITIAL_GALLERY);
        setThreads(INITIAL_THREADS);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const registerMediaItem = (docId, name, dataUrl) => {
    const fullUrl = `https://storage.googleapis.com/cestovka-55f10.firebasestorage.app/img/${docId}`;
    setMediaMap(prev => ({ ...prev, [docId]: dataUrl, [name]: dataUrl, [fullUrl]: dataUrl }));
    setReverseMediaMap(prev => ({ ...prev, [dataUrl]: fullUrl }));
    return dataUrl;
  };

  const dehydrateItinerary = (data) => ({
    ...data,
    image: reverseMediaMap[data.image] || data.image,
    photos: Array.isArray(data.photos) ? data.photos.map(p => reverseMediaMap[p] || p) : data.photos,
  });

  // Itineraries CRUD
  const addItinerary = async (newItem) => {
    const item = { ...newItem, id: newItem.id || `plan-${Date.now()}` };
    setItineraries(prev => [item, ...prev]);
    const { id, ...data } = item;
    await setDoc(doc(db, 'itineraries', id), dehydrateItinerary(data));
  };

  const updateItinerary = async (id, updatedItem) => {
    setItineraries(prev => prev.map(item => item.id === id ? { ...item, ...updatedItem } : item));
    const { id: _, ...data } = updatedItem;
    await setDoc(doc(db, 'itineraries', id), dehydrateItinerary(data), { merge: true });
  };

  const deleteItinerary = async (id) => {
    setItineraries(prev => prev.filter(item => item.id !== id));
    await deleteDoc(doc(db, 'itineraries', id));
  };

  // Gallery CRUD
  const addGalleryItem = async (newItem) => {
    const item = { ...newItem, id: Date.now() };
    setGalleryItems(prev => [item, ...prev]);
    const { id, ...data } = item;
    await setDoc(doc(db, 'gallery', String(id)), data);
  };

  const updateGalleryItem = async (id, updatedItem) => {
    setGalleryItems(prev => prev.map(item => item.id === id ? { ...item, ...updatedItem } : item));
    const { id: _, ...data } = updatedItem;
    await setDoc(doc(db, 'gallery', String(id)), data, { merge: true });
  };

  const deleteGalleryItem = async (id) => {
    setGalleryItems(prev => prev.filter(item => item.id !== id));
    await deleteDoc(doc(db, 'gallery', String(id)));
  };

  // Forum Threads CRUD
  const addThread = async (newItem) => {
    const item = { ...newItem, id: Date.now() };
    setThreads(prev => [item, ...prev]);
    const { id, ...data } = item;
    await setDoc(doc(db, 'forum_threads', String(id)), data);
  };

  const updateThread = async (id, updatedItem) => {
    setThreads(prev => prev.map(item => item.id === id ? { ...item, ...updatedItem } : item));
    const { id: _, ...data } = updatedItem;
    await setDoc(doc(db, 'forum_threads', String(id)), data, { merge: true });
  };

  const deleteThread = async (id) => {
    setThreads(prev => prev.filter(item => item.id !== id));
    await deleteDoc(doc(db, 'forum_threads', String(id)));
  };

  return (
    <DataContext.Provider value={{
      itineraries,
      addItinerary,
      updateItinerary,
      deleteItinerary,
      galleryItems,
      addGalleryItem,
      updateGalleryItem,
      deleteGalleryItem,
      threads,
      addThread,
      updateThread,
      deleteThread,
      resolveImage,
      getMediaKey,
      registerMediaItem,
      loading
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  return useContext(DataContext);
}
