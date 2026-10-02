import { workflow } from '@/constants'
import React from 'react'

const Workflow = () => {
    return (

        < section className="py-20 bg-[hsl(220_30%_5%)] border-y border-[hsl(40_30%_25%/0.2)]" >
            <div className="container mx-auto">
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">كيف تبدأ</p>
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">ثلاث خطوات وشركتك تشتغل على المنصة</h2>
                </div>
                <div className="grid gap-6 md:grid-cols-3">
                    {workflow.map((w) => (
                        <div key={w.n} className="lux-card rounded-2xl p-8 space-y-3">
                            <p className="text-4xl font-heading font-bold gold-text opacity-70">{w.n}</p>
                            <h3 className="font-heading font-bold text-lg text-white">{w.t}</h3>
                            <p className="text-sm text-[hsl(40_15%_78%)] leading-relaxed">{w.d}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section >
    )
}

export default Workflow