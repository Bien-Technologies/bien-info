'use client';

import { SegmentedChoice } from './SegmentedChoice';
import { siteCopy } from '@/data/siteCopy';
import { createContext, useContext, useCallback, useEffect, useState, type ReactNode } from 'react';

const CountryContext = createContext('Outside India');
const key = 'bien.billingCountry';
const countries = ['India', 'Outside India'];

export function useBillingCountry() {
  const [country, setCountry] = useState('Outside India');
  useEffect(() => {
    function restore() {
      const root = document.documentElement;
      let choice = root.dataset.billingCountry;
      try { choice = localStorage.getItem(key) || choice; } catch {}
      root.dataset.billingCountry = choice === 'India' ? 'India' : 'Outside India';
      setCountry(root.dataset.billingCountry);
    }
    restore();
    window.addEventListener('pageshow', restore);
    window.addEventListener('storage', restore);
    window.addEventListener('billing-change', restore);
    return () => {
      window.removeEventListener('pageshow', restore);
      window.removeEventListener('storage', restore);
      window.removeEventListener('billing-change', restore);
    };
  }, []);

  const select = useCallback((choice: string) => {
    if (!countries.includes(choice)) return;
    document.documentElement.dataset.billingCountry = choice;
    setCountry(choice);
    try { localStorage.setItem(key, choice); } catch {}
    window.dispatchEvent(new Event('billing-change'));
  }, []);
  return {country, select};
}

export function PlanLink({href, product, plan, trial, children}: {
  href:string; product:string; plan:string; trial:boolean; children:ReactNode;
}) {
  const country = useContext(CountryContext);
  const query = new URLSearchParams({product, plan, billingCountry:country});
  const target = trial ? href + (href.split('#').pop()!.includes('?') ? '&' : '?') + query : href + '&plan=' + encodeURIComponent(plan) + '&billingCountry=' + encodeURIComponent(country);
  return <a className={trial ? 'btn' : 'second'} href={target}>{children}</a>;
}

export function CurrencyScope({children}: {children: ReactNode}) {
  const {country,select} = useBillingCountry();
  return <div className="currency-scope">
    <SegmentedChoice name="billingCountry" label={siteCopy.billing.label} options={countries}
      value={country} onSelect={select}/>
    <noscript>{siteCopy.billing.noScript} <a className="link" href="/contact/?type=information&amp;topic=plan">{siteCopy.billing.contact}</a></noscript>
    <p className="plan-note">{siteCopy.billing.note}</p>
    <CountryContext.Provider value={country}>{children}</CountryContext.Provider>
  </div>;
}
