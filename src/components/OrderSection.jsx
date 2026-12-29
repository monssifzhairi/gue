import { MessageCircle } from 'lucide-react';
import Reveal from './Reveal';
import { GAME_CARDS, HERO_BG, ORDER_CONFIG } from '../data/assets';

const WHATSAPP_ORDER_MESSAGE =
  'السلام عليكم، مرحبا بكم، بغيت نطلب لعبة GUESS ⚽\n\n' +
  'المرجو تزويدي بتفاصيل اللعبة، الثمن وطريقة التوصيل.\n\n' +
  'شكراً لكم.';

/**
 * Builds the direct WhatsApp order URL with the pre-filled GUESS message.
 * Clicking the CTA opens WhatsApp with the message ready in the chat.
 */
export function buildWhatsAppUrl() {
  return `https://wa.me/${ORDER_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    WHATSAPP_ORDER_MESSAGE
  )}`;
}

export default function OrderSection() {
  const featuredCard = GAME_CARDS[2] ?? GAME_CARDS[0];
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <section id="order" className="relative overflow-hidden bg-charcoal py-20 sm:py-28">
      <div className="gold-rule absolute inset-x-0 top-0" />

      <img
        src={HERO_BG}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-10"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal via-obsidian/80 to-charcoal" />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-gold/25 bg-obsidian/95 shadow-[0_35px_90px_-30px_rgba(0,0,0,0.95)]">
            <div className="gold-rule absolute inset-x-0 top-0" />
            <div className="absolute -left-20 -top-20 h-56 w-56 rounded-full border border-gold/10" />
            <div className="absolute -left-10 -top-10 h-36 w-36 rounded-full border border-gold/10" />

            <div className="relative grid items-center gap-12 p-7 sm:p-11 lg:grid-cols-12 lg:p-14">
              {/* Direct WhatsApp CTA */}
              <div className="text-center lg:col-span-7 lg:text-right">
                <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-gold/35 bg-charcoal px-4 py-1.5 text-xs font-extrabold text-gold sm:text-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                  اطلب الآن
                </span>

                <h2 className="mb-5 text-3xl font-black leading-[1.3] text-ivory sm:text-4xl lg:text-[2.75rem]">
                  لعبتك على بُعد رسالة واحدة
                </h2>

                <p className="mx-auto mb-9 max-w-xl text-base leading-relaxed text-ivory/75 sm:text-lg lg:mx-0">
                  تواصل مع فريق GUESS عبر واتساب للحصول على تفاصيل اللعبة والثمن
                  وطريقة التوصيل.
                </p>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="اطلب لعبتك عبر واتساب"
                  className="btn-sheen inline-flex w-full items-center justify-center gap-3 rounded-full bg-gold px-8 py-4 text-base font-black text-obsidian shadow-[0_18px_45px_-12px_rgba(212,175,55,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-gold-light focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-light focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian sm:w-auto sm:px-11 sm:py-5 sm:text-lg"
                >
                  <MessageCircle className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" aria-hidden="true" />
                  <span>اطلب لعبتك عبر واتساب</span>
                </a>
              </div>

              {/* Product visual */}
              <div className="hidden justify-center md:flex lg:col-span-5">
                <div className="relative w-60 sm:w-64 lg:w-72">
                  <div className="absolute -inset-5 rounded-[2rem] border border-gold/15" />
                  <div className="card-frame relative rotate-2 overflow-hidden rounded-3xl border border-gold/40 bg-charcoal p-2 shadow-[0_35px_70px_-20px_rgba(0,0,0,0.95)] transition-transform duration-500 hover:rotate-0">
                    <img
                      src={featuredCard.image}
                      alt={`بطاقة ${featuredCard.nameAr} من لعبة GUESS`}
                      className="block h-auto w-full rounded-2xl"
                      loading="lazy"
                    />
                  </div>
                  <div className="absolute -bottom-5 right-6 rounded-full bg-gold px-4 py-2 text-xs font-extrabold text-obsidian shadow-lg">
                    ابدأ التحدي
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
