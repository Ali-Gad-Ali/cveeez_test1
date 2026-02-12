
import React from 'react';
import { 
  FileText, 
  Search, 
  Target, 
  Zap, 
  Layout, 
  Cpu, 
  ShieldCheck, 
  Briefcase,
  PenTool,
  Mail,
  UserCheck,
  Video
} from 'lucide-react';
import { Feature, PricingPlan, FAQItem, Testimonial, Service } from './types';

export const HERO_COPY = {
  h1: "سيرتك الذاتية هي تذكرتك للوظيفة اللي تحلم بيها",
  sub: "CVEEEZ بيحول الـ CV بتاعك لسلاح قوي بيعدي من أنظمة الـ ATS وبيخطف عين الـ Recruiters من أول نظرة.",
  bullets: [
    "تحسين تلقائي لأنظمة الـ ATS العالمية",
    "صياغة احترافية تركز على الإنجازات",
    "تصاميم عصرية تناسب الشركات الدولية"
  ],
  ctaPrimary: "ابدأ سيرتك الآن",
  ctaSecondary: "شوف باقاتنا"
};

export const TRUST_BADGES = [
  "صديق لأنظمة ATS",
  "مدعوم بالذكاء الاصطناعي",
  "مراجعة بشرية (اختياري)",
  "متوافق مع LinkedIn"
];

export const METRICS = [
  { label: "مستخدم سعيد", value: "+10,000" },
  { label: "نسبة قبول الـ ATS", value: "98%" },
  { label: "وقت التسليم", value: "أقل من 24 ساعة" }
];

export const FEATURES: Feature[] = [
  {
    title: "تحسين الـ ATS",
    description: "بنضمن إن الـ CV بتاعك يعدي الفلاتر الإلكترونية بنسبة 100% باستخدام الكلمات المفتاحية الصح.",
    icon: "Cpu"
  },
  {
    title: "استهداف الكلمات المفتاحية",
    description: "بنحلل الوظيفة اللي بتقدم عليها وبنضيف الكلمات اللي الشركات بتدور عليها فعلاً.",
    icon: "Search"
  },
  {
    title: "كتابة مبنية على الإنجازات",
    description: "مش مجرد مهام.. بنبرز تأثيرك وأرقامك عشان الـ Recruiter يعرف قيمتك الحقيقية.",
    icon: "Target"
  },
  {
    title: "قوالب عصرية ونظيفة",
    description: "تصاميم مريحة للعين، احترافية، وبتركز على المحتوى مش مجرد ألوان وزحمة.",
    icon: "Layout"
  },
  {
    title: "دعم عربي وإنجليزي",
    description: "بنكتب سيرتك الذاتية بلغة احترافية سواء بالعربي أو الإنجليزي عشان تناسب كل الشركات.",
    icon: "FileText"
  },
  {
    title: "تصدير بصيغة PDF",
    description: "احصل على نسختك بجودة عالية وجاهزة للتقديم المباشر في ثواني.",
    icon: "Zap"
  }
];

export const HOW_IT_WORKS = [
  {
    step: "1",
    title: "ارفع بياناتك",
    desc: "دخل معلوماتك الحالية أو ارفع الـ CV القديم بتاعك."
  },
  {
    step: "2",
    title: "حدد الوظيفة",
    desc: "اختار المجال أو الوظيفة اللي بتطمح ليها عشان نحدد الكلمات المفتاحية."
  },
  {
    step: "3",
    title: "استلم الـ CV",
    desc: "خلال وقت قياسي، سيرتك الذاتية هتكون جاهزة بأعلى معايير الجودة."
  }
];

