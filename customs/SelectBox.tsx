"use client";

import React from "react";
import {
    Select,
    SelectValue,
    SelectContent,
    SelectItem,
    SelectTrigger,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Controller, RegisterOptions, useFormContext, get } from "react-hook-form";

export type SelectOption = {
    value: string;
    label: string;
    id?: number | string;
};

export type SelectBoxProps = {
    options: SelectOption[];
    name: string;
    placeholder?: string;
    label?: string;
    rules?: RegisterOptions;
    containerClassName?: string;
    className?: string;
    disabled?: boolean;
};

const SelectBox = ({
    options,
    name,
    placeholder = "اختر...",
    label,
    rules,
    containerClassName = "",
    className = "",
    disabled = false,
}: SelectBoxProps) => {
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
            <Controller
                control={control}
                name={name}
                rules={rules}
                render={({ field: { onChange, value } }) => (
                    <Select
                        value={value !== undefined && value !== null ? String(value) : ""}
                        onValueChange={onChange}
                        disabled={disabled}
                    >
                        <SelectTrigger
                            id={name}
                            className={`w-full bg-[hsl(220_30%_5%)] border ${
                                error
                                    ? "border-red-500/80"
                                    : "border-[hsl(40_30%_25%/0.3)] hover:border-[hsl(40_70%_60%)]"
                            } rounded-lg px-4 py-3 h-11 text-sm text-white focus:border-[hsl(40_70%_60%)] focus:ring-1 focus:ring-[hsl(40_70%_60%)] transition-all ${className}`}
                        >
                            <SelectValue placeholder={placeholder} />
                        </SelectTrigger>

                        <SelectContent
                            dir="rtl"
                            className="bg-[hsl(220_30%_8%)] border-[hsl(40_30%_25%/0.4)] text-white rounded-xl shadow-2xl p-1 z-50 min-w-[200px]"
                        >
                            {options.map((option) => (
                                <SelectItem
                                    key={option.value}
                                    value={option.value}
                                    className="hover:bg-[hsl(40_70%_50%/0.15)] focus:bg-[hsl(40_70%_50%/0.2)] focus:text-white rounded-lg cursor-pointer py-2.5 px-3 text-sm text-[hsl(40_15%_85%)] transition-colors"
                                >
                                    {option.label}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                )}
            />
            {error && (
                <p className="text-red-400 text-xs mt-0.5 animate-fadeIn">
                    {error?.message as string}
                </p>
            )}
        </div>
    );
};

export default SelectBox;