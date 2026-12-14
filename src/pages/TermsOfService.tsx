import { usePageContent } from '../lib/content';
import { ArrowRight, FileText, HeartHandshake, AlertCircle, Ban } from 'lucide-react';
import { Link } from '../router';
import SEO from '../components/SEO';
import ScrollReveal from '../components/ScrollReveal';

function BotanicalDivider() {
  return (
    <div className="botanical-divider mt-0 mb-8 lg:mb-10" aria-hidden="true">
      <span className="opacity-60 text-sage text-lg">✦</span>
    </div>
  );
}

export default function TermsOfService() {
  const { copy } = usePageContent('TermsOfService');

  return (
    <div className="pt-24 overflow-x-hidden" style={{ background: '#FAF8F3' }}>
      <SEO
        title="Terms of Service | Nutrition with Teagan"
        description="Please review our terms of service before booking clinical consultations or standalone wellness programs. Clarification of client-practitioner roles, booking guidelines, and cancellation terms."
        keywords="terms of service, cancellation policy, nutrition booking terms, client practitioner agreement"
      />
      {/* Header */}
      <section className="py-16 px-6 text-center relative overflow-hidden bg-gradient-warm">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] rounded-full opacity-15" style={{ background: 'radial-gradient(ellipse, #A999C2 0%, transparent 70%)' }} />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <p className="section-tag">{copy("Section 1 p 1")}</p>
          <h1 className="section-title mb-5">
            {copy("Section 1 h1 2")}<br />
            <em className="not-italic text-sage">{copy("Section 1 em 3")}</em>
          </h1>
          <p className="section-subtitle">
            {copy("Section 1 p 4")}
          </p>
        </div>
      </section>

      <BotanicalDivider />

      {/* Main Content */}
      <section className="pb-24 px-6">
        <div className="max-w-4xl mx-auto space-y-12">
          {/* Medical Disclaimer Alert */}
          <ScrollReveal>
            <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-card hover:shadow-card-hover transition-all duration-500 border-2 border-lilac-dark/40" style={{ background: 'rgba(169, 153, 194, 0.05)' }}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-lilac/20 flex items-center justify-center">
                  <AlertCircle className="text-lilac-dark" size={24} />
                </div>
                <h2 className="font-playfair text-2xl font-bold text-text-heading">{copy("Section 2 h2 1")}</h2>
              </div>
              <p className="font-montserrat text-sm text-text-secondary leading-relaxed mb-4 font-semibold">
                {copy("Section 2 p 2")}
              </p>
              <p className="font-montserrat text-sm text-text-secondary leading-relaxed">
                {copy("Section 2 p 3")}
              </p>
            </div>
          </ScrollReveal>

          {/* Section 1: Bookings */}
          <ScrollReveal>
            <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-card hover:shadow-card-hover transition-all duration-500 border border-sage/10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-sage/10 flex items-center justify-center">
                  <HeartHandshake className="text-sage" size={24} />
                </div>
                <h2 className="font-playfair text-2xl font-bold text-text-heading">{copy("Section 2 h2 4")}</h2>
              </div>
              <p className="font-montserrat text-sm text-text-secondary leading-relaxed mb-4">
                {copy("Section 2 p 5")}
              </p>
              <ul className="space-y-3 mb-6">
                {[
                  copy("Details Text 24"),
                  copy("Details Text 25"),
                  copy("Details Text 26"),
                ].map((item, idx) => (
                  <li key={idx} className="flex gap-3 items-start">
                    <div className="w-1.5 h-1.5 rounded-full bg-sage flex-shrink-0 mt-2" />
                    <span className="font-montserrat text-sm text-text-secondary leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          {/* Section 2: Cancellations */}
          <ScrollReveal>
            <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-card hover:shadow-card-hover transition-all duration-500 border border-sage/10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-red-100 flex items-center justify-center">
                  <Ban className="text-red-500" size={24} />
                </div>
                <h2 className="font-playfair text-2xl font-bold text-text-heading">{copy("Section 2 h2 6")}</h2>
              </div>
              <p className="font-montserrat text-sm text-text-secondary leading-relaxed mb-4">
                {copy("Section 2 p 7")}
              </p>
              <div className="bg-gradient-cream rounded-2xl p-6 border border-sage/15 space-y-4">
                <div>
                  <h4 className="font-montserrat text-sm font-bold text-text-heading mb-1">{copy("Section 2 h4 8")}</h4>
                  <p className="font-montserrat text-xs text-text-secondary leading-relaxed">
                    {copy("Section 2 p 9")}
                  </p>
                </div>
                <div>
                  <h4 className="font-montserrat text-sm font-bold text-text-heading mb-1">{copy("Section 2 h4 10")}</h4>
                  <p className="font-montserrat text-xs text-text-secondary leading-relaxed">
                    {copy("Section 2 p 11")}
                  </p>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Section 3: Intellectual Property */}
          <ScrollReveal>
            <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-card hover:shadow-card-hover transition-all duration-500 border border-sage/10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-yellow-mellow-light flex items-center justify-center">
                  <FileText className="text-yellow-mellow-dark" size={24} />
                </div>
                <h2 className="font-playfair text-2xl font-bold text-text-heading">{copy("Section 2 h2 12")}</h2>
              </div>
              <p className="font-montserrat text-sm text-text-secondary leading-relaxed mb-4">
                {copy("Section 2 p 13")}
              </p>
              <p className="font-montserrat text-sm text-text-secondary leading-relaxed">
                {copy("Section 2 p 14")}
              </p>
            </div>
          </ScrollReveal>

          {/* Governing Law Card */}
          <ScrollReveal>
            <div className="bg-white rounded-3xl p-8 lg:p-10 shadow-card hover:shadow-card-hover transition-all duration-500 border border-sage/10">
              <h2 className="font-playfair text-2xl font-bold text-text-heading mb-4">{copy("Section 2 h2 15")}</h2>
              <p className="font-montserrat text-sm text-text-secondary leading-relaxed">
                {copy("Section 2 p 16")}
              </p>
            </div>
          </ScrollReveal>

          {/* Accept CTA */}
          <ScrollReveal>
            <div className="bg-gradient-sage text-white rounded-3xl p-8 lg:p-10 text-center relative overflow-hidden shadow-luxury">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full pointer-events-none translate-x-10 -translate-y-10" />
              <h3 className="font-playfair text-2xl md:text-3xl font-medium mb-4">{copy("Section 2 h3 17")}</h3>
              <p className="font-montserrat text-sm text-white/80 leading-relaxed max-w-xl mx-auto mb-8">
                {copy("Section 2 p 18")}
              </p>
              <Link to="/booking" className="inline-flex items-center gap-2 bg-white text-text-heading font-montserrat text-xs font-bold tracking-[0.15em] uppercase px-8 py-4 rounded-full transition-all duration-300 hover:shadow-luxury hover:-translate-y-0.5">
                {copy("Section 2 Link 19")} <ArrowRight size={15} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
