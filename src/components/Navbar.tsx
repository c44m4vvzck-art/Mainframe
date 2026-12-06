import { Fragment, useEffect, useState } from 'react';

export type PanelTopic =
  | 'labs'
  | 'studio'
  | 'openings'
  | 'shop'
  | 'contact'
  | 'pitch'
  | 'hello'
  | 'operate';

interface NavbarProps {
  onSelectTopic: (topic: PanelTopic) => void;
  onReset: () => void;
}

const NAV_LINKS: { label: string; href: string; topic: PanelTopic }[] = [
  { label: 'Labs', href: '#labs', topic: 'labs' },
  { label: 'Studio', href: '#studio', topic: 'studio' },
  { label: 'Openings', href: '#openings', topic: 'openings' },
  { label: 'Shop', href: '#shop', topic: 'shop' },
];

export function Navbar({ onSelectTopic, onReset }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    topic: PanelTopic
  ) => {
    event.preventDefault();
    setMenuOpen(false);
    onSelectTopic(topic);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-10 w-full px-5 sm:px-8 py-4 sm:py-5 flex justify-between items-center">
        <a
          href="#top"
          onClick={(event) => {
            event.preventDefault();
            setMenuOpen(false);
            onReset();
          }}
          className="flex items-center gap-3 cursor-pointer"
        >
          <span className="font-heading text-[21px] sm:text-[26px] tracking-tight text-white whitespace-nowrap">
            Mainframe®
          </span>
          <span
            aria-hidden="true"
            className="text-[25px] sm:text-[30px] text-white select-none tracking-[-0.02em] leading-none"
          >
            ✳︎
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center text-[23px] text-white"
        >
          {NAV_LINKS.map((item, index) => (
            <Fragment key={item.topic}>
              <a
                href={item.href}
                onClick={(event) => handleLinkClick(event, item.topic)}
                className="hover:opacity-60 transition-opacity whitespace-nowrap"
              >
                {item.label}
              </a>
              {index < NAV_LINKS.length - 1 && (
                <span aria-hidden="true" className="whitespace-pre">
                  {', '}
                </span>
              )}
            </Fragment>
          ))}
        </nav>

        <a
          href="#contact"
          onClick={(event) => handleLinkClick(event, 'contact')}
          className="hidden md:inline-block text-[23px] text-white underline underline-offset-2 hover:opacity-60 transition-opacity whitespace-nowrap"
        >
          Get in touch
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          className="md:hidden flex flex-col justify-center items-center gap-[5px] p-2 -mr-2 cursor-pointer"
        >
          <span
            className={`block w-6 h-[2px] bg-white transition-all duration-300 ${
              menuOpen ? 'translate-y-[7px] rotate-45' : ''
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-white transition-all duration-300 ${
              menuOpen ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-white transition-all duration-300 ${
              menuOpen ? '-translate-y-[7px] -rotate-45' : ''
            }`}
          />
        </button>
      </header>

      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-[9] bg-black/90 backdrop-blur-md flex flex-col justify-center items-start px-8 gap-8 md:hidden transition-opacity duration-300 ${
          menuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        {NAV_LINKS.map((item) => (
          <a
            key={item.topic}
            href={item.href}
            tabIndex={menuOpen ? 0 : -1}
            onClick={(event) => handleLinkClick(event, item.topic)}
            className="text-[32px] font-medium text-white hover:opacity-60 transition-opacity"
          >
            {item.label}
          </a>
        ))}
        <a
          href="#contact"
          tabIndex={menuOpen ? 0 : -1}
          onClick={(event) => handleLinkClick(event, 'contact')}
          className="text-[32px] font-medium text-white underline underline-offset-4 hover:opacity-60 transition-opacity"
        >
          Get in touch
        </a>
      </div>
    </>
  );
}
