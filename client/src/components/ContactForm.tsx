import { useState } from 'react';
import { Mail, Phone, MapPin, CheckCircle2, AlertCircle } from 'lucide-react';

const initialForm = { name: '', email: '', phone: '', message: '' };

type FormStatus = { type: 'success' | 'error'; message: string } | null;

export default function ContactForm() {
  const [formData, setFormData] = useState(initialForm);
  const [status, setStatus] = useState<FormStatus>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setStatus(null);
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (name.length < 2 || message.length < 10) {
      setStatus({ type: 'error', message: 'يرجى إدخال اسم صحيح ورسالة لا تقل عن 10 أحرف.' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({ type: 'error', message: 'يرجى إدخال بريد إلكتروني صحيح.' });
      return;
    }

    setIsSubmitting(true);
    // جاهز للربط مع API؛ لا يتم فقدان حالة النموذج أثناء الإرسال.
    await new Promise((resolve) => setTimeout(resolve, 350));
    setIsSubmitting(false);
    setStatus({ type: 'success', message: 'تم استلام رسالتك بنجاح، وسنتواصل معك قريباً.' });
    setFormData(initialForm);
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="section-title">تواصل معنا</h2>
        <div className="gradient-underline" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-primary mb-8">معلومات الاتصال</h3>
            <div className="space-y-6">
              <div className="flex items-start gap-4"><div className="bg-primary text-white p-3 rounded-lg flex-shrink-0"><MapPin size={24} aria-hidden="true" /></div><div><h4 className="font-bold text-gray-900 mb-2">العنوان</h4><p className="text-gray-600">صنعاء - شارع الستين - أمام البرلمان الجديد</p></div></div>
              <div className="flex items-start gap-4"><div className="bg-primary text-white p-3 rounded-lg flex-shrink-0"><Phone size={24} aria-hidden="true" /></div><div><h4 className="font-bold text-gray-900 mb-2">الهاتف</h4><p className="text-gray-600">00967 777603050</p><p className="text-gray-600">00967 777409273</p></div></div>
              <div className="flex items-start gap-4"><div className="bg-primary text-white p-3 rounded-lg flex-shrink-0"><Mail size={24} aria-hidden="true" /></div><div><h4 className="font-bold text-gray-900 mb-2">البريد الإلكتروني</h4><p className="text-gray-600">contact@asserag.com</p><p className="text-gray-600">wadishoaa@yahoo.com</p></div></div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-lg">
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              {status && (
                <div role="status" aria-live="polite" className={`flex items-center gap-2 rounded-lg p-3 text-sm ${status.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                  {status.type === 'success' ? <CheckCircle2 size={18} aria-hidden="true" /> : <AlertCircle size={18} aria-hidden="true" />}
                  <span>{status.message}</span>
                </div>
              )}
              <div><label htmlFor="contact-name" className="block text-gray-700 font-semibold mb-2">الاسم</label><input id="contact-name" type="text" name="name" value={formData.name} onChange={handleChange} required minLength={2} autoComplete="name" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary" placeholder="أدخل اسمك" /></div>
              <div><label htmlFor="contact-email" className="block text-gray-700 font-semibold mb-2">البريد الإلكتروني</label><input id="contact-email" type="email" name="email" value={formData.email} onChange={handleChange} required autoComplete="email" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary" placeholder="أدخل بريدك الإلكتروني" /></div>
              <div><label htmlFor="contact-phone" className="block text-gray-700 font-semibold mb-2">رقم الهاتف</label><input id="contact-phone" type="tel" name="phone" value={formData.phone} onChange={handleChange} autoComplete="tel" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary" placeholder="أدخل رقم هاتفك" /></div>
              <div><label htmlFor="contact-message" className="block text-gray-700 font-semibold mb-2">الرسالة</label><textarea id="contact-message" name="message" value={formData.message} onChange={handleChange} required minLength={10} rows={5} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary resize-none" placeholder="أدخل رسالتك" /></div>
              <button type="submit" disabled={isSubmitting} className="w-full bg-secondary text-white py-3 rounded-lg font-bold hover:shadow-lg transition-all disabled:opacity-60 disabled:cursor-wait">
                {isSubmitting ? 'جارٍ الإرسال...' : 'إرسال الرسالة'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
