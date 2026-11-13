import { Lesson, Quote, Announcement, FacilityLocation } from '../types';

export const HERO_IMAGE = '/src/assets/images/medrese_hero_courtyard_1794395187950.jpg';
export const STUDY_HALL_IMAGE = '/src/assets/images/medrese_study_hall_1794395188303.jpg';
export const COMMUNITY_HALL_IMAGE = '/src/assets/images/medrese_community_hall_1794395190030.jpg';
export const QUOTE_CANVAS_IMAGE = '/src/assets/images/risale_quote_canvas_1794395189056.jpg';

// Logos provided by user
export const LOGO_DAY = '/assets/aistudio/logo_beyaz_bg_473afaae.png';
export const LOGO_DARK = '/assets/aistudio/logo_siyah_b_036d5671.png';

// Exact Contact & Branding Information
export const CONTACT_INFO = {
  foundationName: 'Onyedi Eylül Kültür Eğitim Vakfı',
  shortName: 'Onyedi Eylül Vakfı',
  phone: '+90 552 801 36 24',
  phoneTel: '+905528013624',
  address: 'Bandırma, Çınarlı Mah. Menekşe Sk. Gül Apartmanı No: 18',
  email: 'katrebandirma@gmail.com',
  instagramHandle: '@katrebandirma',
  instagramUrl: 'https://www.instagram.com/katrebandirma?dlrf=MWJoaWpvYmY2MGFrNg==',
  mapsLocationUrl: 'https://maps.app.goo.gl/9N7K3VMXzopjeSsB6',
  mapsEmbedSrc: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d350.64152427183313!2d27.983134406731004!3d40.35287287966819!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14b5d3a53511dde1%3A0x8c4c164aaa56618d!2zMTcgRXlsw7xsIEvDvGx0w7xyIEXEn2l0aW0gVmFrZsSx!5e0!3m2!1str!2str!4v1794397489508!5m2!1str!2str',
  whatsAppUrl: 'https://wa.me/905528013624?text=Merhaba,%20Onyedi%20Eyl%C3%BCl%20K%C3%BClt%C3%BCr%20E%C4%9Fitim%20Vakf%C4%B1%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.'
};

// Uploaded Vakıf Photos for Carousel and Gallery
export const VAKIF_CAROUSEL_IMAGES = [
  {
    id: 'carousel-1',
    src: '/assets/aistudio/vak_f_17924686.jpg',
    title: 'Ana Yerleşke & Giriş Kemeri',
    tag: 'Vakıf Ön Cephe',
    description: 'Bandırma Çınarlı Mahallesindeki vakıf merkez binamız ve güllerle süslü ana giriş.'
  },
  {
    id: 'carousel-2',
    src: '/assets/aistudio/IMG_5933_-_Kopya_f11c6aaf.jpg',
    title: 'Huzur ve İrfan Meclisi',
    tag: 'Ders & Mütalaa Salonu',
    description: 'Risale-i Nur mütalaası, iman hakikatleri dersi ve gençlik sohbet salonumuz.'
  },
  {
    id: 'carousel-3',
    src: '/assets/aistudio/IMG_5694_-_Kopya_6f0167e0.jpg',
    title: 'Uhuvvet ve Muhabbet Sofrası',
    tag: 'İkram & Hasbihal',
    description: 'Haftalık derslerimizin akabinde cemaatimiz ve gençlerle tertip edilen bereketli ikram meclisi.'
  },
  {
    id: 'carousel-4',
    src: '/assets/aistudio/IMG_5972_26352136.jpg',
    title: 'Cemaatle Namaz ve Münacat',
    tag: 'İbadet & Tefekkür',
    description: 'Vakfımızda eda edilen cemaat namazları, tesbihat ve Cevşen münacatı.'
  },
  {
    id: 'carousel-5',
    src: '/assets/aistudio/arkabahce_8ef26202.jpg',
    title: 'Açık Hava Mütalaa Avlusu',
    tag: 'Arka Bahçe & Çardak',
    description: 'Yaz ve bahar aylarında açık havada tefekkür, mütalaa ve çay sohbetleri alanı.'
  }
];

// Exactly 4 facilities as specified
export const FACILITIES: FacilityLocation[] = [
  {
    id: 'fac-1',
    name: 'Ana Vakıf (Onyedi Eylül Kültür Eğitim Vakfı)',
    location: 'Bandırma, Çınarlı Mah. Menekşe Sk. Gül Apartmanı No: 18',
    status: 'Merkez Yerleşke',
    imageUrl: '/assets/aistudio/vak_f_17924686.jpg',
    description: 'Vakfımızın idari merkezi, ana ilim meclisi ve haftalık umumî mütalaa salonu.'
  },
  {
    id: 'fac-2',
    name: 'İhlas Medresesi',
    location: 'Paşakonak',
    status: 'Eğitim & Mütalaa',
    imageUrl: STUDY_HALL_IMAGE,
    description: 'Paşakonak bölgesinde yer alan, ilim mütalaaları ve ders halkaları için tefriş edilmiş medresemiz.'
  },
  {
    id: 'fac-3',
    name: 'Uhuvvet Medresesi',
    location: '17 Eylül Mahallesi',
    status: 'Gençlik & İrfan',
    imageUrl: COMMUNITY_HALL_IMAGE,
    description: '17 Eylül Mahallesi mevkiinde gençlik sohbetleri ve tefekkür buluşmalarına ev sahipliği yapan yerleşkemiz.'
  },
  {
    id: 'fac-4',
    name: 'Nursite (İnşaat Sürecinde)',
    location: 'Yenimahalle Mahallesi 21008 Sokak Dış Kapı No: 7',
    status: 'İnşaat Sürecinde',
    imageUrl: HERO_IMAGE,
    description: 'Yenimahalle bölgesinde inşası devam eden geniş kapsamlı külliye ve yeni medrese projemiz.'
  }
];

