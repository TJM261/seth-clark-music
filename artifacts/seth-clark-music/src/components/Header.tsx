import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X, ChevronDown } from 'lucide-react';

const MENU_ITEMS = [
  { label: 'Home', href: '/', isLocal: true },
  {
    label: 'About Me', 
    href: '/about-me',
    children: [
      { label: 'The Complete Journey', href: '/about-me/the-complete-journey' }
    ]
  },
  {
    label: 'Albums',
    href: '/albums',
    children: [
      { label: 'Promethean Conception', href: '/albums/promethean-conception' },
      { label: 'All New Good Songs for Guitar', href: '/albums/all-new-good-songs-for-guitar' },
      { label: 'Mantis', href: '/albums/mantis' },
      { label: 'Electronica For Mammals', href: '/albums/electronica-for-mammals' }
    ]
  },
  { label: 'Gallery', href: 'https://sethpeterclarkmusic.com/gallery' }
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [location] = useLocation();
  const isInsetAlbum = location === '/albums/promethean-conception' || location === '/albums/all-new-good-songs-for-guitar';
  const isArtworkFirstAlbum = location === '/albums/mantis' || location === '/albums/electronica-for-mammals';

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <header className={`${isInsetAlbum ? 'relative bg-[#17131c]' : isArtworkFirstAlbum ? 'relative bg-[#17131c] lg:absolute lg:top-0 lg:left-0 lg:bg-transparent' : 'absolute top-0 left-0'} z-50 w-full text-white`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-24">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="block" aria-label="Seth Peter Clark Music Home">
              <img 
                className="hidden lg:block h-[100px] w-auto py-2" 
                src="https://sethpeterclarkmusic.com/images/logo/seth-peter-clark-music-logo-1a.png" 
                alt="Seth Peter Clark Music" 
              />
              <img 
                className="block lg:hidden h-16 w-auto" 
                src="https://sethpeterclarkmusic.com/images/logo/seth-peter-clark-music-logo-1a-mobile-square.png" 
                alt="Seth Peter Clark Music" 
              />
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex space-x-8">
            {MENU_ITEMS.map((item) => (
              <div key={item.label} className="relative group">
                {item.isLocal ? (
                  <Link href={item.href} className="flex items-center text-white hover:text-[#50d1d1] font-medium tracking-wide py-2 transition-colors">
                    {item.label}
                  </Link>
                ) : (
                  <a href={item.href} className="flex items-center text-white hover:text-[#50d1d1] font-medium tracking-wide py-2 transition-colors">
                    {item.label}
                    {item.children && <ChevronDown className="ml-1 h-4 w-4 text-white/70 group-hover:text-[#50d1d1] transition-colors" />}
                  </a>
                )}
                
                {/* Desktop Dropdown */}
                {item.children && (
                  <div className="absolute left-0 mt-0 w-64 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-all duration-200 transform origin-top-left translate-y-2 group-hover:translate-y-0 group-focus-within:translate-y-0 z-50">
                    <div className="bg-white rounded-lg shadow-xl ring-1 ring-black ring-opacity-5 overflow-hidden border border-gray-100 mt-2">
                      <div className="py-2">
                        {item.children.map((child) => (
                          <a 
                            key={child.label} 
                            href={child.href} 
                            className="block px-4 py-3 text-sm text-gray-700 hover:bg-slate-50 hover:text-cyan-600 transition-colors"
                          >
                            {child.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
               className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-[#50d1d1] hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#50d1d1] transition-colors"
              aria-expanded={isOpen}
               aria-controls="mobile-navigation"
            >
               <span className="sr-only">{isOpen ? 'Close main menu' : 'Open main menu'}</span>
              {isOpen ? (
                <X className="block h-6 w-6" aria-hidden="true" />
              ) : (
                <Menu className="block h-6 w-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
       <div id="mobile-navigation" className={`lg:hidden absolute w-full bg-white border-b border-gray-200 transition-all duration-300 ease-in-out ${isOpen ? 'max-h-[calc(100vh-96px)] opacity-100 visible overflow-y-auto' : 'max-h-0 opacity-0 invisible overflow-hidden'}`}>
        <div className="px-4 pt-2 pb-6 space-y-1 sm:px-6">
          {MENU_ITEMS.map((item) => (
            <MobileMenuItem key={item.label} item={item} />
          ))}
        </div>
      </div>
    </header>
  );
}

function MobileMenuItem({ item }: { item: any }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="block border-b border-gray-100 last:border-0">
      <div className="flex items-center justify-between">
        {item.isLocal ? (
          <Link href={item.href} className="flex-1 block py-4 text-base font-medium text-gray-900 hover:text-cyan-600">
            {item.label}
          </Link>
        ) : (
          <a href={item.href} className="flex-1 block py-4 text-base font-medium text-gray-900 hover:text-cyan-600">
            {item.label}
          </a>
        )}
        
        {item.children && (
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-4 text-gray-500 hover:text-cyan-600 focus:outline-none"
            aria-expanded={isExpanded}
            aria-label={`Toggle ${item.label} submenu`}
          >
            <ChevronDown className={`h-5 w-5 transform transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} />
          </button>
        )}
      </div>
      
      {item.children && (
        <div className={`pl-4 space-y-1 overflow-hidden transition-all duration-200 ease-in-out ${isExpanded ? 'max-h-96 opacity-100 mb-4' : 'max-h-0 opacity-0'}`}>
          {item.children.map((child: any) => (
            <a 
              key={child.label} 
              href={child.href} 
              className="block py-3 text-sm font-medium text-gray-600 hover:text-cyan-600"
            >
              {child.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
