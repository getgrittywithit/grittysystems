'use client';

import { useState } from 'react';
import { App } from '@/types';

interface EarlyAccessFormProps {
  app: App;
  accentColor?: string;
}

export default function EarlyAccessForm({ app, accentColor = 'teal' }: EarlyAccessFormProps) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          source: `early-access-${app.id}`,
          productInterest: app.name,
        }),
      });

      if (response.ok) {
        setStatus('success');
        setMessage(`You're on the list for ${app.name}! We'll notify you when it's ready.`);
        setEmail('');
      } else {
        throw new Error('Failed to subscribe');
      }
    } catch {
      setStatus('error');
      setMessage('Something went wrong. Please try again.');
    }
  };

  const colorClasses: Record<string, { button: string; focus: string }> = {
    teal: { button: 'bg-teal-600 hover:bg-teal-700', focus: 'focus:ring-teal-500' },
    blue: { button: 'bg-blue-600 hover:bg-blue-700', focus: 'focus:ring-blue-500' },
    amber: { button: 'bg-amber-600 hover:bg-amber-700', focus: 'focus:ring-amber-500' },
    emerald: { button: 'bg-emerald-600 hover:bg-emerald-700', focus: 'focus:ring-emerald-500' },
    purple: { button: 'bg-purple-600 hover:bg-purple-700', focus: 'focus:ring-purple-500' },
    rose: { button: 'bg-rose-600 hover:bg-rose-700', focus: 'focus:ring-rose-500' },
  };

  const colors = colorClasses[accentColor] || colorClasses.teal;

  if (status === 'success') {
    return (
      <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
        <div className="text-green-600 text-lg mb-1">You're on the list!</div>
        <p className="text-green-700 text-sm">{message}</p>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-lg p-6">
      <h4 className="font-semibold text-slate-900 mb-2">Get Early Access</h4>
      <p className="text-sm text-slate-600 mb-4">
        {app.status === 'development'
          ? `${app.name} is currently in development. Be the first to know when it launches.`
          : `Be notified when ${app.name} becomes available.`}
      </p>

      <form onSubmit={handleSubmit} className="flex gap-2">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          required
          className={`flex-1 px-4 py-2 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 ${colors.focus} focus:border-transparent`}
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className={`px-4 py-2 ${colors.button} text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50`}
        >
          {status === 'loading' ? 'Joining...' : 'Join Waitlist'}
        </button>
      </form>

      {status === 'error' && (
        <p className="text-red-600 text-sm mt-2">{message}</p>
      )}
    </div>
  );
}
