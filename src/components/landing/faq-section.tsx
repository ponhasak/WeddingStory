"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    question: "How does the wedding website builder work?",
    answer: "It is extremely simple. First, select an elegant template from our collection. Then, use our visual builder to fill in details (bride/groom names, date, venues, story) and upload pictures. When you are ready, click 'Publish' to make it live instantly with a clean custom URL.",
  },
  {
    question: "Can I use Khmer text for names and locations?",
    answer: "Yes, absolutely! Our builder fully supports unicode Khmer typing, allowing you to write names, story details, addresses, and wishes in both Khmer and English. Our selected fonts render Khmer beautifully.",
  },
  {
    question: "How do guests send gifts using the QR code section?",
    answer: "You can upload standard ABA, ACLEDA, or Wing payment QR codes inside the builder settings. On the live site, guests will see a 'Gifts' tab with your QR codes. They can scan them directly from their phone screens using their banking apps to send electronic envelopes.",
  },
  {
    question: "Can I customize the colors and fonts?",
    answer: "Yes! If you upgrade to our Premium plan, you can choose custom color palettes and typography sets. This allows you to match the exact aesthetic of your physical wedding decorations and card designs.",
  },
  {
    question: "How will I know who is attending?",
    answer: "Whenever a guest submits the RSVP form on your live site, the details are sent instantly to your dashboard. You can track guest names, contact info, total attendees, dietary preferences, and custom messages in real-time, plus export them to Excel/CSV.",
  },
  {
    question: "Can I use a custom domain for my website?",
    answer: "Yes, our Premium plan supports custom domains (e.g., `sophany-raksmey.com`). We provide step-by-step documentation to help you connect your own domain purchased from Godaddy, Namecheap, or other registrars.",
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 px-6 lg:px-8 bg-background">
      <div className="max-w-4xl mx-auto space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold font-playfair tracking-tight text-foreground">
            Frequently Asked <span className="text-gradient-gold">Questions</span>
          </h2>
          <p className="text-muted-foreground font-light max-w-lg mx-auto">
            Find answers to common questions about templates, customization, payment QRs, and publishing.
          </p>
        </div>

        <div className="w-full border-t border-border divide-y divide-border">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className="py-4">
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex justify-between items-center text-left font-semibold font-playfair hover:text-amber-600 transition py-4 text-base md:text-lg focus:outline-none"
                >
                  <span>{faq.question}</span>
                  {isOpen ? (
                    <ChevronUp className="h-5 w-5 text-amber-650 shrink-0" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-muted-foreground shrink-0" />
                  )}
                </button>
                <div
                  className={cn(
                    "overflow-hidden transition-all duration-300 ease-in-out",
                    isOpen ? "max-h-40 opacity-100 mt-2" : "max-h-0 opacity-0"
                  )}
                >
                  <p className="text-muted-foreground font-light leading-relaxed text-sm md:text-base pb-4">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
export default FAQSection;
