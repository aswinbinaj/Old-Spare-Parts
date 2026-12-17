'use client';

import { useState } from 'react';

interface NewsletterFormProps {
  variant?: 'footer' | 'banner';
}

export function NewsletterForm({ variant = 'footer' }: NewsletterFormProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
    }
  };

  if (subscribed) {
    return (
      <p className="text-xs font-semibold text-emerald-400 py-2">
        ✓ Thank you for subscribing to Eluvathingal Spare Parts!
      </p>
    );
  }

  if (variant === 'banner') {
    return (
      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email..."
          className="w-full rounded-lg border-0 bg-white/10 px-4 py-3 text-xs text-white placeholder-red-200 backdrop-blur-md focus:bg-white focus:text-slate-900 focus:placeholder-slate-400 focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-lg bg-white px-5 py-3 text-xs font-black uppercase tracking-wider text-red-700 shadow-md hover:bg-red-50 transition-colors shrink-0"
        >
          Subscribe
        </button>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter email..."
        className="w-full min-w-0 rounded-lg border border-slate-700 bg-slate-900 px-3 py-2 text-xs text-white placeholder-slate-300 focus:border-red-600 focus:outline-none"
      />
      <button
        type="submit"
        className="rounded-lg bg-red-600 px-3.5 py-2 text-xs font-bold text-white shadow-xs hover:bg-red-700 transition-colors shrink-0"
      >
        Join
      </button>
    </form>
  );
}
