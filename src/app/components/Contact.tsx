import { motion } from 'motion/react';
import { useInView } from './hooks/useInView';
import { Mail } from 'lucide-react';

export function Contact() {
  const { ref, inView } = useInView();

  return (
    <section id="contact" className="py-24 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Contact Us
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Interested in partnerships, collaborations, or listing your business on one of our platforms?
            </p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto max-w-xl"
          >
            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 text-center">
              <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-[#1A5F6E]">
                <Mail className="h-6 w-6" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Get in Touch</h3>
              <p className="text-sm text-gray-400">Email us at</p>
              <a
                href="mailto:info@nichemash.com"
                className="mt-2 inline-block text-lg font-medium hover:text-[#D4AF37] transition-colors"
              >
                info@nichemash.com
              </a>
              <div className="mt-8 pt-8 border-t border-white/10">
                <p className="text-gray-300 leading-relaxed">
                  We're always looking to expand our network of platforms and connect with passionate communities.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
