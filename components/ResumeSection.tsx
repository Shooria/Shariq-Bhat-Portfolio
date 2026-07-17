import { FileText, Download } from "lucide-react";
import Reveal from "./Reveal";
import { contact } from "@/lib/data";

export default function ResumeSection() {
  return (
    <section id="resume" className="relative py-28 md:py-40 px-6 md:px-16 bg-stone/60">
      <div className="max-w-editorial mx-auto grid md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-6">
          <Reveal>
            <p className="eyebrow mb-6">Resume</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="font-display text-3xl md:text-5xl text-charcoal mb-8 text-balance">
              The full record, one document away.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-body text-charcoal/70 leading-relaxed max-w-md mb-10">
              Every role, certification and result referenced on this page,
              laid out in full — including the CPD-accredited Diploma in
              Hospitality Management underway alongside his commercial work.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="flex flex-wrap gap-5">
              <a
                href={contact.resumeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 eyebrow border border-charcoal/30 px-7 py-4 hover:bg-charcoal hover:text-ivory transition-colors duration-400"
              >
                <FileText size={16} strokeWidth={1.5} />
                View Resume
              </a>
              <a
                href={contact.resumeHref}
                download
                className="inline-flex items-center gap-3 eyebrow text-champagne hover:text-charcoal transition-colors duration-300"
              >
                <Download size={16} strokeWidth={1.5} />
                Download PDF
              </a>
            </div>
          </Reveal>
        </div>

        <div className="md:col-span-6">
          <Reveal delay={0.1}>
            <div className="relative aspect-[8.5/11] max-w-sm mx-auto border hairline shadow-[0_30px_60px_-30px_rgba(40,36,31,0.25)] bg-white">
              <iframe
                src={`${contact.resumeHref}#toolbar=0&navpanes=0`}
                title="Resume preview"
                className="w-full h-full"
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
