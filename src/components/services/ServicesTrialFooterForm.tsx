'use client';

import React, { useEffect, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Loader2 } from 'lucide-react';

type ServiceOptionValue =
  | 'seo'
  | 'ppc'
  | 'meta-ads'
  | 'social-media'
  | 'web-development'
  | 'other';

function inferServiceFromPath(pathname: string): ServiceOptionValue {
  if (pathname.includes('/services/seo')) return 'seo';
  if (pathname.includes('/services/ppc')) return 'ppc';
  if (pathname.includes('/services/social-media')) return 'social-media';
  if (pathname.includes('/services/web-development')) return 'web-development';
  return 'other';
}

export function ServicesTrialFooterForm({ pathname }: { pathname: string }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [serviceRequired, setServiceRequired] = useState<ServiceOptionValue>(() =>
    inferServiceFromPath(pathname)
  );
  const [strategy, setStrategy] = useState('');
  const [renderTime] = useState<number>(() => Date.now());
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    setServiceRequired(inferServiceFromPath(pathname));
  }, [pathname]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (fullName.trim().length < 2) {
      setErrorMsg('Please enter your name.');
      setStatus('error');
      return;
    }
    if (!email.includes('@')) {
      setErrorMsg('Please enter a valid email address.');
      setStatus('error');
      return;
    }
    if (strategy.trim().length < 3) {
      setErrorMsg('Please share a short strategy or goal.');
      setStatus('error');
      return;
    }

    setStatus('submitting');
    const trimmedStrategy = strategy.trim();
    const projectDetails =
      trimmedStrategy.length >= 15
        ? trimmedStrategy
        : `7-Day Free Trial Strategy Goal: ${trimmedStrategy}`;

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: fullName.trim(),
          email: email.trim(),
          serviceRequired,
          projectDetails,
          formRenderTime: renderTime,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || (!data.ok && !data.success)) {
        setErrorMsg(data.message || 'Unable to submit right now. Please try again.');
        setStatus('error');
        return;
      }
      setStatus('success');
      setFullName('');
      setEmail('');
      setStrategy('');
    } catch {
      setErrorMsg('Network error. Please try again.');
      setStatus('error');
    }
  };

  return (
    <div className="pb-12 border-b border-black/10">
      <div className="rounded-3xl bg-[#0B0B0B] text-white p-6 sm:p-8 lg:p-10 border border-black/15 shadow-[0_18px_48px_rgba(0,0,0,0.12)]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2 h-2 bg-[#C8FF32]" aria-hidden="true" />
              <span className="text-[11px] font-grotesk uppercase tracking-[0.2em] text-[#C8FF32] font-bold">
                7 DAYS FREE TRIAL
              </span>
            </div>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight leading-[1.12] mb-3">
              We make your brand grow more.
            </h2>
            <p className="font-sans text-xs sm:text-sm text-[#A1A1A1] leading-relaxed">
              Share your name, email, service, and strategy goal below to kick off your 7-day free trial with our team.
            </p>
          </div>

          {/* Right Compact Form */}
          <div className="lg:col-span-7">
            {status === 'success' ? (
              <div className="rounded-2xl bg-[#141414] border border-[#C8FF32]/40 p-6 flex items-start gap-3.5">
                <CheckCircle2 className="w-5 h-5 text-[#C8FF32] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-display font-bold text-base text-white">
                    Your 7-day free trial request is in!
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A1A1A1] mt-1">
                    Our Mohali studio team will review your strategy goal and reach out shortly.
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="svc-trial-name" className="block text-[11px] font-sans font-semibold text-[#D4D4D8] mb-1.5">
                      Name
                    </label>
                    <input
                      id="svc-trial-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl bg-[#141414] border border-white/15 focus:border-[#C8FF32] px-3.5 py-2.5 text-sm text-white placeholder:text-[#71717A] outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="svc-trial-email" className="block text-[11px] font-sans font-semibold text-[#D4D4D8] mb-1.5">
                      Email
                    </label>
                    <input
                      id="svc-trial-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full rounded-xl bg-[#141414] border border-white/15 focus:border-[#C8FF32] px-3.5 py-2.5 text-sm text-white placeholder:text-[#71717A] outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="svc-trial-service" className="block text-[11px] font-sans font-semibold text-[#D4D4D8] mb-1.5">
                      Services
                    </label>
                    <select
                      id="svc-trial-service"
                      value={serviceRequired}
                      onChange={(e) => setServiceRequired(e.target.value as ServiceOptionValue)}
                      className="w-full rounded-xl bg-[#141414] border border-white/15 focus:border-[#C8FF32] px-3.5 py-2.5 text-sm text-white outline-none transition-colors"
                    >
                      <option value="seo">Search Engine Optimization (SEO)</option>
                      <option value="ppc">Performance Marketing (Google Ads)</option>
                      <option value="meta-ads">Meta &amp; Social Ads</option>
                      <option value="social-media">Social Media Marketing</option>
                      <option value="web-development">Website Design &amp; Development</option>
                      <option value="other">Email / Automation / 360° Growth</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="svc-trial-strategy" className="block text-[11px] font-sans font-semibold text-[#D4D4D8] mb-1.5">
                      Strategy
                    </label>
                    <input
                      id="svc-trial-strategy"
                      type="text"
                      required
                      value={strategy}
                      onChange={(e) => setStrategy(e.target.value)}
                      placeholder="Your main growth goal or strategy..."
                      className="w-full rounded-xl bg-[#141414] border border-white/15 focus:border-[#C8FF32] px-3.5 py-2.5 text-sm text-white placeholder:text-[#71717A] outline-none transition-colors"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <p className="text-xs font-sans text-rose-400">{errorMsg}</p>
                )}

                <div className="pt-1 flex justify-end">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#C8FF32] hover:bg-[#D8FF65] disabled:opacity-60 text-[#050505] font-sans font-semibold text-sm transition-all cursor-pointer"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Starting Trial...</span>
                      </>
                    ) : (
                      <>
                        <span>Start Your 7 Days Free Trial</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
