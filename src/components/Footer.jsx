import { MessageCircle } from 'lucide-react';
import { NAV_LINKS, ORDER_CONFIG } from '../data/assets';

export default function Footer() {
  const whatsappHref = ORDER_CONFIG.whatsappNumber
    ? `https://wa.me/${ORDER_CONFIG.whatsappNumber}?text=${encodeURIComponent(
        'السلام عليكم، أرغب في طلب لعبة GUESS.'
      )}`
    : '#order';

  return (
    <footer className="relative bg-obsidian border-t border-gold/20 pt-14 pb-8">
      <div className="gold-rule absolute top-0 inset-x-0" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-10 border-b border-white/10">
          {/* Brand */}
          <div className="text-center md:text-right">
            <a href="#top" className="inline-flex items-center gap-2.5 mb-3">
              <span className="w-8 h-8 rounded-full border border-gold/70 bg-charcoal flex items-center justify-center text-gold font-black text-sm">
                ?
              </span>
              <span dir="ltr" className="text-2xl font-black tracking-brand text-ivory">
                GUESS
              </span>
            </a>
            <p className="text-sm text-muted max-w-sm leading-relaxed">
              لا تكتفِ بمشاهدة كرة القدم... اختبر مدى معرفتك بها!
            </p>
          </div>

          {/* Navigation */}
          <nav
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-semibold text-ivory/75"
            aria-label="روابط التذييل"
          >
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-gold transition-colors">
                {link.label}
              </a>
            ))}
          </nav>

          {/* WhatsApp CTA */}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gold text-obsidian text-sm font-extrabold hover:bg-gold-light transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>اطلب عبر واتساب</span>
          </a>
        </div>

        <div className="pt-6 text-center text-xs text-muted">
          © GUESS — جميع الحقوق محفوظة
        </div>
      </div>
    </footer>
  );
}
