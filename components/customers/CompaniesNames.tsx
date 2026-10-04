
import { Company } from '@/types'
const CompaniesNames = ({ companies }: { companies: Company[] }) => {
    const companiesNames = companies.map((item) => item.name);
    return (
        <section className="py-14 bg-[hsl(220_30%_5%)] border-b border-[hsl(40_30%_25%/0.2)]">
            <div className="container mx-auto">
                <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
                    {companiesNames.map((l) => (
                        <span key={l} className="text-sm md:text-lg font-heading font-bold text-[hsl(40_15%_60%)]">{l}</span>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default CompaniesNames