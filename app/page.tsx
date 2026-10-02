import Link from "next/link";
import {
  ArrowLeft, Building2, Users, BarChart3, ShieldCheck, Sparkles, Check,
  Zap, Globe, Layers, Bell, CreditCard, Quote, Star, PlayCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";

import Hero from "@/components/home/Hero";
import Stats from "@/components/home/Stats";
import axios from "axios";
import Workflow from "@/components/home/Workflow";
import Pricing from "./pricing/page";
import Packages from "@/components/pricing/Packages";
import Cta from "@/components/home/Cta";

const heroStats = [
  { v: "+320", l: "شركة عقارية" },
  { v: "+180K", l: "عقار مُدار" },
  { v: "99.9%", l: "جاهزية النظام" },
  { v: "4.9/5", l: "تقييم العملاء" },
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

const Home = async () => {
  const statsRes = await axios.get(`
    ${process.env.NEXT_PUBLIC_BASE_URL}/companies/platform-statics`)
  const statsData = statsRes?.data?.data || []
  const packagesRes = await axios.get(`${process.env.NEXT_PUBLIC_BASE_URL}/all-packages`)
  const packages = packagesRes?.data?.data || []

  return (
    <>

      <Hero />

      <Stats data={statsData || []} />

      <Workflow />
      <Packages plans={packages} />

      {/* <section className="py-20">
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
      </section> */}
      <Cta />

    </>
  );
};

export default Home;