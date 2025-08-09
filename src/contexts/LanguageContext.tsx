import React, { createContext, useContext, useState, ReactNode } from 'react';

interface LanguageContextType {
  language: 'fr' | 'en' | 'ar';
  setLanguage: (lang: 'fr' | 'en' | 'ar') => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const translations = {
  fr: {
    // Navigation
    'nav.home': 'Accueil',
    'nav.about': 'À propos',
    'nav.rooms': 'Chambres & Suites',
    'nav.services': 'Services',
    'nav.restaurant': 'Restaurant',
    'nav.events': 'Événements',
    'nav.contact': 'Contact',
    'nav.book': 'Réserver',
    
    // Hero Section
    'hero.title': 'Bienvenue au Complexe Hôtelier Sabah',
    'hero.subtitle': 'Luxe et raffinement au cœur de Nouakchott',
    'hero.description': 'Découvrez l\'élégance mauritanienne dans notre hôtel de prestige, où hospitalité traditionnelle et confort moderne se rencontrent pour une expérience inoubliable.',
    'hero.cta': 'Réserver maintenant',
    'hero.explore': 'Découvrir',
    
    // About
    'about.title': 'À propos de nous',
    'about.subtitle': 'Une tradition d\'excellence depuis plus de 20 ans',
    'about.description': 'Le Complexe Hôtelier Sabah est un joyau architectural situé au cœur de Nouakchott, offrant une vue imprenable sur la côte atlantique. Notre engagement envers l\'excellence nous place parmi les destinations de choix pour les voyageurs d\'affaires et de loisirs.',
    'about.values.title': 'Nos valeurs',
    'about.values.hospitality': 'Hospitalité authentique',
    'about.values.comfort': 'Confort absolu',
    'about.values.security': 'Sécurité garantie',
    
    // Rooms
    'rooms.title': 'Chambres & Suites',
    'rooms.subtitle': 'Des espaces de vie exceptionnels',
    'rooms.standard': 'Chambre Standard',
    'rooms.deluxe': 'Chambre Deluxe',
    'rooms.suite': 'Suite Présidentielle',
    'rooms.book': 'Réserver',
    'rooms.from': 'À partir de',
    
    // Services
    'services.title': 'Services & Installations',
    'services.subtitle': 'Tout pour votre confort et bien-être',
    'services.pool': 'Piscine',
    'services.beach': 'Plage privée',
    'services.restaurant': 'Restaurant gastronomique',
    'services.conference': 'Salle de conférence',
    'services.spa': 'Spa & Bien-être',
    'services.parking': 'Parking sécurisé',
    'services.wifi': 'Wi-Fi gratuit',
    'services.concierge': 'Service de conciergerie',
    
    // Restaurant
    'restaurant.title': 'Restaurant & Gastronomie',
    'restaurant.subtitle': 'Une expérience culinaire authentique',
    'restaurant.description': 'Notre chef étoilé vous propose une cuisine raffinée mêlant saveurs mauritaniennes et influences internationales.',
    
    // Contact
    'contact.title': 'Contactez-nous',
    'contact.subtitle': 'Nous sommes à votre écoute',
    'contact.address': 'Adresse',
    'contact.phone': 'Téléphone',
    'contact.email': 'Email',
    'contact.form.name': 'Nom complet',
    'contact.form.email': 'Adresse email',
    'contact.form.subject': 'Sujet',
    'contact.form.message': 'Message',
    'contact.form.send': 'Envoyer',
    
    // Booking
    'booking.title': 'Réservation en ligne',
    'booking.checkin': 'Arrivée',
    'booking.checkout': 'Départ',
    'booking.guests': 'Invités',
    'booking.room': 'Type de chambre',
    'booking.search': 'Rechercher',
    'booking.total': 'Total',
    
    // Weather
    'weather.title': 'Météo à Nouakchott',
    'weather.loading': 'Chargement...',
    
    // Footer
    'footer.description': 'Le Complexe Hôtelier Sabah vous accueille dans un cadre exceptionnel alliant luxe, confort et authenticité mauritanienne.',
    'footer.links': 'Liens utiles',
    'footer.services': 'Nos services',
    'footer.contact': 'Contact',
    'footer.follow': 'Suivez-nous',
    'footer.rights': 'Tous droits réservés.',
  },
  
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.rooms': 'Rooms & Suites',
    'nav.services': 'Services',
    'nav.restaurant': 'Restaurant',
    'nav.events': 'Events',
    'nav.contact': 'Contact',
    'nav.book': 'Book Now',
    
    // Hero Section
    'hero.title': 'Welcome to Sabah Hotel Complex',
    'hero.subtitle': 'Luxury and refinement in the heart of Nouakchott',
    'hero.description': 'Discover Mauritanian elegance in our prestigious hotel, where traditional hospitality meets modern comfort for an unforgettable experience.',
    'hero.cta': 'Book Now',
    'hero.explore': 'Explore',
    
    // About
    'about.title': 'About Us',
    'about.subtitle': 'A tradition of excellence for over 20 years',
    'about.description': 'Sabah Hotel Complex is an architectural gem located in the heart of Nouakchott, offering breathtaking views of the Atlantic coast. Our commitment to excellence places us among the preferred destinations for business and leisure travelers.',
    'about.values.title': 'Our Values',
    'about.values.hospitality': 'Authentic Hospitality',
    'about.values.comfort': 'Absolute Comfort',
    'about.values.security': 'Guaranteed Security',
    
    // Rooms
    'rooms.title': 'Rooms & Suites',
    'rooms.subtitle': 'Exceptional living spaces',
    'rooms.standard': 'Standard Room',
    'rooms.deluxe': 'Deluxe Room',
    'rooms.suite': 'Presidential Suite',
    'rooms.book': 'Book',
    'rooms.from': 'From',
    
    // Services
    'services.title': 'Services & Facilities',
    'services.subtitle': 'Everything for your comfort and well-being',
    'services.pool': 'Swimming Pool',
    'services.beach': 'Private Beach',
    'services.restaurant': 'Gourmet Restaurant',
    'services.conference': 'Conference Room',
    'services.spa': 'Spa & Wellness',
    'services.parking': 'Secure Parking',
    'services.wifi': 'Free Wi-Fi',
    'services.concierge': 'Concierge Service',
    
    // Restaurant
    'restaurant.title': 'Restaurant & Gastronomy',
    'restaurant.subtitle': 'An authentic culinary experience',
    'restaurant.description': 'Our starred chef offers refined cuisine blending Mauritanian flavors with international influences.',
    
    // Contact
    'contact.title': 'Contact Us',
    'contact.subtitle': 'We are here for you',
    'contact.address': 'Address',
    'contact.phone': 'Phone',
    'contact.email': 'Email',
    'contact.form.name': 'Full Name',
    'contact.form.email': 'Email Address',
    'contact.form.subject': 'Subject',
    'contact.form.message': 'Message',
    'contact.form.send': 'Send',
    
    // Booking
    'booking.title': 'Online Booking',
    'booking.checkin': 'Check-in',
    'booking.checkout': 'Check-out',
    'booking.guests': 'Guests',
    'booking.room': 'Room Type',
    'booking.search': 'Search',
    'booking.total': 'Total',
    
    // Weather
    'weather.title': 'Weather in Nouakchott',
    'weather.loading': 'Loading...',
    
    // Footer
    'footer.description': 'Sabah Hotel Complex welcomes you in an exceptional setting combining luxury, comfort and Mauritanian authenticity.',
    'footer.links': 'Useful Links',
    'footer.services': 'Our Services',
    'footer.contact': 'Contact',
    'footer.follow': 'Follow Us',
    'footer.rights': 'All rights reserved.',
  },
  
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.about': 'عنا',
    'nav.rooms': 'الغرف والأجنحة',
    'nav.services': 'الخدمات',
    'nav.restaurant': 'المطعم',
    'nav.events': 'الفعاليات',
    'nav.contact': 'اتصل بنا',
    'nav.book': 'احجز الآن',
    
