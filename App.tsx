
import React, { useState, useEffect } from 'react';
import { 
  Check, 
  ChevronDown, 
  MessageCircle, 
  ArrowLeft,
  Menu,
  X,
  Plus,
  Mail,
  Wand2
} from 'lucide-react';
import { ThreeScene } from './components/ThreeScene';
import { ImageEditor } from './components/ImageEditor';
import { 
  HERO_COPY, 
  TRUST_BADGES, 
  METRICS, 
  FEATURES, 
  HOW_IT_WORKS, 
  SERVICES, 
  PRICING_PLANS, 
  TESTIMONIALS, 
  FAQS, 
  getIcon 
} from './constants';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen text-slate-100 selection:bg-blue-500 selection:text-white">
      {/* Header */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold text-xl shadow-lg">C</div>
            <span className="text-2xl font-bold tracking-tighter">CVEEEZ</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            <a href="#features" className="hover:text-blue-400 transition-colors">المميزات</a>
            <a href="#services" className="hover:text-blue-400 transition-colors">خدماتنا</a>
            <a href="#imagelab" className="hover:text-blue-400 transition-colors">معمل الصور</a>
            <a href="#pricing" className="hover:text-blue-400 transition-colors">الأسعار</a>
            <a href="#faq" className="hover:text-blue-400 transition-colors">الأسئلة الشائعة</a>
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden sm:block px-6 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 transition-all font-semibold text-sm">ابدأ الآن</button>
            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-slate-950 flex flex-col p-10 pt-32 gap-6 md:hidden">
          <a href="#features" onClick={() => setIsMenuOpen(false)} className="text-2xl font-bold">المميزات</a>
          <a href="#services" onClick={() => setIsMenuOpen(false)} className="text-2xl font-bold">خدماتنا</a>
          <a href="#imagelab" onClick={() => setIsMenuOpen(false)} className="text-2xl font-bold">معمل الصور</a>
          <a href="#pricing" onClick={() => setIsMenuOpen(false)} className="text-2xl font-bold">الأسعار</a>
          <a href="#faq" onClick={() => setIsMenuOpen(false)} className="text-2xl font-bold">الأسئلة الشائعة</a>
          <button className="mt-auto px-8 py-4 rounded-2xl bg-blue-600 font-bold text-xl">ابدأ الآن</button>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <ThreeScene />
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              ثورة في كتابة السير الذاتية
            </div>
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6">
              {HERO_COPY.h1.split(' ').map((word, i) => i > 4 ? <span key={i} className="gradient-text">{word} </span> : word + ' ')}
            </h1>
            <p className="text-lg text-slate-400 mb-8 max-w-xl leading-relaxed">
              {HERO_COPY.sub}
            </p>
            <ul className="space-y-4 mb-10">
              {HERO_COPY.bullets.map((bullet, i) => (
                <li key={i} className="flex items-center gap-3 text-sm text-slate-300">
                  <div className="w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center">
                    <Check className="w-3 h-3 text-blue-400" />
                  </div>
                  {bullet}
                </li>
              ))}
            </ul>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 rounded-2xl bg-blue-600 hover:bg-blue-700 transition-all font-bold shadow-xl shadow-blue-500/20 flex items-center justify-center gap-2 group">
                {HERO_COPY.ctaPrimary}
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 rounded-2xl glass hover:bg-white/5 transition-all font-bold flex items-center justify-center">
                {HERO_COPY.ctaSecondary}
              </button>
            </div>
          </div>
          <div className="hidden lg:block relative h-[600px]">
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <div className="py-12 glass border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center md:justify-between items-center gap-8">
          <div className="flex flex-wrap gap-4 justify-center">
            {TRUST_BADGES.map((badge, i) => (
              <span key={i} className="text-xs font-bold uppercase tracking-widest text-slate-500 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                {badge}
              </span>
            ))}
          </div>
          <div className="flex gap-12">
            {METRICS.map((metric, i) => (
              <div key={i} className="text-center">
                <div className="text-2xl font-bold gradient-text">{metric.value}</div>
                <div className="text-[10px] text-slate-500 uppercase font-bold">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Problem -> Solution Section */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="order-2 lg:order-1 relative">
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-600/20 rounded-full blur-[100px]"></div>
            <div className="relative glass rounded-3xl p-10 space-y-8 border border-white/10 shadow-2xl">
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl">
                <h4 className="font-bold text-red-400 mb-2 flex items-center gap-2">
                  <X className="w-4 h-4" /> المشكلة: الفشل في الوصول
                </h4>
                <p className="text-sm text-slate-400 leading-relaxed">
                  أنظمة الـ ATS بترفض 75% من السير الذاتية بمجرد ما تترفع، لأنها مش قادرة تقرأ الإنجازات أو الكلمات المفتاحية بشكل صح.
                </p>
              </div>
              <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-2xl">
                <h4 className="font-bold text-green-400 mb-2 flex items-center gap-2">
                  <Check className="w-4 h-4" /> الحل: CVEEEZ
                </h4>
                <p className="text-sm text-slate-400 leading-relaxed">
                  بنحول بياناتك لنسخة ذكية، مفهومة للأنظمة، ومبهرة للبشر. بنضمن إن مجهودك ميروحش هباءً.
                </p>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">ليه الـ CV العادي مبيجبش نتيجة؟</h2>
            <p className="text-lg text-slate-400 leading-relaxed mb-8">
              التقديم في الشركات الكبيرة مبقاش زي زمان. دلوقتي الـ CV بتاعك بيعدي على فلاتر إلكترونية الأول. لو مش مكتوب بلغة الأنظمة دي بتفهمها، مش هتوصل أبداً للمقابلة.
            </p>
            <div className="space-y-6">
              {[
                "تحليل ذكي للوظائف الشاغرة",
                "صياغة الكلمات المفتاحية المناسبة لمجالك",
                "هيكلة احترافية تبرز أهم مهاراتك"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-600/10 flex items-center justify-center flex-shrink-0">
                    <Plus className="w-5 h-5 text-blue-500" />
                  </div>
                  <span className="font-medium text-slate-200">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">مميزات بتصنع الفرق</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">كل تفصيلة في خدمتنا مدروسة بعناية عشان تزود فرص قبولك في الوظيفة اللي بتتمناها.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((feature, i) => (
              <div key={i} className="glass p-8 rounded-3xl hover-tilt border border-white/5 hover:border-blue-500/30 transition-all">
                <div className="w-14 h-14 rounded-2xl bg-slate-800/50 flex items-center justify-center mb-6">
                  {getIcon(feature.icon)}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image Editor Lab Section */}
      <section id="imagelab" className="py-24 max-w-7xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-12">
          <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center">
            <Wand2 className="text-white" />
          </div>
          <div>
            <h2 className="text-3xl lg:text-4xl font-bold">معمل الصور بالذكاء الاصطناعي</h2>
            <p className="text-slate-400">لأن الصورة تساوي ألف كلمة، اجعل بروفايلك يبدو احترافياً.</p>
          </div>
        </div>
        <ImageEditor />
      </section>

      {/* How It Works */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">ازاي بنبدأ الرحلة؟</h2>
          <p className="text-slate-400">3 خطوات بسيطة بتفصلك عن سيرتك الذاتية الجديدة</p>
        </div>
        <div className="grid md:grid-cols-3 gap-12">
          {HOW_IT_WORKS.map((step, i) => (
            <div key={i} className="relative text-center group">
              {i < 2 && (
                <div className="hidden lg:block absolute top-12 left-0 w-full h-[2px] bg-gradient-to-r from-blue-500/50 to-transparent -translate-x-1/2"></div>
              )}
              <div className="w-20 h-20 rounded-full bg-blue-600/10 border-2 border-blue-500/20 flex items-center justify-center mx-auto mb-8 relative z-10 group-hover:scale-110 transition-transform">
                <span className="text-3xl font-black text-blue-500">{step.step}</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
              <p className="text-slate-400 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <button className="px-10 py-5 rounded-2xl bg-blue-600 font-bold hover:shadow-2xl hover:shadow-blue-500/20 transition-all">جرب الخدمة دلوقتي</button>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 glass">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">خدماتنا المتكاملة</h2>
            <p className="text-slate-400">بنغطي كل احتياجاتك عشان تكون جاهز لسوق العمل</p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            {SERVICES.map((service, i) => (
              <div key={i} className="p-8 rounded-3xl bg-slate-900/50 border border-white/5 hover:bg-slate-900 transition-all flex flex-col">
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6">
                  {i === 0 ? getIcon('Cpu') : i === 1 ? getIcon('PenTool') : getIcon('Video')}
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-sm text-slate-400 mb-6 leading-relaxed flex-grow">{service.description}</p>
                <div className="space-y-3 mb-8">
                  {service.benefits.map((benefit, j) => (
                    <div key={j} className="flex items-center gap-2 text-xs text-slate-300">
                      <Check className="w-3 h-3 text-blue-400" />
                      {benefit}
                    </div>
                  ))}
                </div>
                <button className="w-full py-4 rounded-xl border border-white/10 hover:border-blue-500/50 transition-all font-bold group flex items-center justify-center gap-2">
                  معرفة المزيد
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">باقات تناسب طموحك</h2>
            <p className="text-slate-400">استثمر في مستقبلك واختار الباقة اللي تريحك</p>
          </div>
          <div className="grid lg:grid-cols-3 gap-8">
            {PRICING_PLANS.map((plan, i) => (
              <div key={i} className={`relative p-8 rounded-[2.5rem] flex flex-col ${plan.popular ? 'bg-blue-600 scale-105 shadow-2xl shadow-blue-500/20 z-10' : 'glass border border-white/5'}`}>
                {plan.popular && (
                  <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 px-4 py-1.5 rounded-full bg-white text-blue-600 text-xs font-bold uppercase tracking-widest">
                    الأكثر طلباً
                  </div>
                )}
                <div className="mb-8">
                  <h3 className={`text-xl font-bold mb-4 ${plan.popular ? 'text-white' : 'text-slate-200'}`}>{plan.name}</h3>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-black">{plan.price}</span>
                    <span className={`text-sm ${plan.popular ? 'text-blue-100' : 'text-slate-500'}`}>/ مرة واحدة</span>
                  </div>
                </div>
                <div className="space-y-4 mb-10 flex-grow">
                  {plan.features.map((feature, j) => (
                    <div key={j} className="flex items-center gap-3 text-sm">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${plan.popular ? 'bg-white/20' : 'bg-blue-500/10'}`}>
                        <Check className={`w-3 h-3 ${plan.popular ? 'text-white' : 'text-blue-400'}`} />
                      </div>
                      <span className={plan.popular ? 'text-blue-50' : 'text-slate-400'}>{feature}</span>
                    </div>
                  ))}
                </div>
                <button className={`w-full py-4 rounded-2xl font-bold transition-all ${plan.popular ? 'bg-white text-blue-600 hover:bg-slate-100 shadow-xl' : 'bg-blue-600 hover:bg-blue-700'}`}>
                  اشتري الآن
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-900/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">قصص نجاح حقيقية</h2>
            <p className="text-slate-400">انضم لأكتر من 10,000 مستخدم وصلوا لهدفهم معانا</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="glass p-8 rounded-3xl relative">
                <div className="absolute -top-4 right-8 w-10 h-10 rounded-2xl bg-blue-600 flex items-center justify-center font-bold text-lg shadow-lg">
                  {t.initials}
                </div>
                <p className="text-slate-300 mb-6 italic leading-relaxed pt-4">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-1 h-8 bg-blue-500 rounded-full"></div>
                  <span className="text-sm font-bold text-slate-500">{t.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">عندك استفسار؟</h2>
          <p className="text-slate-400">هنا هتلاقي إجابات لأكتر الأسئلة اللي بتدور في بالك</p>
        </div>
        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <div key={i} className="glass rounded-2xl overflow-hidden">
              <button 
                className="w-full p-6 text-right flex items-center justify-between hover:bg-white/5 transition-colors"
                onClick={() => setActiveFaq(activeFaq === i ? null : i)}
              >
                <span className="font-bold">{faq.question}</span>
                <ChevronDown className={`w-5 h-5 text-blue-500 transition-transform ${activeFaq === i ? 'rotate-180' : ''}`} />
              </button>
              <div className={`transition-all duration-300 ease-in-out ${activeFaq === i ? 'max-h-96 opacity-100 p-6 pt-0' : 'max-h-0 opacity-0'}`}>
                <p className="text-slate-400 text-sm leading-relaxed border-t border-white/5 pt-4">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto glass rounded-[3rem] p-12 lg:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-600/20 rounded-full blur-[100px]"></div>
          
          <h2 className="text-4xl lg:text-6xl font-bold mb-8 relative z-10 leading-tight">جاهز تخلي الـ CV بتاعك يتكلم عنك؟</h2>
          <p className="text-xl text-slate-400 mb-12 relative z-10">مستني إيه؟ كل دقيقة بتعدي هي فرصة شغل ممكن تكون بتضيع منك.</p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-6 relative z-10">
            <button className="px-12 py-5 rounded-2xl bg-blue-600 hover:bg-blue-700 font-bold text-lg shadow-2xl shadow-blue-500/20 transition-all flex items-center justify-center gap-2">
              ابدأ الآن مجاناً
            </button>
            <button className="px-12 py-5 rounded-2xl glass hover:bg-white/5 font-bold text-lg flex items-center justify-center gap-2">
              تواصل معنا واتساب
              <MessageCircle className="w-5 h-5 text-green-500" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center font-bold text-lg">C</div>
              <span className="text-2xl font-bold tracking-tighter">CVEEEZ</span>
            </div>
            <p className="text-slate-500 max-w-sm leading-relaxed mb-6">
              CVEEEZ هي المنصة رقم 1 في الشرق الأوسط لتحسين السير الذاتية باستخدام الذكاء الاصطناعي وبمراجعة خبراء HR محترفين.
            </p>
            <p className="text-xs text-slate-600">
              Your career partner for a future without limits.
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-6">روابط سريعة</h4>
            <ul className="space-y-4 text-sm text-slate-500">
              <li><a href="#" className="hover:text-blue-400">عن الشركة</a></li>
              <li><a href="#" className="hover:text-blue-400">الشروط والأحكام</a></li>
              <li><a href="#" className="hover:text-blue-400">سياسة الخصوصية</a></li>
              <li><a href="#" className="hover:text-blue-400">اتصل بنا</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6">تواصل معنا</h4>
            <div className="space-y-4">
              <a href="#" className="flex items-center gap-3 text-sm text-slate-500 hover:text-blue-400 transition-colors">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center"><MessageCircle size={14}/></div>
                واتساب: [رقم الهاتف]
              </a>
              <a href="#" className="flex items-center gap-3 text-sm text-slate-500 hover:text-blue-400 transition-colors">
                <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center"><Mail size={14}/></div>
                إيميل: support@cveeez.com
              </a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-600">
          <p>© {new Date().getFullYear()} CVEEEZ. جميع الحقوق محفوظة.</p>
          <p>صنع بكل حب لدعم طموح الشباب العربي.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
