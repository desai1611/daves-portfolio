import React, { useRef } from 'react';
import { testimonials } from '../data/testimonials';
import { scrollToTarget } from '../lib/motion';
import useReveal from '../lib/useReveal';
import SectionHeader from './SectionHeader';

// For business owners: what I can build for them, each backed by work they can see
const services = [
  {
    title: 'Business websites',
    body: 'A fast, mobile-friendly site that shows up on Google, with an admin area so you can update prices, photos and offers yourself.',
    proof: 'Like xshairbeauty.nz',
  },
  {
    title: 'Bookings & enquiries',
    body: 'Online booking connected to the tools you already use (like Fresha), plus WhatsApp, call buttons and one inbox for every enquiry.',
    proof: 'Fresha booking · enquiry inbox',
  },
  {
    title: 'Dashboards & automation',
    body: 'Internal tools that replace spreadsheets and repetitive admin: imports, reports, PDFs and emails, done in a click.',
    proof: 'Like the Service Recognition System',
  },
];

const Services = () => {
  const root = useRef(null);
  useReveal(root);

  return (
    <section id="services" ref={root} className="relative px-6 md:px-10 py-28 md:py-40">
      <div className="max-w-7xl mx-auto">
        <SectionHeader number="04" label="Work with me" title="Need something built?">
          I work with small businesses in Auckland and remotely. You deal with me directly, from the first conversation to
          launch and after.
        </SectionHeader>

        <div className="grid md:grid-cols-3 border-t border-ink/10">
          {services.map((s, i) => (
            <div key={s.title} data-reveal={i * 0.06} className="py-8 md:pr-8 md:[&:not(:first-child)]:pl-8 border-b md:border-b-0 md:[&:not(:last-child)]:border-r border-ink/10">
              <p className="font-mono text-xs text-gold">0{i + 1}</p>
              <h3 className="font-serif text-2xl mt-3">{s.title}</h3>
              <p className="mt-3 text-ink/65 leading-relaxed">{s.body}</p>
              <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.16em] text-ink/45">{s.proof}</p>
            </div>
          ))}
        </div>

        {testimonials.length > 0 && (
          <div className="mt-20 grid md:grid-cols-2 gap-10">
            {testimonials.map((t) => (
              <figure key={t.name} data-reveal className="border-l-2 border-gold pl-6">
                <blockquote className="font-serif font-light text-2xl leading-snug">“{t.quote}”</blockquote>
                <figcaption className="mt-4 text-sm text-ink/60">{t.name} · {t.role}</figcaption>
              </figure>
            ))}
          </div>
        )}

        <div data-reveal className="mt-14">
          <a
            href="#contact"
            onClick={(e) => { e.preventDefault(); scrollToTarget('#contact'); }}
            className="inline-block px-6 py-3 rounded-full bg-gold text-night text-sm font-medium hover:bg-white transition-colors"
          >
            Tell me about your project
          </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
