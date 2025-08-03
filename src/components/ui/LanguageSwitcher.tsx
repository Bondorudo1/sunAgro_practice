import React from 'react';
import { useLanguage, Language } from '../../contexts/LanguageContext';

const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  const handleLanguageChange = (newLanguage: Language) => {
    setLanguage(newLanguage);
  };

  return (
    <div className="language-switcher">
      <button
        className={`language-switcher__btn ${language === 'en' ? 'language-switcher__btn--active' : ''}`}
        onClick={() => handleLanguageChange('en')}
      >
        EN
      </button>
      <span className="language-switcher__divider">|</span>
      <button
        className={`language-switcher__btn ${language === 'ru' ? 'language-switcher__btn--active' : ''}`}
        onClick={() => handleLanguageChange('ru')}
      >
        RU
      </button>
    </div>
  );
};

export default LanguageSwitcher;