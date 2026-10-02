import { Button } from '../ui/button'
import { Check } from 'lucide-react'
import Link from 'next/link'
import { Package } from '@/types'

const Packages = ({ plans }: {
    plans: Package[]
}) => {
    // ${p.highlight ? "border-[hsl(40_70%_55%)] luxury-shadow scale-105" : ""
    // ${p.highlight ? "gold-gradient text-[hsl(220_30%_10%)]" :
    return (
        <section className="py-20">
            <div className="container mx-auto">
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">الأسعار</p>
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">خطط تناسب حجم شركتك</h2>
                </div>
                <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                    {plans.map((p) => (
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
                            <p className="text-sm text-[hsl(40_10%_65%)] mt-1 mb-6">{p.package_price}</p>
                            <div className="mb-6">
                                <span className="text-5xl font-heading font-bold gold-text">{p.package_price}</span>
                                <span className="text-[hsl(40_10%_65%)] text-sm mr-2">ر.س / شهرياً</span>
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
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Packages