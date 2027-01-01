'use client';

import { useEffect, useState, type ReactNode } from 'react';

const key = 'bien.currency';

export function CurrencyScope({children, picker = false}: {children: ReactNode; picker?: boolean}) {
  const [currency, setCurrency] = useState('INR');
  useEffect(() => {
    function restore() {
      try {
        setCurrency(localStorage.getItem(key) === 'USD' ? 'USD' : 'INR');
      } catch {
        // Leave the current selection intact if storage is disabled.
      }
    }
    restore();
    window.addEventListener('pageshow', restore);
    window.addEventListener('storage', restore);
    return () => {
      window.removeEventListener('pageshow', restore);
      window.removeEventListener('storage', restore);
    };
  }, []);

  function select(code: string) {
    setCurrency(code);
    try {
      localStorage.setItem(key, code);
    } catch {
      // The currency can still be changed on this page.
    }
  }

  return <div className="currency-scope" data-currency={currency}>
    {picker && <fieldset className="currencies">
      <legend>Monthly billing</legend>
      {['INR', 'USD'].map(code =>
        <label key={code}>
          <input type="radio" name="currency" value={code} checked={currency === code} onChange={() => select(code)} />
          {code === 'INR' ? '₹ INR' : '$ USD'}
        </label>)}
    </fieldset>}
    {children}
  </div>;
}
