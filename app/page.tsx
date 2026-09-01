import Link from "next/link";
import {
  ArrowLeft, Building2, Users, BarChart3, ShieldCheck, Sparkles, Check,
  Zap, Globe, Layers, Bell, CreditCard, Quote, Star, PlayCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import saasHero from "@/assets/saas-hero.jpg";

const heroStats = [
  { v: "+320", l: "شركة عقارية" },
  { v: "+180K", l: "عقار مُدار" },
  { v: "99.9%", l: "جاهزية النظام" },
  { v: "4.9/5", l: "تقييم العملاء" },
];

const modules = [
  { icon: Building2, t: "إدارة العقارات", d: "سجل كل عقار بصوره ومواصفاته وحالته التسويقية ومستنداته فى مكان واحد." },
  { icon: Layers, t: "المشاريع والوحدات", d: "تابع نسب الإنجاز، الوحدات المتاحة والمحجوزة والمبيعة، وخطط التسليم." },
  { icon: Users, t: "CRM للعملاء المحتملين", d: "التقط الليدز من موقعك وواتساب ووزّعها على المستشارين بمراحل واضحة." },
  { icon: BarChart3, t: "تقارير حية", d: "لوحات إيرادات ومبيعات وأداء الفريق تتحدث لحظياً بدون شيتات Excel." },
  { icon: Globe, t: "موقع عام لشركتك", d: "معرض عقارات جاهز بهوية شركتك يستقبل الطلبات ويغذّى الـCRM تلقائياً." },
  { icon: CreditCard, t: "الحجز والعربون", d: "استلم عربون الحجز إلكترونياً بمدى أو فيزا مع فواتير ومتابعة السداد." },
];

const workflow = [
  { n: "01", t: "أنشئ حساب شركتك", d: "تجربة ١٤ يوم مجاناً بدون بطاقة — الحساب جاهز فى دقيقتين." },
  { n: "02", t: "أضف عقاراتك وفريقك", d: "استيراد جماعى للعقارات وصلاحيات مخصصة لكل مستخدم." },
  { n: "03", t: "استقبل العملاء وابدأ البيع", d: "ليدز تلقائية، متابعة معاينات، وتقارير تقيس كل ريال." },
];

const advantages = [
  { icon: ShieldCheck, t: "أمان واستقلالية بيانات", d: "عزل كامل لبيانات كل شركة وصلاحيات دقيقة وسجل تدقيق لكل إجراء." },
  { icon: Zap, t: "سرعة تشغيل", d: "لا تركيبات ولا سيرفرات — النظام سحابى ويعمل من أول يوم." },
  { icon: Bell, t: "تنبيهات ذكية", d: "إشعارات فورية لليدز الجديدة، الحجوزات، وتجديد الاشتراك." },
];

const testimonials = [
  { n: "م. سلطان العتيبى", r: "مدير عام — دار النخبة", q: "قللنا وقت متابعة الليدز ٦٠٪، وبقى عندنا صورة واضحة لكل مشروع لحظياً." },
  { n: "نورة القحطانى", r: "مديرة مبيعات — رواسى", q: "التقارير الحية غيّرت طريقة اجتماعاتنا الأسبوعية بالكامل." },
  { n: "أ. خالد الدوسرى", r: "شريك — إعمار الخليج", q: "أفضل حاجة إن الموقع العام لشركتنا اتربط بالـCRM من غير أى مجهود تقنى." },
];

const planPeek = [
  { name: "أساسي", price: "299", f: ["100 عقار", "5 مستخدمين", "CRM أساسى"] },
  { name: "احترافي", price: "699", f: ["1,000 عقار", "20 مستخدم", "أتمتة + موقع عام"], best: true },
  { name: "متقدم", price: "1,499", f: ["عقارات غير محدودة", "فريق غير محدود", "مدير حساب مخصص"] },
];

const Home = () => {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(40_60%_45%/0.18),transparent_60%)]" />
        <div className="container mx-auto relative z-10 grid lg:grid-cols-2 gap-14 items-center">
          <div className="space-y-6 animate-fade-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border gold-border bg-[hsl(220_30%_5%/0.5)] backdrop-blur-sm">
              <Sparkles className="w-4 h-4 text-[hsl(40_70%_60%)]" />
              <span className="text-xs tracking-widest gold-text font-semibold">منصة SaaS لإدارة العقارات</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-heading font-bold leading-tight text-balance text-white">
              أدِر شركتك العقارية <span className="gold-text">من نظام واحد</span> بدل عشرة ملفات
            </h1>
            <p className="text-lg text-[hsl(40_15%_82%)] leading-relaxed max-w-xl">
              عقارات، مشاريع، وحدات، عملاء محتملون، حجوزات وتقارير — كل ما تحتاجه شركتك العقارية على منصة سحابية عربية بالكامل.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button size="lg" className="gold-gradient text-[hsl(220_30%_10%)] font-semibold h-14 px-8 hover:opacity-90">
                <Link href="/signup">ابدأ تجربتك المجانية ١٤ يوم</Link>
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 bg-transparent border-[hsl(40_50%_50%/0.4)] text-white hover:bg-[hsl(40_70%_55%/0.1)] hover:text-[hsl(40_70%_60%)]">
                <Link href="/features" className="flex items-center gap-2"><PlayCircle className="w-5 h-5" />شاهد المنصة</Link>
              </Button>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-4 text-xs text-[hsl(40_10%_65%)]">
              {["بدون بطاقة بنكية", "إعداد فى دقيقتين", "إلغاء فى أى وقت"].map((t) => (
                <span key={t} className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[hsl(40_70%_60%)]" />{t}</span>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl gold-gradient opacity-20 blur-3xl" />
            <img
              src={saasHero.src}
              alt="لوحة تحكم منصة عقاري لإدارة العقارات والمشاريع والعملاء"
              width={1600}
              height={1008}
              className="relative rounded-2xl border border-[hsl(40_30%_25%/0.35)] luxury-shadow w-full"
            />
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-12 border-y border-[hsl(40_30%_25%/0.2)] bg-[hsl(220_30%_5%)]">
        <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {heroStats.map((s) => (
            <div key={s.l} className="space-y-1">
              <p className="text-3xl font-heading font-bold gold-text">{s.v}</p>
              <p className="text-xs text-[hsl(40_10%_65%)]">{s.l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* MODULES */}
      <section className="py-20">
        <div className="container mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">وحدات المنصة</p>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">كل عمليات شركتك العقارية فى مكان واحد</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {modules.map((m) => (
              <div key={m.t} className="lux-card rounded-2xl p-7 space-y-3 hover:luxury-shadow transition-all duration-500">
                <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center">
                  <m.icon className="w-5 h-5 text-[hsl(220_30%_10%)]" />
                </div>
                <h3 className="font-heading font-bold text-lg text-white">{m.t}</h3>
                <p className="text-sm text-[hsl(40_15%_78%)] leading-relaxed">{m.d}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/features" className="inline-flex items-center gap-2 text-sm text-[hsl(40_70%_60%)] hover:underline">
              كل المميزات <ArrowLeft className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* WORKFLOW */}
      <section className="py-20 bg-[hsl(220_30%_5%)] border-y border-[hsl(40_30%_25%/0.2)]">
        <div className="container mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">كيف تبدأ</p>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">ثلاث خطوات وشركتك تشتغل على المنصة</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {workflow.map((w) => (
              <div key={w.n} className="lux-card rounded-2xl p-8 space-y-3">
                <p className="text-4xl font-heading font-bold gold-text opacity-70">{w.n}</p>
                <h3 className="font-heading font-bold text-lg text-white">{w.t}</h3>
                <p className="text-sm text-[hsl(40_15%_78%)] leading-relaxed">{w.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ADVANTAGES */}
      <section className="py-20">
        <div className="container mx-auto grid gap-6 md:grid-cols-3">
          {advantages.map((a) => (
            <div key={a.t} className="rounded-2xl p-7 border border-[hsl(40_30%_25%/0.25)] space-y-3">
              <a.icon className="w-8 h-8 text-[hsl(40_70%_60%)]" />
              <h3 className="font-heading font-bold text-lg text-white">{a.t}</h3>
              <p className="text-sm text-[hsl(40_15%_78%)] leading-relaxed">{a.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-20 bg-[hsl(220_30%_5%)] border-y border-[hsl(40_30%_25%/0.2)]">
        <div className="container mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">قالوا عنّا</p>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">شركات عقارية تنمو بالمنصة</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.n} className="lux-card rounded-2xl p-7 space-y-4">
                <Quote className="w-7 h-7 text-[hsl(40_70%_60%)]" />
                <p className="text-sm text-[hsl(40_15%_85%)] leading-relaxed">{t.q}</p>
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[hsl(40_70%_60%)] text-[hsl(40_70%_60%)]" />
                  ))}
                </div>
                <div className="pt-3 border-t border-[hsl(40_30%_25%/0.2)]">
                  <p className="font-heading font-semibold text-white text-sm">{t.n}</p>
                  <p className="text-xs text-[hsl(40_10%_65%)]">{t.r}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING PEEK */}
      <section className="py-20">
        <div className="container mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">الأسعار</p>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">خطط تناسب حجم شركتك</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {planPeek.map((p) => (
              <div
                key={p.name}
                className={`lux-card rounded-2xl p-8 space-y-4 ${p.best ? "border-[hsl(40_60%_50%/0.6)] luxury-shadow" : ""}`}
              >
                {p.best && (
                  <span className="inline-block px-3 py-1 rounded-full text-[11px] font-semibold gold-gradient text-[hsl(220_30%_10%)]">
                    الأكثر اختياراً
                  </span>
                )}
                <h3 className="font-heading font-bold text-xl text-white">{p.name}</h3>
                <p className="text-3xl font-heading font-bold gold-text">
                  {p.price} <span className="text-sm text-[hsl(40_10%_65%)]">ر.س / شهرياً</span>
                </p>
                <ul className="space-y-2 text-sm text-[hsl(40_15%_80%)]">
                  {p.f.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <Check className="w-4 h-4 text-[hsl(40_70%_60%)]" />{f}
                    </li>
                  ))}
                </ul>
                <Button className="w-full gold-gradient text-[hsl(220_30%_10%)] font-semibold hover:opacity-90">
                  <Link href="/pricing">اعرف التفاصيل</Link>
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[hsl(220_30%_5%)] border-t border-[hsl(40_30%_25%/0.2)]">
        <div className="container mx-auto">
          <div className="lux-card rounded-3xl p-10 md:p-14 text-center max-w-4xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">
              جاهز تنقل شركتك <span className="gold-text">للمنصة</span>؟
            </h2>
            <p className="text-[hsl(40_15%_82%)] max-w-2xl mx-auto leading-relaxed">
              ابدأ تجربة مجانية ١٤ يوم، أو احجز عرضاً توضيحياً مع فريقنا لنجهّز حسابك وبياناتك بالكامل.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Button size="lg" className="gold-gradient text-[hsl(220_30%_10%)] font-semibold h-14 px-8 hover:opacity-90">
                <Link href="/signup">ابدأ مجاناً</Link>
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 bg-transparent border-[hsl(40_50%_50%/0.4)] text-white hover:bg-[hsl(40_70%_55%/0.1)] hover:text-[hsl(40_70%_60%)]">
                <Link href="/contact">احجز عرضاً توضيحياً</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;