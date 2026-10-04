"use client"
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";
import CustomInput from "@/customs/Input";
import { FormProvider, useForm } from "react-hook-form";
import { ContactFormType } from "@/types";
import { useState } from "react";
import axios from "axios";
import { toast } from "sonner";
const LeadForm = () => {
    const [isLoading, setIsLoading] = useState(false)

    const form = useForm({
        mode: "onChange",
        defaultValues: {
            name: "",
            phone: "",
            email: "",
            message: '',
        }
    })
    const onSubmit = async (data: ContactFormType) => {
        try {
            setIsLoading(true)
            const resData = await axios.post(`${process.env.NEXT_PUBLIC_BASE_URL}/messages`, data)
            if (resData.status === 201) {
                toast.success("تم ارسال الرسالة بنجاح");
                form.reset()
                setIsLoading(false)

            }

        } catch (err: unknown) {
            if (axios.isAxiosError(err)) {
                toast.error(err.response?.data?.message || err.message);
            }
            setIsLoading(false)
        }
    };

    const inputCls =
        "w-full bg-[hsl(220_30%_5%)] border border-[hsl(40_30%_25%/0.3)] rounded-lg px-4 py-3 text-sm text-white outline-none focus:border-[hsl(40_70%_60%)] placeholder:text-[hsl(40_10%_55%)] transition-colors";

    return (
        <FormProvider {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-3">

                <CustomInput
                    type="text"
                    name="name"
                    placeholder="الاسم"
                    className={inputCls}
                    maxLength={100}
                    rules={{
                        required: "الاسم مطلوب",
                        maxLength: {
                            value: 100,
                            message: "الاسم يجب ألا يتجاوز 100 حرف",
                        },
                    }}
                />

                <CustomInput
                    type="tel"
                    name="phone"
                    placeholder="رقم الجوال"
                    className={inputCls}
                    maxLength={16}
                    dir="ltr"
                    rules={{
                        required: "رقم الجوال مطلوب",
                        pattern: {
                            value: /^\+?[1-9]\d{7,14}$/,
                            message: "رقم الجوال غير صحيح",
                        },
                    }}
                />

                <CustomInput
                    type="email"
                    name="email"
                    placeholder="البريد الإلكتروني"
                    className={inputCls}
                    maxLength={255}
                    dir="ltr"
                    rules={{
                        required: "البريد الإلكتروني مطلوب",
                        pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "البريد الإلكتروني غير صحيح",
                        },
                    }}
                />

                <CustomInput
                    type="textarea"
                    name="message"
                    placeholder="رسالتك"
                    className={`${inputCls} resize-none`}
                    maxLength={1000}
                    rules={{
                        required: "الرسالة مطلوبة",
                        maxLength: {
                            value: 1000,
                            message: "الرسالة يجب ألا تتجاوز 1000 حرف",
                        },
                    }}
                />

                <Button
                    type="submit"
                    disabled={isLoading}
                    className="w-full gold-gradient cursor-pointer text-[hsl(220_30%_10%)] font-semibold h-12"
                >
                    <Send className="w-4 h-4 ml-2" />
                    {isLoading ? "جاري الإرسال..." : "أرسل طلبك"}
                </Button>

            </form>
        </FormProvider>
    );
};

export default LeadForm;