import { Button } from '../ui/button'
import { Check } from 'lucide-react'
import Link from 'next/link'
import Package from './Package'
import { PackageType } from '@/types'


const Packages = ({ plans }: {
    plans: PackageType[]
}) => {
    // ${p.highlight ? "border-[hsl(40_70%_55%)] luxury-shadow scale-105" : ""
    // ${p.highlight ? "gold-gradient text-[hsl(220_30%_10%)]" :
    return (
        <section className="py-20">
            <div className="container mx-auto">
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">الأسعار</p>
                    <h2 className="text-xl md:text-3xl lg:text-4xl font-heading font-bold text-white">خطط تناسب حجم شركتك</h2>
                </div>
                <div className="grid w-[90%] mx-auto md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {plans.map((p) => (
                        <Package p={p} key={p._id} />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Packages