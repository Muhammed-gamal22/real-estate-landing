import React from 'react'
import { advantages } from "@/constants"
const Advantages = () => {
    return (
        < section className="py-20" >
            <div className="container mx-auto grid gap-6 md:grid-cols-3">
                {advantages.map((a) => (
                    <div key={a.t} className="rounded-2xl p-7 border border-[hsl(40_30%_25%/0.25)] space-y-3">
                        <a.icon className="w-8 h-8 text-[hsl(40_70%_60%)]" />
                        <h3 className="font-heading font-bold text-lg text-white">{a.t}</h3>
                        <p className="text-sm text-[hsl(40_15%_78%)] leading-relaxed">{a.d}</p>
                    </div>
                ))}
            </div>
        </section >
    )
}

export default Advantages