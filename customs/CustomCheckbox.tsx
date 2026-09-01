"use client";

import React from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Controller, RegisterOptions, useFormContext, get } from "react-hook-form";

export type CustomCheckboxProps = {
    name: string;
    label?: React.ReactNode;
    placeholder?: string;
    rules?: RegisterOptions;
    containerClassName?: string;
};

export function CustomCheckbox({
    name,
    label,
    placeholder,
    rules,
    containerClassName = "",
}: CustomCheckboxProps) {
    const {
        control,
        formState: { errors },
    } = useFormContext<any>();

    const error = get(errors, name);
    const displayLabel = label || placeholder;

    return (
        <div className={`flex flex-col gap-1.5 ${containerClassName}`}>
            <div className="flex items-center gap-3">
                <Controller
                    control={control}
                    name={name}
                    rules={rules}
                    render={({ field }) => (
                        <Checkbox
                            id={name}
                            checked={!!field.value}
                            onCheckedChange={field.onChange}
                            className={`border-[hsl(40_30%_35%)] data-[state=checked]:bg-[hsl(40_70%_55%)] data-[state=checked]:text-[hsl(220_30%_10%)] data-[state=checked]:border-[hsl(40_70%_55%)] rounded cursor-pointer ${
                                error ? "border-red-500" : ""
                            }`}
                        />
                    )}
                />
                {displayLabel && (
                    <Label htmlFor={name} className="text-xs text-[hsl(40_15%_85%)] cursor-pointer select-none leading-relaxed">
                        {displayLabel}
                    </Label>
                )}
            </div>
            {error && (
                <p className="text-red-400 text-xs mt-0.5 animate-fadeIn">
                    {error?.message as string}
                </p>
            )}
        </div>
    );
}

export default CustomCheckbox;