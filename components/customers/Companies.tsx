import { Company } from '@/types'
import { Building2 } from 'lucide-react'
import Link from 'next/link'

const Companies = ({ companies }: { companies: Company[] }) => {
    return (
        <section className="py-20">
            <div className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mx-auto">
                {companies.map((s, i) => (
                    <Link
                        href={`${process.env.NEXT_PUBLIC_REDIRECT_WEBSITE}/${s._id}`}
                        key={i}
                        className="lux-card rounded-2xl p-8 md:p-10 items-center">
                        <div className='flex flex-col gap-2 items-center'>
                            <div className="w-16 h-16 rounded-xl gold-gradient flex items-center justify-center">
                                <Building2 className="w-7 h-7 text-[hsl(220_30%_10%)]" />
                            </div>
                            <h3 className="text-lg font-heading font-bold text-white">{s.name}</h3>
                            <p className="text-sm gold-text mt-1">{s.package}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    )
}

export default Companies