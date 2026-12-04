'use client';

import { useEffect, useState, FormEvent } from 'react';
import { Turnstile } from '@marsidev/react-turnstile';
import CustomButton from '../ui/CustomButton';

/**
 * Contact form protected by Cloudflare Turnstile and backed by /api/contact.
 */
export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [token, setToken] = useState<string | null>(null);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const readTheme = () =>
      document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
    setTheme(readTheme());

    const onThemeChange = (event: Event) => {
      const customEvent = event as CustomEvent<'dark' | 'light'>;
      setTheme(customEvent.detail === 'light' ? 'light' : 'dark');
    };
    window.addEventListener('theme-change', onThemeChange);
    return () => window.removeEventListener('theme-change', onThemeChange);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!token) {
      setStatus('error');
      setErrorMsg('Security verification is incomplete. Please wait a moment.');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    const formData = {
      name: (event.currentTarget.elements.namedItem('name') as HTMLInputElement).value,
      email: (event.currentTarget.elements.namedItem('email') as HTMLInputElement).value,
      subject: (event.currentTarget.elements.namedItem('subject') as HTMLInputElement).value,
      message: (event.currentTarget.elements.namedItem('message') as HTMLTextAreaElement).value,
      token: token,
    };

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const body = await response.json();
        throw new Error(body.message || 'Something went wrong');
      }

      setStatus('success');
      setToken(null);
    } catch (error: unknown) {
      setStatus('error');
      setErrorMsg(
        error instanceof Error ? error.message : 'Something went wrong'
      );
      setToken(null);
    }
  }

  if (status === 'success') {
    return (
      <div className="py-8">
        <p className="font-display text-[length:var(--text-body)] font-semibold text-text-main">
          Message sent
        </p>
        <p className="text-[length:var(--text-body)] text-text-secondary mt-2">
          Thank you for reaching out. I will get back to you soon.
        </p>
      </div>
    );
  }

  const inputStyles =
    'w-full rounded-md border border-line-strong bg-background px-3.5 py-2.5 text-[length:var(--text-body)] text-text-main placeholder:text-text-secondary/70 transition-[border-color,box-shadow] duration-200 focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20';

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-name"
            className="block text-[length:var(--text-sm)] font-medium text-text-main"
          >
            Name
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Your name"
            required
            className={inputStyles}
          />
        </div>
        <div className="space-y-1.5">
          <label
            htmlFor="contact-email"
            className="block text-[length:var(--text-sm)] font-medium text-text-main"
          >
            Email
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            className={inputStyles}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-subject"
          className="block text-[length:var(--text-sm)] font-medium text-text-main"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          type="text"
          name="subject"
          placeholder="What is this regarding?"
          required
          className={inputStyles}
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-message"
          className="block text-[length:var(--text-sm)] font-medium text-text-main"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          placeholder="Tell me about your project or question..."
          rows={5}
          required
          className={inputStyles}
        />
      </div>

      <div className="pt-1">
        <Turnstile
          key={theme}
          siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
          onSuccess={(verifiedToken) => {
            setToken(verifiedToken);
            if (errorMsg === 'Security verification is incomplete. Please wait a moment.') {
              setErrorMsg('');
              setStatus('idle');
            }
          }}
          onExpire={() => setToken(null)}
          onError={() => {
            setStatus('error');
            setErrorMsg('Security challenge failed. Please reload the page.');
            setToken(null);
          }}
          options={{
            theme,
          }}
        />
      </div>

      {status === 'error' && (
        <p role="alert" className="text-[length:var(--text-sm)] text-destructive font-medium">
          {errorMsg}
        </p>
      )}

      <CustomButton
        type="submit"
        variant="primary"
        className="w-full"
        disabled={status === 'submitting' || !token}
      >
        {status === 'submitting' ? 'Sending...' : 'Send message'}
      </CustomButton>
    </form>
  );
}
