import { useState } from 'react';
import { AlertCircle, MessageCircle, RotateCcw, ShieldCheck } from 'lucide-react';
import Reveal from './Reveal';
import { ORDER_CONFIG } from '../data/assets';

const INITIAL_FORM = {
  fullName: '',
  phone: '',
  city: '',
  quantity: '1',
  notes: '',
};

function validate(data) {
  const errors = {};

  if (!data.fullName.trim()) {
    errors.fullName = 'الرجاء إدخال الاسم الكامل.';
  } else if (data.fullName.trim().length < 3) {
    errors.fullName = 'الاسم الكامل قصير جداً، تحقق من الإدخال.';
  }

  const digits = data.phone.replace(/[^\d]/g, '');
  if (!data.phone.trim()) {
    errors.phone = 'الرجاء إدخال رقم الهاتف.';
  } else if (digits.length < 9) {
    errors.phone = 'رقم الهاتف غير مكتمل، أدخل رقماً صحيحاً.';
  }

  if (!data.city.trim()) {
    errors.city = 'الرجاء إدخال المدينة.';
  }

  const qty = Number(data.quantity);
  if (!data.quantity || Number.isNaN(qty)) {
    errors.quantity = 'الرجاء تحديد عدد النسخ.';
  } else if (!Number.isInteger(qty) || qty < 1) {
    errors.quantity = 'عدد النسخ يجب أن يكون 1 على الأقل.';
  } else if (qty > 99) {
    errors.quantity = 'للطلبات الكبيرة تواصل معنا عبر واتساب.';
  }

  return errors;
}

/**
 * Builds the WhatsApp order URL with a pre-filled Arabic (Darija) message.
 * The customer still presses "Send" inside WhatsApp — nothing is sent automatically.
 */
export function buildWhatsAppUrl(data) {
  const lines = [
    'السلام عليكم، بغيت نطلب لعبة GUESS ⚽',
    '',
    `الاسم: ${data.fullName.trim()}`,
    '',
    `رقم الهاتف: ${data.phone.trim()}`,
    '',
    `المدينة: ${data.city.trim()}`,
    '',
    `عدد النسخ: ${data.quantity}`,
    '',
    `ملاحظات إضافية: ${data.notes.trim() || 'لا يوجد'}`,
    '',
    'المرجو تأكيد الطلب وإخباري بتفاصيل التوصيل.',
    '',
    'شكراً لكم.',
  ];

  return `https://wa.me/${ORDER_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    lines.join('\n')
  )}`;
}

const inputBase =
  'w-full rounded-xl bg-obsidian border px-4 py-3.5 text-ivory placeholder:text-ivory/35 focus:outline-none focus:ring-1 transition-colors';