    // Hero Section
    'hero.title': 'مرحباً بكم في مجمع فندق الصباح',
    'hero.subtitle': 'الفخامة والرقي في قلب نواكشوط',
    'hero.description': 'اكتشف الأناقة الموريتانية في فندقنا المرموق، حيث تلتقي الضيافة التقليدية بالراحة العصرية لتجربة لا تُنسى.',
    'hero.cta': 'احجز الآن',
    'hero.explore': 'استكشف',
    
    // About
    'about.title': 'عنا',
    'about.subtitle': 'تقليد من التميز لأكثر من 20 عاماً',
    'about.description': 'مجمع فندق الصباح هو جوهرة معمارية تقع في قلب نواكشوط، ويوفر إطلالة خلابة على الساحل الأطلسي. التزامنا بالتميز يضعنا بين الوجهات المفضلة لمسافري الأعمال والترفيه.',
    'about.values.title': 'قيمنا',
    'about.values.hospitality': 'ضيافة أصيلة',
    'about.values.comfort': 'راحة مطلقة',
    'about.values.security': 'أمان مضمون',
    
    // Rooms
    'rooms.title': 'الغرف والأجنحة',
    'rooms.subtitle': 'مساحات معيشة استثنائية',
    'rooms.standard': 'غرفة عادية',
    'rooms.deluxe': 'غرفة ديلوكس',
    'rooms.suite': 'الجناح الرئاسي',
    'rooms.book': 'احجز',
    'rooms.from': 'من',
    
