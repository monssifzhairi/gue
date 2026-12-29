import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../data/assets';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-obsidian/95 backdrop-blur-md border-b border-gold/20 py-3'
          : 'bg-gradient-to-b from-obsidian/85 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
        {/* Brand mark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-full"
          aria-label="GUESS — الرئيسية"
        >
          <span className="w-8 h-8 rounded-full border border-gold/70 bg-charcoal flex items-center justify-center text-gold font-black text-sm transition-transform duration-300 group-hover:scale-105">
            ?
          </span>
          <span
            dir="ltr"
            className="text-xl font-black tracking-brand text-ivory group-hover:text-gold transition-colors"
          >
            GUESS
          </span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden lg:flex items-center gap-8" aria-label="التنقل الرئيسي">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-semibold transition-colors ${
                link.href === '#order'
                  ? 'text-gold hover:text-gold-light'
                  : 'text-ivory/80 hover:text-gold'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#order"
            className="px-5 py-2.5 rounded-full bg-gold text-obsidian text-sm font-extrabold hover:bg-gold-light transition-colors"
          >
            اطلب بطاقاتك الآن
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="lg:hidden p-2 rounded-lg border border-gold/30 text-ivory hover:text-gold hover:border-gold transition-colors"
          aria-label={menuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu drawer */}
      <div
        id="mobile-menu"
        className={`lg:hidden overflow-hidden transition-[max-height,opacity] duration-300 ease-out ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav
          className="bg-obsidian/98 backdrop-blur-md border-t border-gold/15 px-5 pt-2 pb-5 space-y-1"
          aria-label="قائمة الجوال"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`block py-3 text-base font-semibold transition-colors ${
                link.href === '#order'
                  ? 'mt-2 text-center rounded-full bg-gold text-obsidian font-extrabold hover:bg-gold-light'
                  : 'text-ivory/85 hover:text-gold border-b border-white/5'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
