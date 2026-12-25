'use client';

import { useEffect, useState, FormEvent } from 'react';
import { Turnstile } from '@marsidev/react-turnstile';
import CustomButton from '../ui/CustomButton';

/**
 * Contact form protected by Cloudflare Turnstile and backed by /api/contact.
 * Uses CSS :user-invalid to show field validation errors only after user interaction.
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
      setErrorMsg('Wait for security verification to complete before sending.');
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
        throw new Error(body.message || 'Unable to send message');
      }

      setStatus('success');
      setToken(null);
    } catch (error: unknown) {
      setStatus('error');
      setErrorMsg(
        error instanceof Error ? error.message : 'Unable to send message'
      );
      setToken(null);
    }
  }

  if (status === 'success') {
    return (
      <div className="py-6" role="status">
        <p className="font-display text-[length:var(--text-body)] font-semibold text-text-main">
          Message sent
        </p>
        <p className="text-[length:var(--text-body)] text-text-secondary mt-2">
          Thank you for reaching out. I will reply soon.
        </p>
      </div>
    );
  }

  const inputStyles =
    'field-input w-full rounded-md border border-line-strong bg-surface px-3.5 py-2.5 text-[length:var(--text-body)] text-text-main placeholder:text-text-secondary/60 transition-[border-color,box-shadow] duration-200 focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20';

  return (
    <form onSubmit={handleSubmit} className="space-y-5 max-w-xl">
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
            required
            className={inputStyles}
          />
          <p className="field-error text-[length:var(--text-sm)] text-destructive">
            Enter your name.
          </p>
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
          <p className="field-error text-[length:var(--text-sm)] text-destructive">
            Enter a valid email address.
          </p>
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
          required
          className={inputStyles}
        />
        <p className="field-error text-[length:var(--text-sm)] text-destructive">
          Enter a subject.
        </p>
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
          rows={5}
          required
          className={inputStyles}
        />
        <p className="field-error text-[length:var(--text-sm)] text-destructive">
          Enter a message.
        </p>
      </div>

      <div className="pt-1">
        <Turnstile
          key={theme}
          siteKey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY!}
          onSuccess={(verifiedToken) => {
            setToken(verifiedToken);
            if (errorMsg === 'Wait for security verification to complete before sending.') {
              setErrorMsg('');
              setStatus('idle');
            }
          }}
          onExpire={() => setToken(null)}
          onError={() => {
            setStatus('error');
            setErrorMsg('Security verification failed. Reload the page and try again.');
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
        disabled={status === 'submitting' || !token}
      >
        {status === 'submitting' ? 'Sending...' : 'Send message'}
      </CustomButton>
    </form>
  );
}
