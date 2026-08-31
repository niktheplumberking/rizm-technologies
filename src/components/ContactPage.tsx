import React, { useState } from 'react';
import { ArrowLeft, Mail, MapPin, Globe, Send, CheckCircle2, Phone, Clock } from 'lucide-react';
import { RizmMark } from './RizmLogo';
import { LiquidButton } from './ui/liquid-glass-button';

interface ContactPageProps {
  onBackToHome: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({ onBackToHome }) => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: 'Enterprise AI & Workflow Automation',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  return (
    <div className="relative flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-12 z-10 max-w-5xl mx-auto w-full">
      {/* Background glow */}
      <div
        className="w-[600px] max-w-[90vw] h-[400px] opacity-60 bg-[#141B3A] blur-[120px] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none -z-10"
        aria-hidden="true"
      />

      <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Column: Contact info & Brand overview */}
        <div className="lg:col-span-5 liquid-glass rounded-3xl p-6 sm:p-8 border border-[#F5F3EE]/10 shadow-2xl flex flex-col justify-between bg-[#0B1026]/80">
          <div>
            {/* Header lockup */}
            <div className="flex items-center gap-3 mb-6">
              <RizmMark size={28} />
              <span
                className="text-xs font-mono tracking-[0.2em] uppercase text-[#8B5CF6]"
                style={{ fontFamily: "'Geist Mono', monospace" }}
              >
                RIZM · تواصل معنا
              </span>
            </div>

            <h2
              className="text-2xl sm:text-3xl font-bold text-[#F5F3EE] tracking-tight mb-3"
              style={{ fontFamily: "'Geist', 'Geist Sans', -apple-system, sans-serif" }}
            >
              Let's Build Something Exceptional
            </h2>

            <p className="text-[#F5F3EE]/70 text-sm leading-relaxed mb-6">
              Reach out to explore how Rizm transforms mission-critical business processes through tailored enterprise software, agentic AI, and high-performance infrastructure.
            </p>

            {/* Quick Contact Points */}
            <div className="space-y-3 mb-6">
              <div className="p-3.5 rounded-2xl bg-[#141B3A]/60 border border-[#F5F3EE]/10 flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-[#8B5CF6]" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase text-[#F5F3EE]/50">Direct Inquiries</div>
                  <div className="text-xs font-mono font-medium text-[#F5F3EE]">contact@rizm.sa</div>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#141B3A]/60 border border-[#F5F3EE]/10 flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-[#8B5CF6]" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase text-[#F5F3EE]/50">Headquarters</div>
                  <div className="text-xs font-medium text-[#F5F3EE]">Riyadh, Kingdom of Saudi Arabia</div>
                </div>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#141B3A]/60 border border-[#F5F3EE]/10 flex items-center gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4 text-[#8B5CF6]" />
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase text-[#F5F3EE]/50">Working Hours</div>
                  <div className="text-xs font-medium text-[#F5F3EE]">Sun – Thu: 9:00 AM – 6:00 PM (AST)</div>
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onBackToHome}
            className="flex items-center gap-2 text-xs font-medium text-[#F5F3EE]/70 hover:text-white transition-colors cursor-pointer pt-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Home</span>
          </button>
        </div>

        {/* Right Column: Interactive Contact Form */}
        <div className="lg:col-span-7 liquid-glass rounded-3xl p-6 sm:p-8 border border-[#F5F3EE]/10 shadow-2xl flex flex-col justify-center bg-[#0B1026]/80">
          {formSubmitted ? (
            <div className="flex flex-col items-center justify-center text-center py-10">
              <div className="w-14 h-14 rounded-full bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 flex items-center justify-center mb-4 text-[#8B5CF6]">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-[#F5F3EE] mb-2">Message Transmitted</h3>
              <p className="text-[#F5F3EE]/70 text-sm max-w-sm mb-6">
                Thank you for getting in touch. Our enterprise solutions team will review your inquiry and follow up within 24 business hours.
              </p>
              <LiquidButton
                variant="active"
                size="sm"
                onClick={() => setFormSubmitted(false)}
              >
                Send Another Message
              </LiquidButton>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#F5F3EE]/60 mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Sarah Al-Otaibi"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#141B3A]/80 border border-[#F5F3EE]/15 text-sm text-[#F5F3EE] placeholder-[#F5F3EE]/30 focus:outline-none focus:border-[#8B5CF6] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#F5F3EE]/60 mb-1.5">
                    Work Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="sarah@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#141B3A]/80 border border-[#F5F3EE]/15 text-sm text-[#F5F3EE] placeholder-[#F5F3EE]/30 focus:outline-none focus:border-[#8B5CF6] transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#F5F3EE]/60 mb-1.5">
                    Organization / Company
                  </label>
                  <input
                    type="text"
                    placeholder="Acme Corp"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#141B3A]/80 border border-[#F5F3EE]/15 text-sm text-[#F5F3EE] placeholder-[#F5F3EE]/30 focus:outline-none focus:border-[#8B5CF6] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-mono uppercase text-[#F5F3EE]/60 mb-1.5">
                    Area of Interest
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#141B3A]/80 border border-[#F5F3EE]/15 text-sm text-[#F5F3EE] focus:outline-none focus:border-[#8B5CF6] transition-colors cursor-pointer"
                  >
                    <option value="Enterprise AI & Automation">AI & Workflow Automation</option>
                    <option value="Custom Enterprise Software">Custom Software Engineering</option>
                    <option value="Sovereign GPU Infrastructure">Sovereign Cloud / Infrastructure</option>
                    <option value="Strategic Advisory">Strategic Technology Advisory</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase text-[#F5F3EE]/60 mb-1.5">
                  Project Details
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Tell us about the business process, challenge, or initiative you want to automate or build..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#141B3A]/80 border border-[#F5F3EE]/15 text-sm text-[#F5F3EE] placeholder-[#F5F3EE]/30 focus:outline-none focus:border-[#8B5CF6] transition-colors resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 px-6 rounded-full bg-[#8B5CF6] hover:bg-[#7C3AED] text-white font-medium text-sm flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(139,92,246,0.4)] transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Inquiry</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
