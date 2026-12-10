import { motion } from 'motion/react';
import { useInView } from '../components/hooks/useInView';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { PARTNER_SALES_EMAIL } from './contact';

const QUESTIONS = [
  {
    q: 'Do I need developers?',
    a: 'No. We run the platform, the hosting and every technical update. Your team works in the operator console, with no coding involved.',
  },
  {
    q: 'Is my country exclusive?',
    a: 'Yes. We license each country to one partner only, and your licence covers the whole country.',
  },
  {
    q: 'Who owns the supplier relationships, and who keeps what they pay?',
    a: 'You do. You sign up your suppliers, set your own prices, bill them under your own company and keep 100% of what they pay.',
  },
  {
    q: 'Can I choose my niches and cities?',
    a: 'Yes. You decide which niches to launch, in which cities of your country, and you can add more at any time.',
  },
  {
    q: 'How do I take payment from suppliers?',
    a: 'Directly, through your own company, in your own currency and with the payment methods that work in your market.',
  },
  {
    q: 'What languages do the sites support?',
    a: 'English today.',
  },
  {
    q: 'What stays with NICHEmash?',
    a: 'The platform itself: hosting, security, connecting web addresses, system settings and the core technology. That is what lets us keep it running and improving for every partner.',
  },
  {
    q: 'How do we start?',
    a: `Email ${PARTNER_SALES_EMAIL} with a few lines about your company and your market, and we will set up a call.`,
  },
];

export function PartnerFaq() {
  const { ref, inView } = useInView();

  return (
    <section id="faq" className="scroll-mt-16 bg-gradient-to-br from-gray-50 to-white py-24">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-3xl"
        >
          <div className="mb-12 text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#1A5F6E]">Questions</p>
            <h2 className="mt-3 text-3xl font-bold text-gray-900 md:text-5xl">Questions partners ask</h2>
          </div>
          <Accordion type="single" collapsible className="rounded-2xl border border-gray-100 bg-white px-6 shadow-lg">
            {QUESTIONS.map((item, index) => (
              <AccordionItem key={item.q} value={`q-${index}`} className="border-gray-100">
                <AccordionTrigger className="text-base font-semibold text-gray-900 hover:no-underline">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-gray-600">{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
