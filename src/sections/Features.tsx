import { useEffect, useRef } from 'react';
import { ShieldCheck, MessageCircle, Truck, Tag, Clock, Headphones, RefreshCw, Award } from 'lucide-react';
import { features } from '@/data/products';

const iconMap: Record<string, React.ElementType> = {
  ShieldCheck,
  MessageCircle,
  Truck,
  Tag,
  Clock,
  Headphones,
  RefreshCw,
  Award,
};

export default function Features() {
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
    <section id="features" ref={sectionRef} className="py-20 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #16a34a 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 reveal">
          <span className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-4">
            لماذا تختارنا
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            نحن نقدم <span className="text-gradient">الأفضل دائماً</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            نسعى جاهدين لتقديم أفضل المنتجات والخدمات لضمان رضاكم التام وتحقيق أهدافكم الصحية
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon] || ShieldCheck;
            return (
              <div
                key={feature.id}
                className="reveal group text-center p-6 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-green-100"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="feature-icon mx-auto mb-4 w-16 h-16 group-hover:scale-110 transition-transform">
                  <Icon className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2 text-lg">{feature.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>

        {/* Additional Info */}
        <div className="mt-20 reveal">
          <div className="gradient-primary rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

            <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold mb-4">
                  هل تحتاج إلى استشارة مجانية؟
                </h3>
                <p className="text-green-100 mb-6 leading-relaxed">
                  فريقنا المتخصص جاهز لمساعدتك في اختيار المنتجات المناسبة لأهدافك. 
                  تواصل معنا الآن واحصل على استشارة مجانية.
                </p>
                <a
                  href="https://wa.me/966580154064"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-green-600 px-6 py-3 rounded-xl font-medium hover:bg-green-50 transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  تواصل معنا الآن
                </a>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 backdrop-blur rounded-xl p-4 text-center">
                  <Clock className="w-8 h-8 mx-auto mb-2" />
                  <p className="font-bold text-2xl">24/7</p>
                  <p className="text-sm text-green-100">دعم مستمر</p>
                </div>
                <div className="bg-white/10 backdrop-blur rounded-xl p-4 text-center">
                  <Headphones className="w-8 h-8 mx-auto mb-2" />
                  <p className="font-bold text-2xl">فوري</p>
                  <p className="text-sm text-green-100">رد سريع</p>
                </div>
                <div className="bg-white/10 backdrop-blur rounded-xl p-4 text-center">
                  <RefreshCw className="w-8 h-8 mx-auto mb-2" />
                  <p className="font-bold text-2xl">100%</p>
                  <p className="text-sm text-green-100">استبدال سهل</p>
                </div>
                <div className="bg-white/10 backdrop-blur rounded-xl p-4 text-center">
                  <Award className="w-8 h-8 mx-auto mb-2" />
                  <p className="font-bold text-2xl">أصلي</p>
                  <p className="text-sm text-green-100">ضمان الجودة</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
