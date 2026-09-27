"use client";
import CustomCheckbox from '@/customs/CustomCheckbox';
import CustomInput from '@/customs/Input';
import SelectBox from '@/customs/SelectBox';
import { CompanyFormProps } from '@/types';
import Link from 'next/link';
import React from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { Button } from '../ui/button';
import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { getData, postData } from '@/services/services';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';

const RegisterForm = () => {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const defaultRenewalDate = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000)
        .toISOString()
        .split("T")[0];
    const { data: dataRes } = useQuery({
        queryKey: ["/packages/public"],
        queryFn: () => getData("/packages/public"),
    })

    const { data: statusRes } = useQuery({
        queryKey: ["/status/public"],
        queryFn: () => getData("/status/public")
    })
    const packageOptions = dataRes?.data?.packages?.map((item: string) => ({
        value: item,
        label: item,
    }));

    const statusOptions = statusRes?.data?.status?.map((item: { value: string, label: string }) => ({
        value: item.label,
        label: item.label,
    }));
    const methods = useForm<CompanyFormProps>({
        mode: "onTouched",
        defaultValues: {
            name: "",
            email: "",
            phone: "",
            address: "",
            commercial_register: "",
            package: "أساسى",
            status: "نشط",
            location: {
                lng: "",
                lat: ""
            },
            renewal_date: defaultRenewalDate,
            akar_number: "50",
            client_number: "200",
            user_name: "",
            terms: true,
        },
    });
    const onSubmit = async (data: CompanyFormProps) => {
        try {
            await postData("companies/register-company", data);
            toast.success("تم إنشاء الحساب بنجاح");
            router.push("/login");
        } catch (error: any) {
            toast.error(error.message);
        } finally {
            // setLoading(false);
        }
    };

    return (
        <FormProvider {...methods}>
            <form onSubmit={methods.handleSubmit(onSubmit)} className="space-y-4">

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
                <div className="grid col-span-3">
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
                </div>

                <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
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

                    <CustomInput type="number" rules={{ required: "خط الطول مطلوب" }} placeholder="خط الطول" name="location.lng" />
                    <CustomInput type="number" rules={{ required: "خط العرض مطلوب" }} placeholder="خط العرض" name="location.lat" />

                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <SelectBox
                        name="package"
                        label="باقة الاشتراك *"
                        placeholder="اختر الباقة المناسبة"
                        options={packageOptions || []}
                        rules={{
                            required: "يرجى اختيار باقة الاشتراك",
                        }}
                    />
                    <SelectBox
                        name="status"
                        label="حالة الحساب *"
                        placeholder="اختر نوع الحساب"
                        options={statusOptions || []}
                        rules={{
                            required: "يرجى تحديد حالة الحساب",
                        }}
                    />
                </div>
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
    )
}

export default RegisterForm