    // Services
    'services.title': 'الخدمات والمرافق',
    'services.subtitle': 'كل ما تحتاجه لراحتك ورفاهيتك',
    'services.pool': 'حمام السباحة',
    'services.beach': 'شاطئ خاص',
    'services.restaurant': 'مطعم راقي',
    'services.conference': 'قاعة المؤتمرات',
    'services.spa': 'المنتجع الصحي',
    'services.parking': 'موقف آمن',
    'services.wifi': 'واي فاي مجاني',
    'services.concierge': 'خدمة الكونسيرج',
    
    // Restaurant
    'restaurant.title': 'المطعم والطهي',
    'restaurant.subtitle': 'تجربة طهي أصيلة',
    'restaurant.description': 'يقدم طاهينا المتميز مأكولات راقية تمزج بين النكهات الموريتانية والتأثيرات العالمية.',
    
    // Contact
    'contact.title': 'اتصل بنا',
    'contact.subtitle': 'نحن في خدمتكم',
    'contact.address': 'العنوان',
    'contact.phone': 'الهاتف',
    'contact.email': 'البريد الإلكتروني',
    'contact.form.name': 'الاسم الكامل',
    'contact.form.email': 'عنوان البريد الإلكتروني',
    'contact.form.subject': 'الموضوع',
    'contact.form.message': 'الرسالة',
    'contact.form.send': 'إرسال',
    
    // Booking
    'booking.title': 'الحجز عبر الإنترنت',
    'booking.checkin': 'تسجيل الوصول',
    'booking.checkout': 'تسجيل المغادرة',
    'booking.guests': 'الضيوف',
    'booking.room': 'نوع الغرفة',
    'booking.search': 'البحث',
    'booking.total': 'المجموع',
    
    // Weather
    'weather.title': 'الطقس في نواكشوط',
    'weather.loading': 'جاري التحميل...',
    
    // Footer
    'footer.description': 'مجمع فندق الصباح يرحب بكم في إطار استثنائي يجمع بين الفخامة والراحة والأصالة الموريتانية.',
    'footer.links': 'روابط مفيدة',
    'footer.services': 'خدماتنا',
    'footer.contact': 'اتصل بنا',
    'footer.follow': 'تابعونا',
    'footer.rights': 'جميع الحقوق محفوظة.',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<'fr' | 'en' | 'ar'>('fr');
  
  const t = (key: string): string => {
    return translations[language][key] || key;
  };
  
  const isRTL = language === 'ar';
  
  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      <div dir={isRTL ? 'rtl' : 'ltr'} className={isRTL ? 'font-arabic' : ''}>
        {children}
      </div>
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};