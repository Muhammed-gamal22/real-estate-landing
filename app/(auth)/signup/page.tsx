
import { Check, Building2, ArrowLeft, ShieldCheck, Sparkles } from "lucide-react";
import { SelectOption } from "@/customs/SelectBox";
import RegisterForm from "@/components/auth/RegisterForm";
const packageOptions: SelectOption[] = [
    { value: "الباقة الأساسية", label: "الباقة الأساسية (Basic)" },
    { value: "الباقة الاحترافية", label: "الباقة الاحترافية (Pro - الأكثر طلباً)" },
    { value: "باقة المؤسسات", label: "باقة المؤسسات (Enterprise)" },
];

const statusOptions: SelectOption[] = [
    { value: "2", label: "حساب تجريبى (14 يوم مجاناً)" },
    { value: "1", label: "حساب نشط (اشتراك مدفوع)" },
];

const SignUp = () => {
    return (
        <section className="pt-28 pb-20 min-h-screen">
            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-12 gap-10 max-w-7xl mx-auto items-start">
                    <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[hsl(40_70%_50%/0.1)] border border-[hsl(40_70%_50%/0.3)] mb-4">
                                <Sparkles className="w-3.5 h-3.5 text-[hsl(40_70%_60%)]" />
                                <span className="text-xs tracking-wider uppercase gold-text font-semibold">
                                    تجربة مجانية لمدة 14 يوم
                                </span>
                            </div>
                            <h1 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4 leading-tight">
                                ابدأ رحلة نمو شركتك مع <span className="gold-text">عقاري</span>
                            </h1>
                            <p className="text-[hsl(40_15%_85%)] leading-relaxed text-sm md:text-base">
                                أنشئ حساب شركتك العقارية في دقائق، واستمتع بنظام متكامل لإدارة العقارات،
                                المبيعات، ومتابعة العملاء بدقة وسهولة.
                            </p>
                        </div>

                        <ul className="space-y-3.5">
                            {[
                                "بدون أي بطاقة ائتمان مطلوبة لبدء التجربة",
                                "تفعيل فوري لكافة الخصائص في أقل من 3 دقائق",
                                "ربط مباشر مع فريق الدعم الفني باللغة العربية",
                                "حماية مشفرة لبيانات العقارات والعملاء",
                                "إمكانية ترقية أو إلغاء الباقة في أي وقت",
                            ].map((text, i) => (
                                <li key={i} className="flex items-center gap-3 text-sm text-[hsl(40_15%_90%)]">
                                    <span className="w-5 h-5 rounded-full gold-gradient flex items-center justify-center shrink-0">
                                        <Check className="w-3 h-3 text-[hsl(220_30%_10%)] stroke-[3]" />
                                    </span>
                                    {text}
                                </li>
                            ))}
                        </ul>
                        {/* 
                        <div className="lux-card rounded-xl p-5 border border-[hsl(40_70%_55%/0.25)] space-y-3 bg-[hsl(220_30%_6%/0.8)]">
                            <div className="flex items-center gap-2 text-[hsl(40_70%_60%)]">
                                <ShieldCheck className="w-5 h-5" />
                                <span className="text-xs font-semibold uppercase tracking-wider">
                                    اعتماد رسمي وموثوقية
                                </span>
                            </div>
                            <p className="text-sm text-[hsl(40_15%_85%)] italic leading-relaxed">
                                "منظومة عقاري مكّنتنا من تنظيم عمليات البيع ومتابعة أكثر من 300 وحدة عقارية في منصة
                                واحدة متماسكة."
                            </p>
                            <p className="text-xs gold-text font-medium">— خالد الأحمدي، دار الخليج العقارية</p>
                        </div> */}
                    </div>
                    <div className="lg:col-span-7">
                        <div className="lux-card rounded-2xl p-6 md:p-9 luxury-shadow border border-[hsl(40_30%_25%/0.3)] bg-[hsl(220_30%_7%)]">
                            <div className="flex items-center gap-3.5 mb-6 pb-5 border-b border-[hsl(40_30%_25%/0.25)]">
                                <div className="w-12 h-12 rounded-xl gold-gradient flex items-center justify-center shadow-lg">
                                    <Building2 className="w-6 h-6 text-[hsl(220_30%_10%)]" />
                                </div>
                                <div>
                                    <h2 className="font-heading font-bold text-xl md:text-2xl text-white">
                                        تسجيل حساب شركة جديد
                                    </h2>
                                    <p className="text-xs text-[hsl(40_10%_65%)] mt-0.5">
                                        يرجى تعبئة بيانات المنشأة وفقاً للنموذج المعتمد
                                    </p>
                                </div>
                            </div>
                            <RegisterForm />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SignUp;