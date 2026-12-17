'use client';

import { useState, useEffect } from 'react';

function getRemainingToMidnight() {
  const now = new Date();
  const end = new Date(now);
  end.setHours(23, 59, 59, 999);
  const diffSec = Math.max(0, Math.floor((end.getTime() - now.getTime()) / 1000));
  return {
    hours: Math.floor(diffSec / 3600),
    mins: Math.floor((diffSec % 3600) / 60),
    secs: diffSec % 60,
  };
}

export function FlashDealCountdown() {
  const [time, setTime] = useState({ hours: 8, mins: 42, secs: 15 });

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getRemainingToMidnight());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="flex items-center gap-3 pt-2" aria-label="Flash deal countdown">
      <div className="flex flex-col items-center justify-center w-16 h-16 rounded-xl bg-slate-900 border border-slate-800">
        <span className="text-2xl font-black font-mono text-white">
          {pad(time.hours)}
        </span>
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Hours
        </span>
      </div>
      <div className="flex flex-col items-center justify-center w-16 h-16 rounded-xl bg-slate-900 border border-slate-800">
        <span className="text-2xl font-black font-mono text-white">
          {pad(time.mins)}
        </span>
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Mins
        </span>
      </div>
      <div className="flex flex-col items-center justify-center w-16 h-16 rounded-xl bg-slate-900 border border-slate-800">
        <span className="text-2xl font-black font-mono text-red-500">
          {pad(time.secs)}
        </span>
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
          Secs
        </span>
      </div>
    </div>
  );
}
