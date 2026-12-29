import { useEffect, useState } from 'react';
import { X, ZoomIn } from 'lucide-react';
import Reveal from './Reveal';
import { GAME_CARDS } from '../data/assets';

const FILTERS = [
  { id: 'all', label: 'الكل' },
  { id: 'players', label: 'اللاعبون' },
  { id: 'clubs', label: 'الأندية' },
  { id: 'coaches', label: 'المدربون' },
];

export default function ProductShowcase() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedCard, setSelectedCard] = useState(null);

  const visibleCards =
    activeFilter === 'all'
      ? GAME_CARDS
      : GAME_CARDS.filter((card) => card.category === activeFilter);

  useEffect(() => {
    if (!selectedCard) return;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') setSelectedCard(null);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCard]);

  return (
    <section id="showcase" className="relative py-20 sm:py-28 bg-charcoal">
      <div className="gold-rule absolute top-0 inset-x-0" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <span className="inline-block text-xs font-extrabold tracking-[0.2em] text-gold uppercase mb-3">
              معرض البطاقات
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-ivory leading-tight">
              لمحة من عالم بطاقات <span dir="ltr" className="text-gold">GUESS</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="تصفية البطاقات">
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveFilter(filter.id)}
                  className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                    isActive
                      ? 'bg-gold text-obsidian'
                      : 'bg-obsidian text-ivory/75 border border-white/10 hover:border-gold/50 hover:text-gold'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleCards.map((card, index) => (
            <button
              key={card.id}
              type="button"
              onClick={() => setSelectedCard(card)}
              className="group text-right card-frame rounded-2xl bg-obsidian border border-white/10 overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <div className="relative p-2.5 bg-obsidian">
                <img
                  src={card.image}
                  alt={`بطاقة ${card.nameAr}`}
                  className="w-full h-auto rounded-xl block"
                  loading="lazy"
                />
                <span className="absolute top-5 left-5 w-9 h-9 rounded-full bg-obsidian/85 border border-gold/40 text-gold flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4" />
                </span>
              </div>
              <div className="px-4 py-3.5 border-t border-white/5 flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-base font-extrabold text-ivory group-hover:text-gold transition-colors">
                    {card.nameAr}
                  </h3>
                  <p dir="ltr" className="text-xs text-muted font-medium text-right">
                    {card.nameEn}
                  </p>
                </div>
                <span className="shrink-0 text-xs font-bold text-gold/90 bg-gold/10 px-2.5 py-1 rounded-full">
                  {card.categoryLabel}
                </span>
              </div>
            </button>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-muted">
          صور البطاقات المعروضة من منتج GUESS الفعلي.
        </p>
      </div>

      {/* Lightbox Modal */}
      {selectedCard && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
          onClick={() => setSelectedCard(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`معاينة بطاقة ${selectedCard.nameAr}`}
        >
          <div
            className="relative max-w-sm w-full rounded-2xl bg-charcoal border border-gold/40 p-3 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCard(null)}
              className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-gold text-obsidian flex items-center justify-center shadow-lg hover:bg-gold-light transition-colors"
              aria-label="إغلاق المعاينة"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={selectedCard.image}
              alt={`بطاقة ${selectedCard.nameAr}`}
              className="w-full h-auto rounded-xl block"
            />
            <div className="pt-3 px-2 flex items-center justify-between gap-3">
              <div>
                <p className="text-lg font-extrabold text-ivory">{selectedCard.nameAr}</p>
                <p dir="ltr" className="text-xs text-muted text-right">{selectedCard.nameEn}</p>
              </div>
              <span className="text-xs font-bold text-gold bg-gold/10 px-3 py-1 rounded-full">
                {selectedCard.categoryLabel}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
