import { PackageType } from '@/types'
import React from 'react'
import { Button } from '../ui/button'
import Link from 'next/link'
import { Check } from 'lucide-react'

const Package = ({ p }: { p: PackageType }) => {
    return (
        <div
            key={p._id}
            className={`lux-card rounded-2xl p-8 relative`}
        >
            {/* {p.highlight && (
                                <div className="absolute -top-3 right-1/2 translate-x-1/2 gold-gradient text-[hsl(220_30%_10%)] text-xs font-bold px-4 py-1 rounded-full">
                                    الأكثر مبيعاً
                                </div>
                            )} */}
            <h3 className="text-2xl font-heading font-bold text-white">{p.package_name}</h3>
            <div className="mb-6">
                <span className="text-5xl font-heading font-bold gold-text">{p.package_price}</span>
                <span className="text-[hsl(40_10%_65%)] text-sm mr-2">جنيه / شهرياً</span>
            </div>
            <Button

                className={`w-full h-12 font-semibold bg-[hsl(220_30%_5%)] border gold-border text-white hover:bg-[hsl(40_70%_55%/0.1)]`}
            >
                <Link href={p.package_name === "مؤسسي" ? "/contact" : "/signup"}>ابدأ الآن</Link>
                {/* <Link href={p.name === "مؤسسي" ? "/contact" : "/signup"}>{p.cta}</Link> */}
            </Button>
            <ul className="space-y-3 mt-8 pt-6 border-t border-[hsl(40_30%_25%/0.2)]">
                {p.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-[hsl(40_15%_85%)]">
                        <Check className="w-4 h-4 text-[hsl(40_70%_60%)] mt-0.5 shrink-0" />
                        {f}
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default Package