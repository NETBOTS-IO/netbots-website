'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
import styles from './CookieBanner.module.css';

const CONSENT_KEY = 'netbots_cookie_consent_v2';

type ConsentPreferences = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  updatedAt: string;
};

function readCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`));
  return match ? decodeURIComponent(match[1]) : null;
}

function writeSessionCookie(name: string, value: string) {
  if (typeof document === 'undefined') return;
  // Session cookie (no Expires/Max-Age): persists while browser session is open, expires on close
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; SameSite=Lax`;
}

function applyGtagConsent(prefs: { analytics: boolean; marketing: boolean }) {
  if (typeof window === 'undefined' || !(window as any).gtag) return;
  (window as any).gtag('consent', 'update', {
    analytics_storage: prefs.analytics ? 'granted' : 'denied',
    ad_storage: prefs.marketing ? 'granted' : 'denied',
    ad_user_data: prefs.marketing ? 'granted' : 'denied',
    ad_personalization: prefs.marketing ? 'granted' : 'denied',
  });
}

function parseSavedConsent(raw: string | null): ConsentPreferences | null {
  if (!raw) return null;
  if (raw === 'granted') {
    return { necessary: true, analytics: true, marketing: true, updatedAt: '' };
  }
  if (raw === 'denied') {
    return { necessary: true, analytics: false, marketing: false, updatedAt: '' };
  }
  try {
    const parsed = JSON.parse(raw);
    if (typeof parsed?.analytics === 'boolean' && typeof parsed?.marketing === 'boolean') {
      return {
        necessary: true,
        analytics: parsed.analytics,
        marketing: parsed.marketing,
        updatedAt: String(parsed.updatedAt || ''),
      };
    }
  } catch {
    return null;
  }
  return null;
}

export function CookiePreferencesButton({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        if (typeof window !== 'undefined' && (window as any).openCookiePreferences) {
          (window as any).openCookiePreferences();
        }
      }}
      className={className}
    >
      Cookie Preferences
    </button>
  );
}

export function CookieBanner() {
  const [mounted, setMounted] = useState(false);
  const [showBanner, setShowBanner] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);
  const [marketingEnabled, setMarketingEnabled] = useState(false);

  const savePreferences = useCallback((analytics: boolean, marketing: boolean) => {
    const payload: ConsentPreferences = {
      necessary: true,
      analytics,
      marketing,
      updatedAt: new Date().toISOString(),
    };
    const serialized = JSON.stringify(payload);
    try {
      sessionStorage.setItem(CONSENT_KEY, serialized);
    } catch {}
    writeSessionCookie(CONSENT_KEY, serialized);
    applyGtagConsent({ analytics, marketing });
    setAnalyticsEnabled(analytics);
    setMarketingEnabled(marketing);
    setShowCustomize(false);
    setShowBanner(false);
  }, []);

  useEffect(() => {
    setMounted(true);
    // Check tab-scoped sessionStorage first so closing & reopening the tab re-prompts cleanly
    let raw: string | null = null;
    try {
      raw = sessionStorage.getItem(CONSENT_KEY);
    } catch {}
    const saved = parseSavedConsent(raw);
    if (!saved) {
      setShowBanner(true);
    } else {
      setAnalyticsEnabled(saved.analytics);
      setMarketingEnabled(saved.marketing);
      applyGtagConsent({ analytics: saved.analytics, marketing: saved.marketing });
    }

    if (typeof window !== 'undefined') {
      (window as any).openCookiePreferences = () => {
        let currentRaw: string | null = null;
        try {
          currentRaw = sessionStorage.getItem(CONSENT_KEY);
        } catch {}
        const current = parseSavedConsent(currentRaw || readCookie(CONSENT_KEY));
        if (current) {
          setAnalyticsEnabled(current.analytics);
          setMarketingEnabled(current.marketing);
        }
        setShowCustomize(true);
        setShowBanner(true);
      };
    }
  }, []);

  if (!mounted || !showBanner) {
    return null;
  }

  return (
    <div className={styles.bannerOverlay}>
      <aside
        role="dialog"
        aria-modal="false"
        aria-label="Cookie and Privacy Preferences"
        className={`${styles.bannerCard} animate-in fade-in slide-in-from-bottom-4 duration-300`}
      >
            <div className={styles.topRow}>
              <div className={styles.contentGroup}>
                <div className={styles.iconBadge} aria-hidden="true">
                  <ShieldCheck size={16} strokeWidth={2.2} />
                </div>
                <div className={styles.textContent}>
                  <div className={styles.titleRow}>
                    <p className={styles.title}>Cookie Preferences</p>
                    <button
                      onClick={() => setShowBanner(false)}
                      className={styles.closeBtn}
                      type="button"
                      aria-label="Dismiss cookie notice"
                    >
                      <X size={14} aria-hidden="true" />
                    </button>
                  </div>
                  <p className={styles.description}>
                    We use essential &amp; optional analytics cookies.{' '}
                    <Link href="/cookies" className={styles.link}>
                      Cookies
                    </Link>{' '}
                    ·{' '}
                    <Link href="/privacy" className={styles.link}>
                      Privacy
                    </Link>
                  </p>
                </div>
              </div>

              <div className={styles.actionsGroup}>
                <button
                  onClick={() => setShowCustomize((v) => !v)}
                  className={styles.customizeBtn}
                  type="button"
                  aria-expanded={showCustomize}
                  aria-label="Customize cookie preferences"
                >
                  <SlidersHorizontal size={12} aria-hidden="true" />
                  <span>{showCustomize ? 'Hide' : 'Settings'}</span>
                </button>
                <button
                  onClick={() => savePreferences(false, false)}
                  className={styles.declineBtn}
                  type="button"
                  aria-label="Reject optional cookies"
                >
                  Reject
                </button>
                <button
                  onClick={() => savePreferences(true, true)}
                  className={styles.acceptBtn}
                  type="button"
                  aria-label="Accept all cookies"
                >
                  Accept All
                </button>
              </div>
            </div>

            {showCustomize && (
              <div className={styles.preferencesPanel}>
                <div className={styles.prefGrid}>
                  <div className={styles.prefItem}>
                    <div>
                      <p className={styles.prefName}>Strictly Necessary</p>
                      <p className={styles.prefDesc}>Required for core security, navigation, and saving your consent.</p>
                    </div>
                    <span className={styles.alwaysOnBadge}>Always On</span>
                  </div>

                  <label className={styles.prefItem}>
                    <div>
                      <p className={styles.prefName}>Analytics &amp; Performance</p>
                      <p className={styles.prefDesc}>Helps us measure page speed and improve architecture (GA4, Clarity).</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={analyticsEnabled}
                      onChange={(e) => setAnalyticsEnabled(e.target.checked)}
                      className={styles.toggleInput}
                    />
                  </label>

                  <label className={styles.prefItem}>
                    <div>
                      <p className={styles.prefName}>Marketing &amp; Attribution</p>
                      <p className={styles.prefDesc}>Supports UTM campaign attribution and ad measurement.</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={marketingEnabled}
                      onChange={(e) => setMarketingEnabled(e.target.checked)}
                      className={styles.toggleInput}
                    />
                  </label>
                </div>

                <div className={styles.prefFooter}>
                  <button
                    type="button"
                    onClick={() => savePreferences(analyticsEnabled, marketingEnabled)}
                    className={styles.acceptBtn}
                  >
                    Save Preferences
                  </button>
                </div>
              </div>
            )}
      </aside>
    </div>
  );
}
