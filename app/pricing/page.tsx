import { Sparkles } from "lucide-react";
import Packages from "@/components/pricing/Packages";
import axios from "axios";

const plans = [
    {
        name: "أساسي",
        tagline: "للشركات الناشئة والفرق الصغيرة",
        monthly: 299,
        yearly: 249,
        features: [
            "حتى 100 عقار",
            "5 مستخدمين",
            "CRM أساسى للعملاء",
            "تقارير شهرية",
            "دعم بريدى",
        ],
        cta: "ابدأ التجربة",
        highlight: false,
    },
    {
        name: "احترافي",
        tagline: "الأكثر شعبية للشركات النامية",
        monthly: 699,
        yearly: 579,
        features: [
            "حتى 1,000 عقار",
            "20 مستخدم",
            "CRM متقدم + أتمتة",
            "تقارير حية غير محدودة",
            "تكامل واتساب وإيميل",
            "موقع عام لشركتك",
            "دعم أولوية",
        ],
        cta: "ابدأ التجربة",
        highlight: true,
    },
    {
        name: "مؤسسي",
        tagline: "للشركات الكبرى ومتعددة الفروع",
        monthly: 1499,
        yearly: 1249,
        features: [
            "عقارات ومستخدمين بلا حدود",
            "أدوار وصلاحيات مخصصة",
            "SLA + مدير حساب مخصص",
            "تكاملات API مخصصة",
            "تدريب الفريق فى الموقع",
            "دعم 24/7 هاتف وواتساب",
        ],
        cta: "تواصل مع المبيعات",
        highlight: false,
    },
];

const faqs = [
    { q: "هل يمكنني تغيير الباقة لاحقاً؟", a: "نعم، يمكنك الترقية أو التخفيض فى أى وقت من داخل لوحة التحكم." },
    { q: "ماذا يحدث بعد التجربة المجانية؟", a: "تختار الباقة المناسبة أو نتوقف بدون خصم أى مبالغ." },
    { q: "هل بياناتى فى أمان؟", a: "نستخدم تشفير من الدرجة الأولى ونسخ احتياطى يومى وسجلات نشاط كاملة." },
];

const Pricing = async () => {
    const packagesRes = await axios.get(`${process.env.NEXT_PUBLIC_BASE_URL}/all-packages`)
    const packages = packagesRes?.data?.data || []
    return (
        <>
            <section className="pt-32 pb-12 border-b border-[hsl(40_30%_25%/0.2)]">
                <div className="container mx-auto text-center max-w-3xl">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border gold-border bg-[hsl(220_30%_5%/0.4)] mb-4">
                        <Sparkles className="w-4 h-4 text-[hsl(40_70%_60%)]" />
                        <span className="text-xs tracking-widest gold-text font-semibold">أسعار شفافة</span>
                    </div>
                    <h1 className="text-5xl md:text-6xl font-heading font-bold text-white mb-5">اختر ما يناسب <span className="gold-text">حجم شركتك</span></h1>
                    <p className="text-lg text-[hsl(40_15%_85%)] mb-8">جميع الباقات تشمل 14 يوم تجربة مجانية بدون بطاقة ائتمان.</p>

                    {/* <div className="inline-flex cursor-pointer items-center bg-[hsl(220_30%_5%)] border gold-border rounded-full p-1">
                        <button
                            onClick={() => setYearly(false)}
                            className={`px-5 py-2  cursor-pointer rounded-full text-sm font-semibold transition-all ${!yearly ? "gold-gradient text-[hsl(220_30%_10%)]" : "text-[hsl(40_15%_85%)]"}`}
                        >شهرى</button>
                        <button
                            onClick={() => setYearly(true)}
                            className={`px-5 py-2 cursor-pointer rounded-full text-sm font-semibold transition-all ${yearly ? "gold-gradient text-[hsl(220_30%_10%)]" : "text-[hsl(40_15%_85%)]"}`}
                        >سنوى <span className="text-[10px] mr-1">(وفّر 20%)</span></button>
                    </div> */}
                </div>
            </section>
            <Packages plans={packages} />
            <section className="py-20 bg-[hsl(220_30%_5%)] border-y border-[hsl(40_30%_25%/0.2)]">
                <div className="container mx-auto max-w-3xl">
                    <h2 className="text-3xl font-heading font-bold text-white text-center mb-10">أسئلة عن الباقات</h2>
                    <div className="space-y-3">
                        {faqs.map((f, i) => (
                            <details key={i} className="lux-card rounded-xl p-5 group">
                                <summary className="cursor-pointer font-heading font-semibold text-white flex items-center justify-between">
                                    {f.q}
                                    <span className="gold-text group-open:rotate-45 transition-transform text-xl">+</span>
                                </summary>
                                <p className="text-sm text-[hsl(40_15%_85%)] mt-3 leading-relaxed">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
};

export default Pricing;