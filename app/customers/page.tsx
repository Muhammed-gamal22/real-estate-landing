import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Quote, TrendingUp, Users, Building2 } from "lucide-react";
import CustomerHeader from "@/components/customers/CustomerHeader";
import axios from "axios";
import CompaniesNames from "@/components/customers/CompaniesNames";
import Companies from "@/components/customers/Companies";

const stories = [
  {
    company: "دار الخليج العقارية",
    logo: "دار الخليج",
    industry: "تطوير عقارى",
    metric: { v: "+40%", l: "زيادة فى المبيعات" },
    quote: "منصة عقارى وحّدت فريق المبيعات كله على نفس الأدوات. التقارير بقت لحظية والقرارات أسرع.",
    person: "خالد الأحمدي — مدير المبيعات",
  },
  {
    company: "روافد العقارية",
    logo: "روافد",
    industry: "وساطة عقارية",
    metric: { v: "3x", l: "أسرع فى إغلاق الصفقات" },
    quote: "قدرنا نتابع كل ليد بدون ما يضيع منّا واحد. الأتمتة وفرّت علينا ساعات يومياً.",
    person: "منى الشمرى — المؤسس",
  },
  {
    company: "أبراج الشرق",
    logo: "أبراج الشرق",
    industry: "استثمار وتطوير",
    metric: { v: "+2,500", l: "وحدة مُدارة على المنصة" },
    quote: "من أكبر الاستثمارات التقنية اللى عملناها، والدعم العربى ممتاز.",
    person: "أحمد الفهد — COO",
  },
];

const logos = ["الرياض للتطوير", "دار الخليج", "أبراج الشرق", "المدائن العقارية", "روافد", "منارات", "الوفاق", "الأصالة"];

const Customers = async () => {
  const res = await axios.get(`${process.env.NEXT_PUBLIC_BASE_URL}/companies/get-public-companies`);
  const companies = res?.data?.data?.companies || []
  return (
    <>
      <CustomerHeader companies={companies} />
      <CompaniesNames companies={companies} />
      <Companies companies={companies} />
      <section className="py-20 bg-[hsl(220_30%_5%)] border-t border-[hsl(40_30%_25%/0.2)]">
        <div className="container mx-auto text-center">
          <Users className="w-12 h-12 text-[hsl(40_70%_60%)] mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">انضم لعائلة عقارى</h2>
          <p className="text-[hsl(40_15%_85%)] mb-6">ابدأ تجربتك اليوم وشوف الفرق فى أول أسبوع.</p>
          <Button size="lg" className="gold-gradient text-[hsl(220_30%_10%)] font-semibold h-14 px-10">
            <Link href="/signup">ابدأ التجربة المجانية</Link>
          </Button>
        </div>
      </section>
    </>
  );
};

export default Customers;