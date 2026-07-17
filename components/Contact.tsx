import { Mail, Phone, Linkedin } from "lucide-react";
import Reveal from "./Reveal";
import { contact } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="relative py-28 md:py-40 px-6 md:px-16">
      <div className="max-w-editorial mx-auto">
        <Reveal>
          <p className="eyebrow mb-6">Contact</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="font-display text-3xl md:text-5xl text-charcoal mb-16 md:mb-20 max-w-2xl text-balance">
            A conversation is the best next step.
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-10 md:gap-8">
          <Reveal delay={0.1}>
            <a
              href={`mailto:${contact.email}`}
              className="group flex flex-col gap-4 border-t hairline pt-6 hover:border-champagne transition-colors duration-300"
            >
              <Mail size={20} strokeWidth={1.5} className="text-champagne" />
              <span className="eyebrow text-charcoal/50">Email</span>
              <span className="font-body text-charcoal/80 group-hover:text-champagne transition-colors duration-300 break-all">
                {contact.email}
              </span>
            </a>
          </Reveal>

          <Reveal delay={0.16}>
            <a
              href={`tel:${contact.phone.replace(/\s+/g, "")}`}
              className="group flex flex-col gap-4 border-t hairline pt-6 hover:border-champagne transition-colors duration-300"
            >
              <Phone size={20} strokeWidth={1.5} className="text-champagne" />
              <span className="eyebrow text-charcoal/50">Phone</span>
              <span className="font-body text-charcoal/80 group-hover:text-champagne transition-colors duration-300">
                {contact.phone}
              </span>
            </a>
          </Reveal>

          <Reveal delay={0.22}>
            <a
              href={contact.linkedinHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col gap-4 border-t hairline pt-6 hover:border-champagne transition-colors duration-300"
            >
              <Linkedin size={20} strokeWidth={1.5} className="text-champagne" />
              <span className="eyebrow text-charcoal/50">LinkedIn</span>
              <span className="font-body text-charcoal/80 group-hover:text-champagne transition-colors duration-300">
                {contact.linkedinLabel}
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
