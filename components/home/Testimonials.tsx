import { testimonials } from '@/constants'
import { Quote, Star } from 'lucide-react'
import React from 'react'

const Testimonials = () => {
    return (
        < section className="py-20 bg-[hsl(220_30%_5%)] border-y border-[hsl(40_30%_25%/0.2)]" >
            <div className="container mx-auto">
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">قالوا عنّا</p>
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">شركات عقارية تنمو بالمنصة</h2>
                </div>
                <div className="grid gap-6 md:grid-cols-3">
                    {testimonials.map((t) => (
                        <div key={t.n} className="lux-card rounded-2xl p-7 space-y-4">
                            <Quote className="w-7 h-7 text-[hsl(40_70%_60%)]" />
                            <p className="text-sm text-[hsl(40_15%_85%)] leading-relaxed">{t.q}</p>
                            <div className="flex gap-1">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star key={i} className="w-3.5 h-3.5 fill-[hsl(40_70%_60%)] text-[hsl(40_70%_60%)]" />
                                ))}
                            </div>
                            <div className="pt-3 border-t border-[hsl(40_30%_25%/0.2)]">
                                <p className="font-heading font-semibold text-white text-sm">{t.n}</p>
                                <p className="text-xs text-[hsl(40_10%_65%)]">{t.r}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section >
    )
}

export default Testimonials