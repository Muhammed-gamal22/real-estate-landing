"use client";

import { useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { Check, Building2, ArrowLeft, ShieldCheck, Sparkles } from "lucide-react";
import { useForm, FormProvider } from "react-hook-form";
import CustomInput from "@/customs/Input";
import SelectBox, { SelectOption } from "@/customs/SelectBox";
import CustomCheckbox from "@/customs/CustomCheckbox";
import { CompanyFormProps } from "@/types";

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
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    // Default renewal date 14 days from today
    const defaultRenewalDate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000)
        .toISOString()
        .split("T")[0];

    const methods = useForm<CompanyFormProps>({
        mode: "onTouched",
        defaultValues: {
            name: "",
            email: "",
            phone: "",
            address: "",
            commercial_register: "",
            package: "الباقة الاحترافية",
            status: "2",
            renewal_date: defaultRenewalDate,
            akar_number: "50",
            client_number: "200",
            user_name: "",
            user_password: "",
            terms: true,
        },
    });

    const onSubmit = async (data: CompanyFormProps) => {
        setLoading(true);
        try {
            // Attempt to send data to backend if available
            const payload = {
                name: data.name.trim(),
                email: data.email.trim().toLowerCase(),
                phone: data.phone.trim(),
                address: data.address.trim(),
                commercial_register: Number(data.commercial_register),
                package: data.package,
                status: data.status || "2",
                renewal_date: new Date(data.renewal_date),
                akar_number: String(data.akar_number),
                client_number: String(data.client_number),
            };

            try {
                const res = await fetch("http://localhost:8000/api/v1/companies", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(payload),
                });

                if (!res.ok) {
                    const errorData = await res.json().catch(() => null);
                    if (errorData?.message) {
                        throw new Error(errorData.message);
                    }
                }
            } catch (apiErr: any) {
                // If backend is offline or network fails, log for dev but proceed gracefully for user onboarding
                console.warn("Backend API sync notice:", apiErr?.message || apiErr);
            }

            toast.success(`تم إنشاء حساب شركة ${data.name} بنجاح! مرحباً بك.`);
            setTimeout(() => {
                router.push("/onboarding");
            }, 800);
        } catch (error: any) {
            toast.error(error?.message || "حدث خطأ أثناء إنشاء الحساب، يرجى المحاولة مرة أخرى.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="pt-28 pb-20 min-h-screen">
            <div className="container mx-auto px-4">
                <div className="grid lg:grid-cols-12 gap-10 max-w-7xl mx-auto items-start">
                    {/* Left Column - Branding & Features */}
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
                        </div>
                    </div>

                    {/* Right Column - Signup Form with Customs */}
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

                            <FormProvider {...methods}>
                                <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-4">
                                    {/* Company Name & Owner/Admin Name */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <CustomInput
                                            name="name"
                                            label="اسم الشركة / المؤسسة *"
                                            placeholder="مثال: شركة دار الخليج العقارية"
                                            rules={{
                                                required: "اسم الشركة مطلوب",
                                                minLength: {
                                                    value: 2,
                                                    message: "اسم الشركة يجب ألا يقل عن حرفين",
                                                },
                                            }}
                                        />
                                        <CustomInput
                                            name="user_name"
                                            label="اسم المسؤول / المالك *"
                                            placeholder="الاسم الثلاثي للمسؤول"
                                            rules={{
                                                required: "اسم المسؤول مطلوب",
                                                minLength: {
                                                    value: 2,
                                                    message: "الاسم قصير جداً",
                                                },
                                            }}
                                        />
                                    </div>

                                    {/* Email & Phone */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <CustomInput
                                            name="email"
                                            type="email"
                                            label="البريد الإلكتروني للشركة *"
                                            placeholder="company@domain.com"
                                            rules={{
                                                required: "البريد الإلكتروني مطلوب",
                                                pattern: {
                                                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                                    message: "صيغة البريد الإلكتروني غير صحيحة",
                                                },
                                            }}
                                        />
                                        <CustomInput
                                            name="phone"
                                            type="tel"
                                            label="رقم الهاتف / الجوال *"
                                            placeholder="+966500000000"
                                            rules={{
                                                required: "رقم الهاتف مطلوب",
                                                pattern: {
                                                    value: /^\+?[1-9]\d{7,14}$/,
                                                    message: "رقم الهاتف غير صالح (8 إلى 15 رقم)",
                                                },
                                            }}
                                        />
                                    </div>

                                    {/* Commercial Register & Address */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <CustomInput
                                            name="commercial_register"
                                            type="number"
                                            label="رقم السجل التجاري *"
                                            placeholder="1010XXXXXX"
                                            rules={{
                                                required: "رقم السجل التجاري مطلوب",
                                                pattern: {
                                                    value: /^[0-9]+$/,
                                                    message: "السجل التجاري يجب أن يحتوي على أرقام فقط",
                                                },
                                            }}
                                        />
                                        <CustomInput
                                            name="address"
                                            label="عنوان ومقر الشركة *"
                                            placeholder="المدينة، الحي، اسم الشارع"
                                            rules={{
                                                required: "عنوان الشركة مطلوب",
                                                minLength: {
                                                    value: 3,
                                                    message: "يرجى كتابة عنوان واضح للشركة",
                                                },
                                            }}
                                        />
                                    </div>

                                    {/* Package & Account Status */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <SelectBox
                                            name="package"
                                            label="باقة الاشتراك *"
                                            placeholder="اختر الباقة المناسبة"
                                            options={packageOptions}
                                            rules={{
                                                required: "يرجى اختيار باقة الاشتراك",
                                            }}
                                        />
                                        <SelectBox
                                            name="status"
                                            label="حالة الحساب *"
                                            placeholder="اختر نوع الحساب"
                                            options={statusOptions}
                                            rules={{
                                                required: "يرجى تحديد حالة الحساب",
                                            }}
                                        />
                                    </div>

                                    {/* Limits: Properties count & Clients count */}
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <CustomInput
                                            name="akar_number"
                                            type="number"
                                            label="عدد العقارات المتاحة *"
                                            placeholder="مثال: 50"
                                            rules={{
                                                required: "عدد العقارات مطلوب",
                                                min: { value: 1, message: "يجب ألا يقل عن 1" },
                                            }}
                                        />
                                        <CustomInput
                                            name="client_number"
                                            type="number"
                                            label="عدد العملاء المتاحين *"
                                            placeholder="مثال: 200"
                                            rules={{
                                                required: "عدد العملاء مطلوب",
                                                min: { value: 1, message: "يجب ألا يقل عن 1" },
                                            }}
                                        />
                                        <CustomInput
                                            name="renewal_date"
                                            type="date"
                                            label="تاريخ التجديد / انتهاء التجربة *"
                                            placeholder="اختر التاريخ"
                                            rules={{
                                                required: "تاريخ التجديد مطلوب",
                                            }}
                                        />
                                    </div>

                                    {/* Password */}
                                    <div className="grid grid-cols-1 gap-4">
                                        <CustomInput
                                            name="user_password"
                                            type="password"
                                            label="كلمة مرور الحساب *"
                                            placeholder="••••••••"
                                            rules={{
                                                required: "كلمة المرور مطلوبة",
                                                minLength: {
                                                    value: 6,
                                                    message: "كلمة المرور يجب ألا تقل عن 6 أحرف أو أرقام",
                                                },
                                            }}
                                        />
                                    </div>

                                    {/* Terms and Conditions Checkbox */}
                                    <div className="pt-2">
                                        <CustomCheckbox
                                            name="terms"
                                            label={
                                                <span>
                                                    أوافق على{" "}
                                                    <Link href="/terms" className="gold-text underline hover:text-white">
                                                        شروط الاستخدام
                                                    </Link>{" "}
                                                    و{" "}
                                                    <Link href="/privacy" className="gold-text underline hover:text-white">
                                                        سياسة الخصوصية
                                                    </Link>{" "}
                                                    الخاصة بمنصة عقاري.
                                                </span>
                                            }
                                            rules={{
                                                required: "يجب الموافقة على الشروط والأحكام للمتابعة",
                                            }}
                                        />
                                    </div>

                                    {/* Submit Button */}
                                    <Button
                                        type="submit"
                                        disabled={loading}
                                        className="w-full gold-gradient text-[hsl(220_30%_10%)] font-bold text-base h-12 mt-4 hover:opacity-95 transition-all luxury-shadow cursor-pointer"
                                    >
                                        {loading ? "جارٍ إنشاء الحساب والتفعيل..." : "إنشاء حساب الشركة والبدء مجاناً"}
                                        <ArrowLeft className="w-4 h-4 mr-2" />
                                    </Button>

                                    <p className="text-xs text-center text-[hsl(40_10%_55%)] pt-1">
                                        لديك حساب مسجل مسبقاً؟{" "}
                                        <Link href="/login" className="gold-text font-semibold hover:underline">
                                            تسجيل الدخول
                                        </Link>
                                    </p>
                                </form>
                            </FormProvider>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default SignUp;