export default function SiteNav({ page, onNavigate }) {
  const prevent = (action) => (event) => {
    event.preventDefault();
    action();
  };

  const links = [
    { page: 'home', href: '#home', label: 'Home' },
    { page: 'dashboard', href: '#dashboard', label: 'Dashboard' },
    { page: 'map', href: '#map', label: 'Map' },
    { page: 'components', href: '#components', label: 'Components' },
    { page: 'docs', href: '#docs', label: 'Docs' },
  ];

  return (
    <nav aria-label="Primary">
      <ul>
        {links.map((link) => (
          <li key={link.page}>
            <a href={link.href} onClick={prevent(() => onNavigate(link.page))}>
              {page === link.page ? <mark>{link.label}</mark> : link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
