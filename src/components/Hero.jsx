import { ArrowLeft, ChevronDown, Sparkles } from 'lucide-react';
import { HERO_BG, GAME_CARDS } from '../data/assets';

export default function Hero() {
  const [bounou, bayern, kane, enrique] = GAME_CARDS;

  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden bg-obsidian"
    >
      {/* Stadium background provided by the brand */}
      <div className="absolute inset-0">
        <img
          src={HERO_BG}
          alt="أجواء ملعب كرة قدم لعلامة GUESS"
          className="w-full h-full object-cover object-center opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/85 to-obsidian/70" />
        <div className="absolute inset-0 bg-gradient-to-l from-obsidian/75 via-transparent to-obsidian/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(8,8,8,0.55)_100%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-center">
          {/* Copy */}
          <div className="lg:col-span-6 text-center lg:text-right">
            <div className="animate-fade-up inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-gold/40 bg-charcoal/80 mb-7">
              <Sparkles className="w-4 h-4 text-gold" />
              <span className="text-xs sm:text-sm font-bold text-gold">
                لعبة بطاقات تحدي كرة القدم
              </span>
            </div>

            <div className="animate-fade-up-delay-1 mb-4">
              <span
                dir="ltr"
                className="inline-block text-4xl sm:text-5xl font-black tracking-brand text-gold"
              >
                GUESS
              </span>
            </div>

            <h1 className="animate-fade-up-delay-1 text-3xl sm:text-5xl lg:text-[3.25rem] font-black text-ivory leading-[1.25] mb-5">
              اكتشف متعة كرة القدم بطريقة مختلفة!
            </h1>

            <p className="animate-fade-up-delay-2 text-base sm:text-lg text-ivory/80 leading-relaxed max-w-xl mx-auto lg:mx-0 mb-4">
              لعبة البطاقات التي تجمع بين المعرفة الكروية والذكاء وسرعة البديهة
              وروح المنافسة.
            </p>

            <p className="animate-fade-up-delay-2 text-sm sm:text-base text-muted leading-relaxed max-w-xl mx-auto lg:mx-0 mb-9">
              اختبر معلوماتك عن نجوم كرة القدم، واربط بين اللاعبين وجنسياتهم
              وأنديتهم وإنجازاتهم، وتحدَّ أصدقاءك في تجربة مليئة بالتشويق
              والتحدي.
            </p>

            <div className="animate-fade-up-delay-3 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#order"
                className="btn-sheen w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-gold text-obsidian font-extrabold text-base hover:bg-gold-light transition-colors shadow-lg shadow-gold/15"
              >
                <span>اطلب بطاقاتك الآن</span>
                <ArrowLeft className="w-4 h-4" />
              </a>
              <a
                href="#about"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-gold/45 text-ivory font-bold text-base hover:border-gold hover:text-gold transition-colors bg-charcoal/40"
              >
                <span>اكتشف اللعبة</span>
              </a>
            </div>
          </div>

          {/* Product imagery — the visual focus */}
          <div className="lg:col-span-6 flex items-center justify-center">
            <div className="relative w-full max-w-md sm:max-w-lg h-[340px] sm:h-[440px] flex items-center justify-center">
              <div className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full border border-gold/15" />
              <div className="absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full border border-gold/10" />

              {/* Side cards */}
              <div className="hidden sm:block absolute left-0 top-12 w-40 lg:w-44 rounded-2xl overflow-hidden border border-gold/30 shadow-2xl -rotate-12 hover:-rotate-6 hover:-translate-y-2 transition-all duration-500 z-10">
                <img src={enrique.image} alt={`بطاقة ${enrique.nameAr}`} className="w-full h-auto block" />
              </div>
              <div className="hidden sm:block absolute right-0 top-12 w-40 lg:w-44 rounded-2xl overflow-hidden border border-gold/30 shadow-2xl rotate-12 hover:rotate-6 hover:-translate-y-2 transition-all duration-500 z-10">
                <img src={bayern.image} alt={`بطاقة ${bayern.nameAr}`} className="w-full h-auto block" />
              </div>

              {/* Center featured card */}
              <div className="relative w-52 sm:w-60 rounded-2xl overflow-hidden border-2 border-gold/60 shadow-[0_30px_70px_-18px_rgba(0,0,0,0.95)] z-20 hover:-translate-y-2 transition-transform duration-500">
                <img src={bounou.image} alt={`بطاقة ${bounou.nameAr}`} className="w-full h-auto block" />
              </div>

              {/* Mobile peeking cards */}
              <div className="sm:hidden absolute -right-2 top-8 w-32 rounded-xl overflow-hidden border border-gold/30 shadow-xl rotate-12 z-10 opacity-90">
                <img src={bayern.image} alt={`بطاقة ${bayern.nameAr}`} className="w-full h-auto block" />
              </div>
              <div className="sm:hidden absolute -left-2 top-8 w-32 rounded-xl overflow-hidden border border-gold/30 shadow-xl -rotate-12 z-10 opacity-90">
                <img src={kane.image} alt={`بطاقة ${kane.nameAr}`} className="w-full h-auto block" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        aria-label="الانتقال إلى قسم عن اللعبة"
        className="hidden sm:flex absolute bottom-7 left-1/2 -translate-x-1/2 flex-col items-center gap-1 text-gold/70 hover:text-gold transition-colors"
      >
        <span className="text-[11px] font-semibold tracking-wide">اكتشف المزيد</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </a>
    </section>
  );
}
