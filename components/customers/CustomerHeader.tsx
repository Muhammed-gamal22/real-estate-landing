import { Company } from '@/types'
const CustomerHeader = ({ companies }: { companies: Company[] }) => {
    return (
        <section className="pt-32 pb-16 border-b border-[hsl(40_30%_25%/0.2)]">
            <div className="container mx-auto text-center max-w-3xl">
                <p className="text-xs tracking-widest uppercase gold-text font-semibold mb-3">قصص العملاء</p>
                <h1 className="text-3xl md:text-4xl xl:text-6xl font-heading font-bold text-white mb-5">شركات <span className="gold-text">تنمو</span> مع عقارى</h1>
                <p className="text-md md:text-lg text-[hsl(40_15%_85%)]">أكثر من
                    {companies.length} {companies.length >= 10 ? "شركة" : "شركات"} تعتمد على منصتنا لإدارة عملياتها اليومية.</p>
            </div>
        </section>
    )
}

export default CustomerHeader