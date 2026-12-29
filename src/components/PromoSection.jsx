import { ArrowLeft, MessageCircle } from 'lucide-react';
import Reveal from './Reveal';
import { HERO_BG, GAME_CARDS, ORDER_CONFIG } from '../data/assets';

export default function PromoSection() {
  const featured = GAME_CARDS[0];

  const whatsappHref = ORDER_CONFIG.whatsappNumber
    ? `https://wa.me/${ORDER_CONFIG.whatsappNumber}?text=${encodeURIComponent(
        'السلام عليكم، أرغب في طلب لعبة GUESS.'
      )}`
    : '#order';

  return (
    <section className="relative py-20 sm:py-28 bg-obsidian overflow-hidden">
      <div className="gold-rule absolute top-0 inset-x-0" />

      <img
        src={HERO_BG}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-10"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian via-obsidian/85 to-obsidian" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Copy */}
          <Reveal className="lg:col-span-7 text-center lg:text-right">
            <span className="inline-block px-4 py-1.5 rounded-full border border-gold/40 bg-charcoal/70 text-gold text-xs sm:text-sm font-bold mb-6">
              جاهز للتحدي؟
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.9rem] font-black text-ivory leading-[1.3] mb-6">
              لا تكتفِ بمشاهدة كرة القدم...
              <br />
              <span className="text-gold">اختبر مدى معرفتك بها!</span>
            </h2>

            <p className="text-base sm:text-lg text-ivory/80 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-9">
              اجعل كل جلسة مع أصدقائك فرصة لتحدٍّ جديد، واكتشف من هو خبير كرة
              القدم الحقيقي.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#order"
                className="btn-sheen w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-9 py-4 rounded-full bg-gold text-obsidian font-extrabold text-base hover:bg-gold-light transition-colors shadow-lg shadow-gold/15"
              >
                <span>اطلب بطاقاتك الآن وابدأ التحدي!</span>
                <ArrowLeft className="w-4 h-4" />
              </a>
              <a
                href={whatsappHref}
                target={whatsappHref.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full border border-gold/45 text-ivory font-bold hover:border-gold hover:text-gold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>تواصل عبر واتساب</span>
              </a>
            </div>
          </Reveal>

          {/* Product visual */}
          <div className="lg:col-span-5 flex justify-center">
            <Reveal delay={120}>
              <div className="relative w-64 sm:w-72">
                <div className="absolute -inset-6 rounded-[2rem] border border-gold/15" />
                <div className="relative rounded-3xl overflow-hidden border border-gold/40 bg-charcoal p-2 shadow-[0_35px_70px_-20px_rgba(0,0,0,0.95)] rotate-2 hover:rotate-0 transition-transform duration-500">
                  <img
                    src={featured.image}
                    alt={`بطاقة ${featured.nameAr} من لعبة GUESS`}
                    className="w-full h-auto rounded-2xl block"
                    loading="lazy"
                  />
                </div>
                <div className="absolute -bottom-6 right-6 px-4 py-2 rounded-full bg-gold text-obsidian text-xs font-extrabold shadow-lg">
                  بطاقات GUESS
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
