import { useState, type FormEvent } from 'react';
import { Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { Reveal } from './Reveal';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_ADDRESS = 'sde.akash27@gmail.com';

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedData, setSubmittedData] = useState<FormState | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (values: FormState): FormErrors => {
    const nextErrors: FormErrors = {};
    if (values.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (values.subject.trim().length < 3) {
      nextErrors.subject = 'Please provide a brief subject line.';
    }
    if (values.message.trim().length < 15) {
      nextErrors.message = 'Please include a message of at least 15 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedData(null);
      return;
    }

    setErrors({});
    setSubmittedData({ ...form });
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL_ADDRESS}`;
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-400">Contact</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-50 text-balance sm:text-4xl">
              Let&apos;s build something impactful together
            </h2>
            <p className="mt-3 text-base text-zinc-400">
              Open to full-stack engineering roles, AI systems collaboration, and technical
              discussions. Reach out directly or send a message below.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Direct Channels */}
          <Reveal delay={0.05} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-xl border border-zinc-800/90 bg-[#111114] p-6">
              <div className="space-y-6">
                <div>
                  <h3 className="font-display text-lg font-semibold text-zinc-50">
                    Direct Channels
                  </h3>
                  <p className="mt-1.5 text-sm text-zinc-400">
                    Prefer email or direct messaging? Connect through any of the channels below.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="rounded-lg border border-zinc-800 bg-[#09090B] p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-zinc-500">Email</span>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1 text-xs font-medium text-blue-400 transition-colors hover:text-blue-300"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                    <a
                      href={`mailto:${EMAIL_ADDRESS}`}
                      className="mt-1.5 flex items-center gap-2 text-sm font-medium text-zinc-100 transition-colors hover:text-blue-400 break-all"
                    >
                      <Mail className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
                      <span>{EMAIL_ADDRESS}</span>
                    </a>
                  </div>

                  <a
                    href="https://linkedin.com/in/akash-gautam-18933a3a3"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg border border-zinc-800 bg-[#09090B] p-4 transition-colors hover:border-zinc-700"
                  >
                    <div className="flex items-center gap-3">
                      <Linkedin className="h-4 w-4 text-blue-400" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-medium text-zinc-100">LinkedIn</p>
                        <p className="text-xs text-zinc-400">linkedin.com/in/akashgautam</p>
                      </div>
                    </div>
                    <span className="text-xs text-zinc-500">Connect</span>
                  </a>

                  <a
                    href="https://github.com/AkashGautam-27"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-lg border border-zinc-800 bg-[#09090B] p-4 transition-colors hover:border-zinc-700"
                  >
                    <div className="flex items-center gap-3">
                      <Github className="h-4 w-4 text-blue-400" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-medium text-zinc-100">GitHub</p>
                        <p className="text-xs text-zinc-400">github.com/akashgautam</p>
                      </div>
                    </div>
                    <span className="text-xs text-zinc-500">Repositories</span>
                  </a>
                </div>
              </div>

              <p className="mt-6 border-t border-zinc-800/80 pt-4 text-xs text-zinc-500">
                Typical response time: within 24 hours.
              </p>
            </div>
          </Reveal>

          {/* Validated Contact Form */}
          {/* <Reveal delay={0.1} className="lg:col-span-7">
            <form
              noValidate
              onSubmit={handleSubmit}
              className="rounded-xl border border-zinc-800/90 bg-[#111114] p-6 space-y-5"
            >
              {submittedData && (
                <div
                  role="status"
                  className="rounded-lg border border-blue-500/40 bg-blue-600/10 p-4 text-sm text-zinc-100"
                >
                  <p className="font-semibold text-blue-300">
                    Message validated and ready — thank you, {submittedData.name}.
                  </p>
                  <p className="mt-1 text-xs text-zinc-300">
                    Your inquiry regarding &ldquo;{submittedData.subject}&rdquo; has been logged.
                    You can also launch your mail client directly if preferred:
                  </p>
                  <a
                    href={`mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
                      submittedData.subject
                    )}&body=${encodeURIComponent(
                      `From: ${submittedData.name} (${submittedData.email})\n\n${submittedData.message}`
                    )}`}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-400 underline underline-offset-4 hover:text-blue-300"
                  >
                    <span>Send via Email Client</span>
                  </a>
                </div>
              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-300">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    aria-invalid={Boolean(errors.name)}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#09090B] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-blue-500 focus:outline-none"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-300">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#09090B] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-blue-500 focus:outline-none"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1.5 text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-medium text-zinc-300">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, subject: e.target.value }));
                    if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                  }}
                  aria-invalid={Boolean(errors.subject)}
                  placeholder="Full Stack Role / Project Collaboration"
                  className="mt-1.5 w-full rounded-lg border border-zinc-800 bg-[#09090B] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-blue-500 focus:outline-none"
                />
                {errors.subject && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-400">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => {
                    setForm((prev) => ({ ...prev, message: e.target.value }));
                    if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                  }}
                  aria-invalid={Boolean(errors.message)}
                  placeholder="Share details about the role, project scope, or timeline..."
                  className="mt-1.5 w-full resize-y rounded-lg border border-zinc-800 bg-[#09090B] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 transition-colors focus:border-blue-500 focus:outline-none"
                />
                {errors.message && (
                  <p role="alert" className="mt-1.5 text-xs text-rose-400">
                    {errors.message}
                  </p>
                )}
              </div>

              <div className="flex items-center justify-end pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-blue-500"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          </Reveal> */}
        </div>
      </div>
    </section>
  );
}
