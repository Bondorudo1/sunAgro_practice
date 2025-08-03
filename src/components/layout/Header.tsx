  // Header.tsx
  import React, { useState, useEffect } from 'react';
  import { Link, useLocation } from 'react-router-dom';
  import LogoIcon  from '../../assets/Logo_main.svg';
import Layout from './Layout';
import Button from '../ui/Button';
import LanguageSwitcher from '../ui/LanguageSwitcher';
import { useLanguage } from '../../contexts/LanguageContext';


  interface NavigationItem {
    path: string;
    labelKey: string;
  }

  const navigationItems: NavigationItem[] = [
    { path: '/', labelKey: 'nav.home' },
    { path: '/about', labelKey: 'nav.about' },
    { path: '/activity', labelKey: 'nav.activity' },
    { path: '/assets', labelKey: 'nav.assets' },
    { path: '/tenders', labelKey: 'nav.tenders' },
    { path: '/price', labelKey: 'nav.price' },
    { path: '/career', labelKey: 'nav.career' },
    { path: '/contact', labelKey: 'nav.contact' },
  ];

  const Header: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState<boolean>(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
    const location = useLocation();
    const { t } = useLanguage();

    useEffect(() => {
      const handleScroll = (): void => {
        setIsScrolled(window.scrollY > 10);
      };

      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleContactClick = (): void => {
      // Handle contact button click
      console.log('Contact clicked');
    };

    const toggleMobileMenu = (): void => {
      setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const closeMobileMenu = (): void => {
      setIsMobileMenuOpen(false);
    };

    return (
      <Layout>
<header className={`header ${isMobileMenuOpen ? 'header--menu-open' : ''}`}>
  <div className={`header__container ${isScrolled ? 'header__container--scrolled' : ''} ${isMobileMenuOpen ? 'header__container--menu-open' : ''}`}>
          {/* Logo */}
         <Link to="/" className="header__logo" onClick={closeMobileMenu}>
  <img src={LogoIcon} alt="Logo" className="header__logo-icon" />
</Link>


          {/* Desktop Navigation */}
          <nav className="header__nav">
            <ul className="header__nav-list">
              {navigationItems.map((item) => (
                <li key={item.path} className="header__nav-item">
                  <Link
                    to={item.path}
                    className={`header__nav-link ${
                      location.pathname === item.path ? 'header__nav-link--active' : ''
                    }`}
                  >
                    {t(item.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right Section */}
          <div className="header__actions">
            {/* Language Switcher */}
            <LanguageSwitcher />

            {/* Contact Button */}
            <Button
              variant="primary"
              size="medium"
              showIcon={true}
              onClick={handleContactClick}
            >
              {t('common.contact')}
            </Button>

            {/* Mobile Menu Button */}
            <button
              className={`header__mobile-toggle ${
                isMobileMenuOpen ? 'header__mobile-toggle--active' : ''
              }`}
              onClick={toggleMobileMenu}
              aria-label="Toggle mobile menu"
            >
              <span className="header__mobile-toggle-line"></span>
              <span className="header__mobile-toggle-line"></span>
              <span className="header__mobile-toggle-line"></span>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`header__mobile-menu ${
          isMobileMenuOpen ? 'header__mobile-menu--open' : ''
        }`}>
          <nav className="header__mobile-nav">
            <ul className="header__mobile-nav-list">
              {navigationItems.map((item) => (
                <li key={item.path} className="header__mobile-nav-item">
                  <Link
                    to={item.path}
                    className={`header__mobile-nav-link ${
                      location.pathname === item.path ? 'header__mobile-nav-link--active' : ''
                    }`}
                    onClick={closeMobileMenu}
                  >
                    {t(item.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
            
            <div className="header__mobile-actions">
              <LanguageSwitcher />
              
              <Button
                variant="primary"
                size="medium"
                showIcon={true}
                fullWidth={true}
                onClick={handleContactClick}
              >
                {t('common.contact')}
              </Button>
            </div>
          </nav>
        </div>

        {/* Mobile Menu Overlay */}
        {isMobileMenuOpen && (
          <div 
            className="header__mobile-overlay"
            onClick={closeMobileMenu}
          />
        )}
      </header>

      </Layout>
    );
  };

  export default Header;