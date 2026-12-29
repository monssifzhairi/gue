import { Layers, BrainCircuit, Trophy } from 'lucide-react';
import Reveal from './Reveal';

const STEPS = [
  {
    number: '01',
    title: 'اكتشف البطاقات',
    description: 'تعرف على نجوم كرة القدم واكتشف عالم التحديات الكروية.',
    Icon: Layers,
  },
  {
    number: '02',
    title: 'اختبر معلوماتك',
    description: 'اربط بين اللاعبين وجنسياتهم وأنديتهم وإنجازاتهم.',
    Icon: BrainCircuit,
  },
  {
    number: '03',
    title: 'تحدَّ أصدقاءك',
    description: 'شارك المتعة والمنافسة واكتشف من يمتلك المعرفة الكروية الأكبر.',
    Icon: Trophy,
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-20 sm:py-28 bg-obsidian">
      <div className="gold-rule absolute top-0 inset-x-0" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <span className="inline-block text-xs font-extrabold tracking-[0.2em] text-gold uppercase mb-4">
            طريقة اللعب
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-ivory leading-tight">
            ثلاث خطوات نحو التحدي الكروي
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {STEPS.map(({ number, title, description, Icon }, index) => (
            <Reveal key={number} delay={index * 120}>
              <div className="group relative h-full rounded-2xl bg-charcoal border border-white/10 hover:border-gold/50 p-8 transition-all duration-300">
                <div className="flex items-center justify-between mb-8">
                  <span dir="ltr" className="text-4xl font-black text-gold/70 tracking-wider">
                    {number}
                  </span>
                  <div className="w-12 h-12 rounded-xl bg-obsidian border border-gold/30 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-obsidian transition-colors duration-300">
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <h3 className="text-xl font-extrabold text-ivory mb-3 group-hover:text-gold transition-colors">
                  {title}
                </h3>
                <p className="text-muted leading-relaxed text-sm sm:text-base">
                  {description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
