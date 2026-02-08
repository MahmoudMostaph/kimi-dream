import { useEffect, useRef } from 'react';
import { Play, Star, TrendingUp, Users, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);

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

    const elements = heroRef.current?.querySelectorAll('.reveal');
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-screen flex items-center pt-20 overflow-hidden hero-pattern"
    >
      {/* Background Decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" />
        <div className="absolute top-40 right-10 w-96 h-96 bg-amber-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-float" style={{ animationDelay: '2s' }} />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-right">
            <div className="reveal">
              <Badge className="mb-6 px-4 py-2 bg-green-100 text-green-700 hover:bg-green-100 border-0 text-sm">
                <Star className="w-4 h-4 mr-1 fill-amber-400 text-amber-400" />
                وجهتك الأولى للرشاقة في تبوك
              </Badge>
            </div>

            <h1 className="reveal text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              مرحباً بكم في{' '}
              <span className="text-gradient">حلم الوزن</span>
              <br />
              <span className="text-gray-700">والرشاقة</span>
            </h1>

            <p className="reveal text-lg text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              وجهتك الأولى للرشاقة والمكملات الرياضية في تبوك. 
              نضمن لكم أفضل النتائج مع برامجنا المتخصصة ومنتجاتنا الأصلية 100%.
            </p>

            <div className="reveal flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <Button
                size="lg"
                onClick={scrollToProducts}
                className="gradient-primary text-white px-8 py-6 text-lg rounded-xl btn-shine hover:shadow-lg hover:shadow-green-500/30 transition-all"
              >
                <TrendingUp className="w-5 h-5 mr-2" />
                تصفح المنتجات
              </Button>
              <a
                href="https://wa.me/966580154064"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  size="lg"
                  variant="outline"
                  className="px-8 py-6 text-lg rounded-xl border-2 border-green-500 text-green-600 hover:bg-green-50 transition-all"
                >
                  <Play className="w-5 h-5 mr-2" />
                  استشارة مجانية
                </Button>
              </a>
            </div>

            {/* Stats */}
            <div className="reveal flex flex-wrap gap-6 justify-center lg:justify-start">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">+15,000</p>
                  <p className="text-sm text-gray-500">عميل سعيد</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center">
                  <Award className="w-6 h-6 text-amber-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">+500</p>
                  <p className="text-sm text-gray-500">منتج أصلي</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                  <Star className="w-6 h-6 text-emerald-600 fill-emerald-600" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">4.9</p>
                  <p className="text-sm text-gray-500">تقييم ممتاز</p>
                </div>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="reveal relative hidden lg:block">
            <div className="relative">
              {/* Main Image */}
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl shadow-green-500/20">
                <img
                  src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800&auto=format&fit=crop&q=80"
                  alt="Fitness and supplements"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>

              {/* Floating Cards */}
              <div className="absolute -top-6 -right-6 bg-white rounded-2xl p-4 shadow-xl animate-float">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl gradient-gold flex items-center justify-center">
                    <Star className="w-6 h-6 text-white fill-white" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">الأكثر مبيعاً</p>
                    <p className="text-sm text-gray-500">ISO 100 بروتين</p>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-4 shadow-xl animate-float" style={{ animationDelay: '1.5s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="font-bold text-gray-900">نتائج مضمونة</p>
                    <p className="text-sm text-gray-500">أفضل المكملات</p>
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute top-1/2 -right-12 w-24 h-24 bg-green-400 rounded-full opacity-20 blur-2xl" />
              <div className="absolute bottom-1/4 -left-8 w-16 h-16 bg-amber-400 rounded-full opacity-20 blur-2xl" />
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden lg:flex flex-col items-center gap-2">
          <span className="text-sm text-gray-500">اسحب للأسفل</span>
          <div className="w-6 h-10 border-2 border-gray-300 rounded-full flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-green-500 rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