export const WEEKLY_LESSONS: Lesson[] = [
  {
    day: "Pazartesi",
    time: "20:00",
    title: "Nursite & Gönen",
    subtitle: "Nursite ve Gönen olmak üzere iki yerde de Risale-i Nur dersi.",
    location: "Nursite & Gönen"
  },
  {
    day: "Salı",
    time: "20:00",
    title: "Ev Dersi",
    subtitle: "Farklı mahallelerde gerçekleşen ev dersleri.",
    location: "Muhtelif Yerler"
  },
  {
    day: "Çarşamba",
    time: "20:00",
    title: "KYK Dersi",
    subtitle: "Bandırma'daki KYK'larda gerçekleşen Tefsir Atölyesi dersleri.",
    location: "Bandırma KYK'ları"
  },
  {
    day: "Perşembe",
    time: "20:00",
    title: "Umumi Ders",
    subtitle: "Tüm halkımıza açık haftalık merkezi Risale-i Nur dersi.",
    location: "Ana Vakıf"
  },
  {
    day: "Cuma",
    time: "20:00",
    title: "Edincik & Üniversiteli Dersi",
    subtitle: "Edincik'te gerçekleşen ders ve Üniversiteli gençlere özel ders.",
    location: "Edincik / Nursite"
  },
  {
    day: "Cumartesi",
    time: "20:00",
    title: "Risale-i Nur Dersi",
    subtitle: "Risale-i Nur okuma ve mütalaa dersi.",
    location: "Uhuvvet"
  },
  {
    day: "Pazar",
    time: "20:00",
    title: "İhlas Dersi & Ortaokullu",
    subtitle: "İhlas Risalesi dersi ve Ortaokullu çocuklara yönelik Kur'an dersleri.",
    location: "Ana Vakıf"
  }
];

export const DAILY_QUOTES: Quote[] = [
  {
    id: 'q-1',
    text: 'Güzel gören güzel düşünür. Güzel düşünen, hayatından lezzet alır.',
    source: 'Mektubat - Hakikat Çekirdekleri',
    topic: 'Tevhid'
  },
  {
    id: 'q-2',
    text: 'İman hem nurdur, hem kuvvettir. Evet, hakikî imanı elde eden adam, kâinata meydan okuyabilir.',
    source: 'Sözler - 23. Söz',
    topic: 'İman'
  },
  {
    id: 'q-3',
    text: 'Amelinizde rıza-yı İlâhî olmalı. Eğer O razı olsa, bütün dünya küsse ehemmiyeti yok.',
    source: 'Lem\'alar - 21. Lem\'a (İhlas Risalesi)',
    topic: 'İhlas'
  },
  {
    id: 'q-4',
    text: 'Kâinatta en yüksek hakikat imandır, imandan sonra namazdır.',
    source: 'Sözler - 4. Söz',
    topic: 'İman'
  },
  {
    id: 'q-5',
    text: 'Biri zahmet çeker, bini istifade eder. Hizmet-i imaniye kudsî bir vazifedir.',
    source: 'Şualar - 14. Şua',
    topic: 'Uhuvvet'
  },
  {
    id: 'q-6',
    text: 'Ey nefis! Gençlik gidecek. Eğer ahirete sarf etmezsen, bâki bir gençlik yerine daimî bir keder bırakır.',
    source: 'Sözler - Gençlik Rehberi',
    topic: 'Gençlik'
  }
];

export const ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-1',
    title: 'Bu Pazar: Büyük Genel Risale-i Nur Dersi ve İkram',
    date: '15 Kasım 2026',
    category: 'Ders',
    summary: 'Pazar akşamı saat 20:00\'de tüm ilim talipleri ve ailelerimiz Ana Vakıf merkezimize davetlidir.',
    content: 'Bu haftaki merkezi dersimizde 33. Söz pencerelerinden tevhid delilleri okunacaktır. Yatsı namazı cemaatle kılınacak olup program sonrası çay ve ikram sohbeti tertip edilecektir.',
    isUrgent: true
  },
  {
    id: 'ann-2',
    title: 'Kış Dönemi Üniversite Okuma Programı Başvuruları',
    date: '20 Kasım - 28 Kasım',
    category: 'Kamp',
    summary: 'Üniversite talebelerine özel yoğunlaştırılmış 7 günlük mütalaa ve tahlil programı.',
    content: 'Akademik tatil süresince gerçekleşecek programda Risale-i Nur Külliyatı ana kavramları, tefsir usulü ve tefekkür saati uygulanacaktır. Katılım kontenjanla sınırlıdır.',
    isUrgent: false
  },
  {
    id: 'ann-3',
    title: 'Nursite İnşaat Çalışmaları Devam Ediyor',
    date: '8 Kasım 2026',
    category: 'Vakıf',
    summary: 'Yenimahalle 21008 Sokak No: 7 adresindeki yeni medrese ve külliye inşaatımız hızla ilerliyor.',
    content: 'Gelecek nesillere daha geniş kütüphane, etüt alanları ve medrese odaları kazandırmak amacıyla başlatılan Nursite inşaatımız devam etmektedir.',
    isUrgent: false
  }
];