export default function OrderSection() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate(formData);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      const firstError = Object.keys(nextErrors)[0];
      const el = document.getElementById(firstError);
      if (el) el.focus();
      return;
    }

    // No backend: details stay local and are handed to WhatsApp on the next step.
    setSubmittedData({ ...formData });
  };

  const handleReset = () => {
    setSubmittedData(null);
    setFormData(INITIAL_FORM);
    setErrors({});
  };

  const fieldError = (name) =>
    errors[name] ? (
      <p id={`${name}-error`} role="alert" className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-red-400">
        <AlertCircle className="w-3.5 h-3.5" />
        <span>{errors[name]}</span>
      </p>
    ) : null;

  const inputClass = (name) =>
    `${inputBase} ${
      errors[name]
        ? 'border-red-400/70 focus:border-red-400 focus:ring-red-400'
        : 'border-white/15 focus:border-gold focus:ring-gold'
    }`;

  return (
    <section id="order" className="relative py-20 sm:py-28 bg-charcoal">
      <div className="gold-rule absolute top-0 inset-x-0" />

      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <Reveal className="text-center mb-12">
          <span className="inline-block text-xs font-extrabold tracking-[0.2em] text-gold uppercase mb-3">
            اطلب الآن
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-ivory mb-4">
            اطلب بطاقات <span dir="ltr" className="text-gold">GUESS</span> الخاصة بك
          </h2>
          <p className="text-muted text-base sm:text-lg max-w-xl mx-auto">
            املأ النموذج ثم أرسل طلبك عبر واتساب، وسيتواصل معك فريق GUESS
            لتأكيد التفاصيل.
          </p>
        </Reveal>

        <Reveal delay={80}>
          <div className="rounded-3xl bg-obsidian border border-gold/25 p-6 sm:p-10 shadow-2xl">
            {submittedData ? (
              <div className="text-center py-2 space-y-7">
                <div className="w-16 h-16 rounded-full bg-gold/15 border border-gold/50 text-gold flex items-center justify-center mx-auto">
                  <ShieldCheck className="w-8 h-8" />
                </div>

                <div className="space-y-3 max-w-lg mx-auto">
                  <h3 className="text-xl sm:text-2xl font-black text-ivory leading-relaxed">
                    شكراً لاهتمامكم بلعبة GUESS! سيتم فتح واتساب لإرسال طلبكم.
                  </h3>
                  <p className="text-sm sm:text-base text-muted leading-relaxed">
                    بعد تأكيد الطلب، سنتواصل معكم قريباً لتقديم تفاصيل اللعبة
                    وطريقة التوصيل.
                  </p>
                </div>

                {/* Order summary */}
                <div className="max-w-md mx-auto text-right rounded-2xl bg-charcoal border border-white/10 p-5 space-y-2.5 text-sm">
                  <SummaryRow label="الاسم الكامل" value={submittedData.fullName} />
                  <SummaryRow label="رقم الهاتف" value={submittedData.phone} ltr />
                  <SummaryRow label="المدينة" value={submittedData.city} />
                  <SummaryRow label="عدد النسخ" value={submittedData.quantity} gold />
                  {submittedData.notes.trim() && (
                    <div className="pt-2 border-t border-white/10">
                      <span className="text-muted block mb-1">ملاحظات إضافية</span>
                      <span className="text-ivory/85">{submittedData.notes}</span>
                    </div>
                  )}
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={buildWhatsAppUrl(submittedData)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-sheen w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gold text-obsidian font-extrabold hover:bg-gold-light transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>إرسال الطلب عبر واتساب</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-gold/40 text-ivory font-bold hover:border-gold hover:text-gold transition-colors"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>تقديم طلب آخر</span>
                  </button>
                </div>

                <p className="text-xs text-muted">
                  اضغط الزر أعلاه لفتح واتساب برسالة جاهزة، ثم اضغط إرسال بنفسك.
                  لا يتم تأكيد الطلب إلا بعد تواصل فريق GUESS معك.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="fullName" className="block text-sm font-bold text-ivory/90 mb-2">
                      الاسم الكامل <span className="text-gold">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      aria-required="true"
                      aria-invalid={!!errors.fullName}
                      aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="أدخل اسمك الكامل"
                      className={inputClass('fullName')}
                    />
                    {fieldError('fullName')}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-bold text-ivory/90 mb-2">
                      رقم الهاتف <span className="text-gold">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      aria-required="true"
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                      dir="ltr"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+212 6XX XXX XXX"
                      className={`${inputClass('phone')} text-right`}
                    />
                    {fieldError('phone')}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="city" className="block text-sm font-bold text-ivory/90 mb-2">
                      المدينة <span className="text-gold">*</span>
                    </label>
                    <input
                      id="city"
                      name="city"
                      type="text"
                      autoComplete="address-level2"
                      required
                      aria-required="true"
                      aria-invalid={!!errors.city}
                      aria-describedby={errors.city ? 'city-error' : undefined}
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="مثال: الدار البيضاء، الرباط..."
                      className={inputClass('city')}
                    />
                    {fieldError('city')}
                  </div>

                  <div>
                    <label htmlFor="quantity" className="block text-sm font-bold text-ivory/90 mb-2">
                      عدد النسخ المطلوبة <span className="text-gold">*</span>
                    </label>
                    <input
                      id="quantity"
                      name="quantity"
                      type="number"
                      min="1"
                      max="99"
                      step="1"
                      required
                      aria-required="true"
                      aria-invalid={!!errors.quantity}
                      aria-describedby={errors.quantity ? 'quantity-error' : undefined}
                      value={formData.quantity}
                      onChange={handleChange}
                      className={inputClass('quantity')}
                    />
                    {fieldError('quantity')}
                  </div>
                </div>

                <div>
                  <label htmlFor="notes" className="block text-sm font-bold text-ivory/90 mb-2">
                    ملاحظات إضافية{' '}
                    <span className="text-muted font-normal">(اختياري)</span>
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={3}
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="أي تفاصيل إضافية حول طلبك أو التوصيل..."
                    className={`${inputClass('notes')} resize-none`}
                  />
                </div>

                <button
                  type="submit"
                  className="btn-sheen w-full inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-gold text-obsidian font-extrabold text-base hover:bg-gold-light transition-colors shadow-lg shadow-gold/15"
                >
                  <span>تأكيد الطلب عبر واتساب</span>
                  <MessageCircle className="w-4 h-4" />
                </button>

                <p className="text-center text-xs text-muted leading-relaxed">
                  بالضغط على الزر سيتم فتح واتساب برسالة جاهزة لطلبك — لن يتم
                  إرسال أي شيء تلقائياً.
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function SummaryRow({ label, value, ltr = false, gold = false }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-muted shrink-0">{label}</span>
      <span
        dir={ltr ? 'ltr' : undefined}
        className={`font-bold text-left ${gold ? 'text-gold' : 'text-ivory'}`}
      >
        {value}
      </span>
    </div>
  );
}
