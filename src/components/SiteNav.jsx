import { useEffect, useRef } from 'react';

export default function SiteNav({ page, onNavigate }) {
  const navRef = useRef(null);

  useEffect(() => {
    const closeOnOutsideClick = (event) => {
      if (!navRef.current || navRef.current.contains(event.target)) return;
      navRef.current
        .querySelectorAll('details[open]')
        .forEach((details) => details.removeAttribute('open'));
    };
    document.addEventListener('pointerdown', closeOnOutsideClick);
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick);
  }, []);

  const navigate = (target) => (event) => {
    event.preventDefault();
    event.currentTarget.closest('details')?.removeAttribute('open');
    onNavigate(target);
  };

  const layoutsActive = page === 'dashboard' || page === 'map';

  return (
    <nav aria-label="Primary" ref={navRef}>
      <ul>
        <li>
          <a href="#home" onClick={navigate('home')}>
            {page === 'home' ? <mark>Home</mark> : 'Home'}
          </a>
        </li>
        <li>
          <details>
            <summary>{layoutsActive ? <mark>Layouts</mark> : 'Layouts'}</summary>
            <ul>
              <li>
                <a href="#dashboard" onClick={navigate('dashboard')}>
                  {page === 'dashboard' ? <mark>Dashboard</mark> : 'Dashboard'}
                </a>
              </li>
              <li>
                <a href="#map" onClick={navigate('map')}>
                  {page === 'map' ? <mark>Map</mark> : 'Map'}
                </a>
              </li>
            </ul>
          </details>
        </li>
        <li>
          <a href="#components" onClick={navigate('components')}>
            {page === 'components' ? <mark>Components</mark> : 'Components'}
          </a>
        </li>
        <li>
          <a href="#docs" onClick={navigate('docs')}>
            {page === 'docs' ? <mark>Docs</mark> : 'Docs'}
          </a>
        </li>
      </ul>
    </nav>
  );
}
