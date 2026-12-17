import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { servicesData } from '../data/services';

// Optional external form endpoint override (defaults to /api/contact on Vercel & Netlify)
const FORM_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || '/api/contact';

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  subject: z.string().trim().min(2, 'Please enter a subject.'),
  message: z.string().trim().min(10, 'Message must be at least 10 characters.'),
  _gotcha: z.string().optional(),
});

export default function Contact() {
  const { site: siteConfig } = usePortfolio();
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const serviceSlug = searchParams.get('service');
  const matchedService = servicesData.find((s) => s.slug === serviceSlug);
  const initialSubject = matchedService ? `Inquiry: ${matchedService.title}` : '';

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: initialSubject,
      message: '',
      _gotcha: '',
    },
  });

  useEffect(() => {
    if (matchedService) {
      setValue('subject', `Inquiry: ${matchedService.title}`);
    }
  }, [matchedService, setValue]);

  const onSubmit = async (data) => {
    if (data._gotcha) return; // Honeypot triggered

    setStatus('sending');
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          subject: data.subject,
          message: data.message,
          _gotcha: data._gotcha,
        }),
      });
      if (!res.ok) throw new Error('Submission failed');
      setStatus('success');
      reset();
    } catch {
      setStatus('error');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className="glass-card p-7 sm:p-10"
    >
      <div className="mb-8">
        <span className="section-mono-label block mb-2">// send a message</span>
        <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-[var(--sec-text)] mb-2">
          Start a <span className="text-gradient">Conversation</span>
        </h2>
        <p className="text-sm sm:text-base text-[var(--sec-muted)]">
          Have a project or software engineering role in mind? Reach out below or email{' '}
          <a
            href={`mailto:${siteConfig.email}`}
            className="text-[#0891B2] underline underline-offset-4 font-medium whitespace-nowrap"
          >
            {siteConfig.email}
          </a>
          .
        </p>
      </div>

      {status === 'success' ? (
        <div className="py-10 text-center space-y-3">
          <CheckCircle2 className="w-12 h-12 text-[#0891B2] mx-auto" aria-hidden="true" />
          <h3 className="text-2xl font-bold text-[var(--sec-text)]">Message Sent!</h3>
          <p className="text-sm text-[var(--sec-muted)]">
            Thanks for reaching out. Your message has been sent directly to my inbox.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setStatus('idle')}
              className="px-6 py-2.5 text-xs uppercase tracking-wider btn-outline cursor-pointer"
            >
              Send Another Message
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
          {/* Hidden Honeypot */}
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="hidden"
            {...register('_gotcha')}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="contact-name" className="block font-mono-code text-xs uppercase tracking-wider text-[var(--sec-muted)] mb-2">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                placeholder="Abhishek Kumar"
                {...register('name')}
                className="w-full px-4 py-3.5 rounded-xl bg-transparent border border-[var(--sec-border)] text-[var(--sec-text)] placeholder:text-[var(--sec-muted)]/60 focus:outline-none focus:border-[#22D3EE]"
              />
              {errors.name && (
                <p role="alert" className="mt-1.5 text-xs text-rose-500 font-medium flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" /> {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-email" className="block font-mono-code text-xs uppercase tracking-wider text-[var(--sec-muted)] mb-2">
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                placeholder="you@example.com"
                {...register('email')}
                className="w-full px-4 py-3.5 rounded-xl bg-transparent border border-[var(--sec-border)] text-[var(--sec-text)] placeholder:text-[var(--sec-muted)]/60 focus:outline-none focus:border-[#22D3EE]"
              />
              {errors.email && (
                <p role="alert" className="mt-1.5 text-xs text-rose-500 font-medium flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" /> {errors.email.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <label htmlFor="contact-subject" className="block font-mono-code text-xs uppercase tracking-wider text-[var(--sec-muted)] mb-2">
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              placeholder="Project inquiry or SDE role"
              {...register('subject')}
              className="w-full px-4 py-3.5 rounded-xl bg-transparent border border-[var(--sec-border)] text-[var(--sec-text)] placeholder:text-[var(--sec-muted)]/60 focus:outline-none focus:border-[#22D3EE]"
            />
            {errors.subject && (
              <p role="alert" className="mt-1.5 text-xs text-rose-500 font-medium flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" /> {errors.subject.message}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="contact-message" className="block font-mono-code text-xs uppercase tracking-wider text-[var(--sec-muted)] mb-2">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              placeholder="Tell me about your project, timeline, or role..."
              {...register('message')}
              className="w-full px-4 py-3.5 rounded-xl bg-transparent border border-[var(--sec-border)] text-[var(--sec-text)] placeholder:text-[var(--sec-muted)]/60 focus:outline-none focus:border-[#22D3EE] resize-none"
            />
            {errors.message && (
              <p role="alert" className="mt-1.5 text-xs text-rose-500 font-medium flex items-center gap-1">
                <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" /> {errors.message.message}
              </p>
            )}
          </div>

          {status === 'error' && (
            <div role="alert" className="p-4 rounded-xl border border-rose-500/40 bg-rose-500/10 text-sm text-[var(--sec-text)]">
              Something went wrong sending your message. Please email me directly at{' '}
              <a href={`mailto:${siteConfig.email}`} className="font-bold underline text-[#0891B2]">
                {siteConfig.email}
              </a>
              .
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting || status === 'sending'}
            className="inline-flex items-center gap-2.5 px-8 py-3.5 text-sm sm:text-base btn-gradient cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {status === 'sending' ? (
              <>
                Sending... <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
              </>
            ) : (
              <>
                Send Message <Send className="w-4 h-4" aria-hidden="true" />
              </>
            )}
          </button>
        </form>
      )}
    </motion.div>
  );
}
