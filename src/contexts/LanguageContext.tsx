import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'en' | 'ru';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

interface LanguageProviderProps {
  children: ReactNode;
}

const translations = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.activity': 'Activity',
    'nav.assets': 'Assets',
    'nav.tenders': 'Tenders',
    'nav.career': 'Career',
    'nav.contact': 'Contact',
    'nav.price': 'Price',
    
    // Common
    'common.readMore': 'Read More',
    'common.learnMore': 'Learn More',
    'common.contact': 'Contact',
    'common.getStarted': 'Get Started',
    
    // Hero section
    'hero.title': 'Welcome to SunAgro',
    'hero.subtitle': 'Your trusted partner in agriculture',
    'hero.description': 'Leading agricultural solutions for sustainable farming',
    
    // Geography
    'geography.title': 'Geography',
    'geography.regions': 'Regions',
    'geography.terminals': 'Terminals',
    
    // Business Areas
    'business.title': 'Our Business Areas',
    'business.subtitle': 'Comprehensive agricultural solutions',
  },
  ru: {
    // Navigation
    'nav.home': 'Главная',
    'nav.about': 'О нас',
    'nav.activity': 'Деятельность',
    'nav.assets': 'Активы',
    'nav.tenders': 'Тендеры',
    'nav.career': 'Карьера',
    'nav.contact': 'Контакты',
    'nav.price': 'Цены',
    
    // Common
    'common.readMore': 'Читать далее',
    'common.learnMore': 'Узнать больше',
    'common.contact': 'Связаться',
    'common.getStarted': 'Начать',
    
    // Hero section
    'hero.title': 'Добро пожаловать в SunAgro',
    'hero.subtitle': 'Ваш надежный партнер в сельском хозяйстве',
    'hero.description': 'Ведущие сельскохозяйственные решения для устойчивого земледелия',
    
    // Geography
    'geography.title': 'География',
    'geography.regions': 'Регионы',
    'geography.terminals': 'Терминалы',
    
    // Business Areas
    'business.title': 'Наши направления деятельности',
    'business.subtitle': 'Комплексные сельскохозяйственные решения',
  }
};

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved as Language) || 'en';
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations[typeof language]] || key;
  };

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};