export const SERVICES: Service[] = [
  {
    id: "ai-builder",
    title: "منشئ السيرة بالذكاء الاصطناعي",
    description: "أداة ذكية بتساعدك تبني الـ CV بتاعك من الصفر بضغطة زر واحدة.",
    price: "[X]",
    benefits: ["تنسيق تلقائي", "اقتراحات كلمات مفتاحية", "تحميل PDF"]
  },
  {
    id: "writing",
    title: "كتابة احترافية (بشرية)",
    description: "خبير متخصص بيكتبلك سيرتك الذاتية بناءً على خبرتك الشخصية.",
    price: "[Y]",
    benefits: ["مقابلة شخصية 30 دقيقة", "إعادة صياغة الإنجازات", "مراجعات غير محدودة"]
  },
  {
    id: "interview",
    title: "التحضير للمقابلات",
    description: "جلسات تدريبية مكثفة عشان تكون مستعد لأصعب الأسئلة.",
    price: "[Z]",
    benefits: ["محاكاة مقابلة حقيقية", "نصائح لغة الجسد", "تحليل الأداء"]
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "الباقة الأساسية",
    price: "[X] ج.م",
    features: ["قالب احترافي واحد", "تحسين ATS أساسي", "دعم إنجليزي", "تعديل لمرة واحدة"]
  },
  {
    name: "باقة المحترفين",
    price: "[Y] ج.م",
    popular: true,
    features: ["قوالب غير محدودة", "كتابة إنجازات احترافية", "تحليل كلمات مفتاحية", "خطاب مقدمة (Cover Letter)", "دعم فني 24/7"]
  },
  {
    name: "الباقة الشاملة",
    price: "[Z] ج.م",
    features: ["كل مميزات المحترفين", "تعديل LinkedIn بالكامل", "تحضير للمقابلات", "مراجعة يدوية من خبير HR", "تحديث مجاني لمدة سنة"]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote: "بجد الـ CV غير حياتي، قدمت في شركة مالتي ناشيونال وجالي الرد في أقل من يومين بعد شهور من الرفض.",
    role: "محاسب حديث تخرج",
    initials: "أ. م"
  },
  {
    quote: "الكلمات المفتاحية فرقت جداً في ظهور بروفايلي للـ Recruiters. خدمة احترافية وسريعة جداً.",
    role: "مدير مشاريع - خبرة 8 سنوات",
    initials: "س. ح"
  },
  {
    quote: "كنت فاكر إن الـ CV بتاعي كويس، بس لما شفت النسخة الجديدة من CVEEEZ عرفت ليه كنت بترفض.",
    role: "مهندس برمجيات",
    initials: "م. ع"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "يعني إيه ATS وليه هو مهم؟",
    answer: "الـ ATS هو نظام آلي الشركات بتستخدمه لفلترة الـ CVs. لو سيرتك مش متوافقة معاه، غالباً مش هتوصل للبشر أصلاً مهما كنت شاطر."
  },
  {
    question: "امتى هستلم الـ CV بتاعي؟",
    answer: "في الباقة الأساسية الاستلام فوري، أما الخدمات اللي فيها تدخل بشري بتستغرق من 24 لـ 48 ساعة عمل."
  },
  {
    question: "هل بتدعموا اللغة العربية؟",
    answer: "أكيد، بنوفر سير ذاتية احترافية بالعربي وبالإنجليزي وبأعلى جودة لغوية."
  },
  {
    question: "إيه المعلومات اللي هحتاجها عشان أبدأ؟",
    answer: "بتحتاج بس بياناتك الشخصية، خبراتك العملية السابقة، مهاراتك، والوظيفة اللي بتستهدفها."
  },
  {
    question: "هل بتعملوا Cover Letter؟",
    answer: "أيوة، الـ Cover Letter متاح كخدمة إضافية أو ضمن باقات المحترفين والتميز."
  },
  {
    question: "هل بياناتي في أمان؟",
    answer: "طبعاً، بنلتزم بأعلى معايير الخصوصية وبياناتك مش بتستخدم لأي غرض تاني غير بناء سيرتك الذاتية."
  },
  {
    question: "هل الخدمة مناسبة لكل المجالات؟",
    answer: "أيوة، عندنا خبراء في مختلف المجالات: هندسة، طب، تجارة، مبيعات، وتكنولوجيا المعلومات."
  },
  {
    question: "ممكن أعدل على الـ CV بعد ما استلمه؟",
    answer: "أكيد، بنوفر عدد من التعديلات المجانية حسب الباقة اللي بتختارها عشان نضمن رضاك التام."
  }
];

export const getIcon = (name: string) => {
  switch (name) {
    case 'Cpu': return <Cpu className="w-6 h-6 text-blue-400" />;
    case 'Search': return <Search className="w-6 h-6 text-purple-400" />;
    case 'Target': return <Target className="w-6 h-6 text-pink-400" />;
    case 'Layout': return <Layout className="w-6 h-6 text-indigo-400" />;
    case 'FileText': return <FileText className="w-6 h-6 text-cyan-400" />;
    case 'Zap': return <Zap className="w-6 h-6 text-yellow-400" />;
    case 'ShieldCheck': return <ShieldCheck className="w-5 h-5 text-green-400" />;
    case 'Briefcase': return <Briefcase className="w-5 h-5 text-blue-400" />;
    case 'PenTool': return <PenTool className="w-5 h-5 text-purple-400" />;
    case 'Mail': return <Mail className="w-5 h-5 text-pink-400" />;
    case 'UserCheck': return <UserCheck className="w-5 h-5 text-orange-400" />;
    case 'Video': return <Video className="w-5 h-5 text-emerald-400" />;
    default: return <FileText className="w-6 h-6" />;
  }
};
