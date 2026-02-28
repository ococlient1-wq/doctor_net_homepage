import { faqs } from "@/data/faqs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

export default function FAQPage() {
  const publicFaqs = faqs.filter((f) => f.isPublic);
  const categories = [...new Set(publicFaqs.map((f) => f.category))];

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <h1 className="text-2xl font-bold mb-2 flex items-center gap-2">
        <HelpCircle className="h-6 w-6 text-blue-600" />
        자주 묻는 질문
      </h1>
      <p className="text-gray-500 mb-8">
        궁금하신 사항을 빠르게 확인하세요
      </p>

      {categories.map((cat) => (
        <div key={cat} className="mb-8">
          <h2 className="text-lg font-semibold mb-3 text-blue-600">{cat}</h2>
          <Accordion type="single" collapsible className="space-y-2">
            {publicFaqs
              .filter((f) => f.category === cat)
              .map((faq) => (
                <AccordionItem
                  key={faq.id}
                  value={faq.id}
                  className="border rounded-lg px-4"
                >
                  <AccordionTrigger className="text-left font-medium">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
          </Accordion>
        </div>
      ))}
    </div>
  );
}
