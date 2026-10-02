import { StatsType } from '@/types'


const Stats = ({
    data
}: {
    data: StatsType[]
}) => {
    return (
        <section className="py-12 border-y border-[hsl(40_30%_25%/0.2)] bg-[hsl(220_30%_5%)]" >
            <div className="container mx-auto grid grid-cols-2  gap-6 text-center">
                {data?.map((s: StatsType) => (
                    <div key={s.name} className="space-y-1">
                        <p className="text-3xl font-heading font-bold gold-text">{s.value}</p>
                        <p className="text-xs text-[hsl(40_10%_65%)]">{s.name}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Stats