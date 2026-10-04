import { Button } from '../ui/button'
import Link from 'next/link'

const Cta = () => {
    return (
        <section className="py-20 bg-[hsl(220_30%_5%)] border-t border-[hsl(40_30%_25%/0.2)]">
            <div className="w-[90%] mx-auto">
                <div className="lux-card rounded-3xl p-10 md:p-14 text-center max-w-4xl mx-auto space-y-6">
                    <h2 className="text-xl md:text-3xl lg:text-4xl font-heading font-bold text-white">
                        جاهز تنقل شركتك <span className="gold-text">للمنصة</span>؟
                    </h2>
                    <p className="text-[hsl(40_15%_82%)] max-w-2xl mx-auto leading-relaxed">
                        ابدأ تجربة مجانية لفترة محدودة أو احجز عرضاً توضيحياً مع فريقنا لنجهّز حسابك وبياناتك بالكامل.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3">

                        <Link href="/signup">
                            <Button size="lg" className="gold-gradient h-10 md:h-12 text-sm md:text-base cursor-pointer text-[hsl(220_30%_10%)] font-semibold px-8 hover:opacity-90">
                                ابدأ مجاناً
                            </Button>
                        </Link>
                        <Link href="/contact">
                            <Button size="lg" variant="outline" className="h-10 md:h-12 text-sm md:text-base cursor-pointer px-8 bg-transparent border-[hsl(40_50%_50%/0.4)] text-white hover:bg-[hsl(40_70%_55%/0.1)] hover:text-[hsl(40_70%_60%)]">
                                احجز عرضاً توضيحياً
                            </Button>
                        </Link>

                    </div>
                </div>
            </div>
        </section >
    )
}

export default Cta