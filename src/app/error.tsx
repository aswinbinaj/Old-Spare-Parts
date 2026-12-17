'use client';

import { useEffect } from 'react';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log the error securely on the server console (no stack traces rendered to clients)
    console.error('Application runtime error:', error);
  }, [error]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50/50 p-4">
      <div className="flex max-w-md flex-col items-center text-center">
        <div className="rounded-full bg-rose-50 p-3 ring-8 ring-rose-500/10">
          <svg
            className="h-8 w-8 text-rose-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
            />
          </svg>
        </div>
        <h2 className="mt-6 text-xl font-bold text-slate-900 sm:text-2xl">
          Something went wrong
        </h2>
        <p className="mt-3 text-sm text-slate-500">
          An unexpected error occurred in the storefront. The team has been notified. Please try reloading the page.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => reset()}
            className="rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-600"
          >
            Try Again
          </button>
          <a
            href="/"
            className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50 transition-colors text-center"
          >
            Go to Homepage
          </a>
        </div>
      </div>
    </div>
  );
}
