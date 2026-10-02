import React from 'react'
import {
    ArrowLeft, Building2, Users, BarChart3, ShieldCheck, Sparkles, Check,
    Zap, Globe, Layers, Bell, CreditCard, Quote, Star, PlayCircle,
} from "lucide-react";
import { modules } from '@/constants';
import Link from 'next/link';
const Modules = () => {
    return (
        < section className="py-20" >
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
        </section >
    )
}

export default Modules