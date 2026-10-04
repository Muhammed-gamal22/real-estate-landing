import { Check, PlayCircle, Sparkles } from 'lucide-react'
import { Button } from '../ui/button'
import Link from 'next/link'
import saasHero from "@/assets/saas-hero.jpg";

const Hero = () => {
    return (
        <section className="relative overflow-hidden pt-32 pb-20">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(40_60%_45%/0.18),transparent_60%)]" />
            <div className="w-[90%] mx-auto relative z-10 grid lg:grid-cols-2 gap-14 items-center">
                <div className="space-y-6 animate-fade-up">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border gold-border bg-[hsl(220_30%_5%/0.5)] backdrop-blur-sm">
                        <Sparkles className="w-4 h-4 text-[hsl(40_70%_60%)]" />
                        <span className="text-xs tracking-widest gold-text font-semibold">منصة SaaS لإدارة العقارات</span>
                    </div>
                    <h1 className=" text-2xl sm:text-4xl md:text-6xl font-heading font-bold leading-tight text-balance text-white">
                        أدِر شركتك العقارية <span className="gold-text">من نظام واحد</span> بدل عشرة ملفات
                    </h1>
                    <p className=" text-sm sm:text-base lg:text-lg text-[hsl(40_15%_82%)] leading-relaxed max-w-xl">
                        عقارات، مشاريع، وحدات، عملاء محتملون، حجوزات وتقارير — كل ما تحتاجه شركتك العقارية على منصة سحابية عربية بالكامل.
                    </p>
                    <div className="flex flex-wrap gap-3 pt-2">

                        <Link href="/signup">
                            <Button size="lg" className="
                            gold-gradient 
                            cursor-pointer
                            text-[hsl(220_30%_10%)] 
                            font-semibold 
                            text-sm md:text-base
                            h-10 px-6 md:h-14 md:px-10 
                            hover:opacity-90">
                                ابدأ تجربتك المجانية
                            </Button>

                        </Link>

                        {/* <Button size="lg" variant="outline" className="h-14 px-8 bg-transparent border-[hsl(40_50%_50%/0.4)] text-white hover:bg-[hsl(40_70%_55%/0.1)] hover:text-[hsl(40_70%_60%)]">
                            <Link href="/features" className="flex items-center gap-2"><PlayCircle className="w-5 h-5" />شاهد المنصة</Link>
                        </Button> */}
                    </div>
                    <div className="flex flex-wrap gap-x-6 gap-y-2 pt-4 text-xs text-[hsl(40_10%_65%)]">
                        {["بدون بطاقة بنكية", "إعداد فى دقيقتين", "إلغاء فى أى وقت"].map((t) => (
                            <span key={t} className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-[hsl(40_70%_60%)]" />{t}</span>
                        ))}
                    </div>
                </div>

                <div className="relative">
                    <div className="absolute -inset-4 rounded-3xl gold-gradient opacity-20 blur-3xl" />
                    <img
                        src={saasHero.src}
                        alt="لوحة تحكم منصة عقاري لإدارة العقارات والمشاريع والعملاء"
                        width={1600}
                        height={1008}
                        className="relative rounded-2xl border border-[hsl(40_30%_25%/0.35)] luxury-shadow w-full"
                    />
                </div>
            </div>
        </section>
    )
}

export default Hero