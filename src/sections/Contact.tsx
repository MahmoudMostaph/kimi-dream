import { useEffect, useRef } from 'react';
import { MapPin, Phone, Clock, MessageCircle, Instagram, Send, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = sectionRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <span className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-4">
            تواصل معنا
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            نحن هنا <span className="text-gradient">لمساعدتك</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            زورنا في متجرنا أو تواصل معنا عبر الواتساب للاستفسارات والطلبات
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="reveal space-y-6">
            {/* Location Card */}
            <div className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">موقعنا</h3>
                  <p className="text-gray-600 mb-3">
                    المملكة العربية السعودية - تبوك - حي المروج - شارع أبو بكر الصديق
                    <br />
                    <span className="text-green-600">مقابل قاعة تركواز ووقت اللياقة</span>
                  </p>
                  <a
                    href="https://www.google.com/maps/search/?api=1&query=Tabuk+Al+Murooj+Abu+Bakr+As+Siddiq+Street"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 font-medium"
                  >
                    <ExternalLink className="w-4 h-4" />
                    عرض الموقع على الخريطة
                  </a>
                </div>
              </div>
            </div>

            {/* Phone Card */}
            <div className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl gradient-gold flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">رقم التواصل</h3>
                  <p className="text-gray-600 mb-3">
                    تواصل معنا عبر الواتساب للاستفسارات والطلبات
                  </p>
                  <a
                    href="https://wa.me/966580154064"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 font-medium"
                  >
                    <MessageCircle className="w-4 h-4" />
                    0580154064
                  </a>
                </div>
              </div>
            </div>

            {/* Working Hours */}
            <div className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-500 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 mb-2">أوقات العمل</h3>
                  <div className="space-y-1 text-gray-600">
                    <p>السبت - الخميس: 9:00 ص - 11:00 م</p>
                    <p>الجمعة: 4:00 م - 11:00 م</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="https://wa.me/966580154064"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1"
              >
                <Button className="w-full gradient-primary text-white py-6 rounded-xl">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  تواصل عبر واتساب
                </Button>
              </a>
              <a
                href="https://instagram.com/dreamofweight"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="icon" className="w-14 h-14 rounded-xl border-2">
                  <Instagram className="w-6 h-6" />
                </Button>
              </a>
              <a
                href="https://t.me/dreamofweight"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="icon" className="w-14 h-14 rounded-xl border-2">
                  <Send className="w-6 h-6" />
                </Button>
              </a>
            </div>
          </div>

          {/* Map */}
          <div className="reveal">
            <div className="bg-gray-100 rounded-2xl overflow-hidden h-full min-h-[400px] relative">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3456.789!2d36.5715!3d28.3995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDIzJzU4LjIiTiAzNsKwMzQnMTcuNCJF!5e0!3m2!1sen!2ssa!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '400px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              />
              <div className="absolute bottom-4 left-4 right-4">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Tabuk+Al+Murooj+Abu+Bakr+As+Siddiq+Street"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button className="w-full bg-white text-gray-900 hover:bg-gray-100 shadow-lg">
                    <MapPin className="w-5 h-5 mr-2" />
                    فتح في خرائط Google
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
