"use client";

import React from "react";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Controller, RegisterOptions, useFormContext, get } from "react-hook-form";

export interface CustomInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    name: string;
    label?: string;
    rules?: RegisterOptions;
    containerClassName?: string;
}

const CustomInput = ({
    name,
    label,
    placeholder,
    type = "text",
    rules,
    className,
    containerClassName = "",
    ...props
}: CustomInputProps) => {
    const {
        control,
        formState: { errors },
    } = useFormContext<any>();

    const error = get(errors, name);

    return (
        <div className={`flex flex-col gap-2 ${containerClassName}`}>
            {(label || placeholder) && (
                <Label htmlFor={name} className="text-xs text-[hsl(40_10%_75%)] font-medium">
                    {label || placeholder}
                </Label>
            )}

            {type === "date" ? (
                <Controller
                    control={control}
                    name={name}
                    rules={rules}
                    render={({ field }) => (
                        <Popover>
                            <PopoverTrigger
                                id={name}
                                className={`w-full flex items-center justify-between bg-[hsl(220_30%_5%)] border ${
                                    error
                                        ? "border-red-500/80"
                                        : "border-[hsl(40_30%_25%/0.3)] hover:border-[hsl(40_70%_60%)]"
                                } text-white hover:bg-[hsl(220_30%_8%)] rounded-lg px-4 py-3 h-11 text-sm transition-all cursor-pointer outline-none focus:border-[hsl(40_70%_60%)] focus:ring-1 focus:ring-[hsl(40_70%_60%)]`}
                            >
                                <span className={field.value ? "text-white" : "text-[hsl(40_10%_55%)]"}>
                                    {field.value
                                        ? new Date(field.value).toLocaleDateString("ar-EG", {
                                              year: "numeric",
                                              month: "long",
                                              day: "numeric",
                                          })
                                        : placeholder || "اختر التاريخ"}
                                </span>
                                <CalendarIcon className="w-4 h-4 text-[hsl(40_70%_60%)] shrink-0" />
                            </PopoverTrigger>

                            <PopoverContent
                                className="w-auto p-0 bg-[hsl(220_30%_8%)] border-[hsl(40_30%_25%/0.4)] text-white shadow-2xl rounded-xl z-50"
                                align="start"
                            >
                                <Calendar
                                    mode="single"
                                    selected={field.value ? new Date(field.value) : undefined}
                                    onSelect={(date) =>
                                        field.onChange(date ? date.toISOString().split("T")[0] : "")
                                    }
                                />
                            </PopoverContent>
                        </Popover>
                    )}
                />
            ) : (
                <Controller
                    control={control}
                    name={name}
                    rules={rules}
                    render={({ field }) => (
                        <Input
                            {...field}
                            {...props}
                            id={name}
                            type={type}
                            value={field.value ?? ""}
                            placeholder={placeholder}
                            dir={
                                props.dir ||
                                (type === "email" || type === "tel" || type === "number" || type === "password"
                                    ? "ltr"
                                    : "rtl")
                            }
                            className={`w-full bg-[hsl(220_30%_5%)] border ${
                                error ? "border-red-500/80" : "border-[hsl(40_30%_25%/0.3)]"
                            } rounded-lg px-4 py-3 h-11 text-sm text-white outline-none focus:border-[hsl(40_70%_60%)] focus:ring-1 focus:ring-[hsl(40_70%_60%)] placeholder:text-[hsl(40_10%_55%)] transition-all ${
                                className || ""
                            }`}
                        />
                    )}
                />
            )}
            {error && (
                <p className="text-red-400 text-xs mt-0.5">{error?.message as string}</p>
            )}
        </div>
    );
};

export default CustomInput;