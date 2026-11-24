"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeading } from "./section-heading";
import { useI18n } from "@/lib/i18n";

/**
 * FAQ: six localized questions in a single-collapse accordion of
 * card-style rows, staggered in on scroll.
 */
export default function Faq() {
  const { t } = useI18n();

  return (
    <section id="faq" className="pt-16 pb-20 sm:pt-20 sm:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow={t.nav.faq}
            title={t.sections.faqTitle}
            sub={t.sections.faqSub}
          />

          <Accordion type="single" collapsible className="mt-10 flex flex-col gap-3 sm:mt-12">
            {t.faq.map((item, i) => (
              <motion.div
                key={item.q}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.45, delay: i * 0.05, ease: "easeOut" }}
              >
                <AccordionItem
                  value={`faq-${i}`}
                  className="rounded-2xl border bg-card px-5 shadow-sm last:border-b"
                >
                  <AccordionTrigger className="py-4 text-start text-[15px] font-semibold hover:no-underline">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-start text-sm leading-relaxed text-muted-foreground">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
