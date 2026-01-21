import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Map, Calendar, User, Search, Menu, X, Compass } from 'lucide-react';
import '../index.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Explore', path: '/', icon: <Compass size={20} /> },
    { name: 'Search', path: '/search', icon: <Search size={20} /> },
    { name: 'Map', path: '/map', icon: <Map size={20} /> },
    { name: 'Planner', path: '/planner', icon: <Calendar size={20} /> },
    { name: 'Profile', path: '/profile', icon: <User size={20} /> },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar" style={{
      backgroundColor: 'var(--color-surface)',
      boxShadow: 'var(--shadow-sm)',
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      padding: '0.5rem 0'
    }}>
      <div className="container flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2" style={{ textDecoration: 'none' }}>
          <img
            src="/travelo-logo-wide.png"
            alt="Travelo"
            style={{
              height: '90px',
              width: 'auto',
              maxWidth: '100%',
              objectFit: 'contain'
            }}
          />
        </Link>

        {/* Desktop Nav */}
        <div className="desktop-nav flex gap-4" style={{ display: 'none' }}>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="flex items-center gap-2"
              style={{
                padding: '0.5rem 1rem',
                borderRadius: 'var(--radius-full)',
                color: isActive(link.path) ? 'white' : 'var(--color-text-secondary)',
                backgroundColor: isActive(link.path) ? 'var(--color-primary)' : 'transparent',
                fontWeight: 500,
                transition: 'all 0.2s ease'
              }}
            >
              {link.icon}
              <span>{link.name}</span>
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="mobile-menu-btn"
          onClick={() => setIsOpen(!isOpen)}
          style={{ display: 'block', background: 'none', border: 'none', color: 'var(--color-text-main)' }}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="mobile-nav" style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          right: 0,
          backgroundColor: 'var(--color-surface)',
          padding: '1rem',
          boxShadow: 'var(--shadow-md)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem'
        }}>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2"
              style={{
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-md)',
                color: isActive(link.path) ? 'var(--color-primary)' : 'var(--color-text-main)',
                backgroundColor: isActive(link.path) ? 'var(--color-background)' : 'transparent',
                fontWeight: 500
              }}
            >
              {link.icon}
              <span>{link.name}</span>
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (min-width: 768px) {
          .desktop-nav { display: flex !important; }
          .mobile-menu-btn { display: none !important; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
