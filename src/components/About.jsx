import Reveal from './Reveal';
import { GAME_CARDS } from '../data/assets';

const HIGHLIGHTS = [
  { title: 'نجوم العالم', text: 'لاعبون ومدربون وأندية من عالم كرة القدم' },
  { title: 'تحدٍّ جماعي', text: 'مثالية للأصدقاء والعائلة والتجمعات' },
  { title: 'تصميم فاخر', text: 'بطاقات بهوية بصرية أنيقة وواضحة' },
];

export default function About() {
  const [bounou, bayern, kane, enrique] = GAME_CARDS;

  return (
    <section id="about" className="relative py-20 sm:py-28 bg-charcoal">
      <div className="gold-rule absolute top-0 inset-x-0" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Copy */}
          <Reveal className="lg:col-span-6 order-2 lg:order-1">
            <span className="inline-block text-xs font-extrabold tracking-[0.2em] text-gold uppercase mb-4">
              عن اللعبة
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-black text-ivory leading-[1.3] mb-6">
              ليست مجرد بطاقات...
              <br />
              <span className="text-gold">إنها تحدٍّ كروي!</span>
            </h2>
            <p className="text-base sm:text-lg text-ivory/80 leading-[1.9] mb-8">
              اختبر معلوماتك عن نجوم كرة القدم، واربط بين اللاعبين وجنسياتهم
              وأنديتهم وإنجازاتهم، وتحدَّ أصدقاءك في تجربة مليئة بالتشويق
              والتحدي.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10">
              {HIGHLIGHTS.map((item) => (
                <div key={item.title} className="pt-4">
                  <p className="text-gold font-extrabold text-base mb-1">{item.title}</p>
                  <p className="text-sm text-muted leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Product photography */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              <Reveal className="space-y-4 sm:space-y-6">
                <div className="card-frame rounded-2xl overflow-hidden border border-gold/25 bg-obsidian p-1.5">
                  <img
                    src={kane.image}
                    alt={`بطاقة ${kane.nameAr}`}
                    className="w-full h-auto rounded-xl block"
                    loading="lazy"
                  />
                </div>
                <div className="card-frame rounded-2xl overflow-hidden border border-gold/25 bg-obsidian p-1.5">
                  <img
                    src={bounou.image}
                    alt={`بطاقة ${bounou.nameAr}`}
                    className="w-full h-auto rounded-xl block"
                    loading="lazy"
                  />
                </div>
              </Reveal>
              <Reveal delay={120} className="space-y-4 sm:space-y-6 mt-8 sm:mt-12">
                <div className="card-frame rounded-2xl overflow-hidden border border-gold/25 bg-obsidian p-1.5">
                  <img
                    src={bayern.image}
                    alt={`بطاقة ${bayern.nameAr}`}
                    className="w-full h-auto rounded-xl block"
                    loading="lazy"
                  />
                </div>
                <div className="card-frame rounded-2xl overflow-hidden border border-gold/25 bg-obsidian p-1.5">
                  <img
                    src={enrique.image}
                    alt={`بطاقة ${enrique.nameAr}`}
                    className="w-full h-auto rounded-xl block"
                    loading="lazy"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
