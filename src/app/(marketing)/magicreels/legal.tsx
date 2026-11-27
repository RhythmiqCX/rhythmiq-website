import React from "react";
import Link from "next/link";

// Shared bits for the MagicReels app's legal pages (privacy, terms, refunds, account deletion).
// These URLs are in the Play Store listing and inside the app, so keep the paths stable.
// The business behind MagicReels (GST trade name of the proprietorship; legal name and address stay off
// this public site)
export const OPERATOR = "Rhythmiq Technologies";
export const OPERATOR_FULL = "Rhythmiq Technologies, a sole proprietorship registered in Uttarakhand, India";
export const SUPPORT_EMAIL = "support@rhythmiqcx.com";
export const UPDATED = "November 28, 2026";

export function LegalPage({ title, lede, children }: { title: string; lede: string; children: React.ReactNode }) {
  return (
    <div className="paper-surface bg-paper text-ink font-sans flex flex-col">
      <section className="section-tight text-center px-4">
        <div className="max-w-4xl mx-auto">
          <span className="eyebrow justify-center">MagicReels</span>
          <h1 className="h-section mt-3">{title}</h1>
          <p className="lede mt-3 max-w-2xl mx-auto">{lede}</p>
        </div>
      </section>
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg max-w-none prose-headings:font-sans prose-headings:text-ink prose-p:text-ink2 prose-li:text-ink2 prose-a:text-coral prose-a:no-underline hover:prose-a:underline">
            <p className="text-ink2">Last updated: {UPDATED}</p>
            {children}
            <p className="text-ink2 mt-12">
              <Link href="/magicreels/privacy">Privacy policy</Link>
              {" · "}
              <Link href="/magicreels/terms">Terms of use</Link>
              {" · "}
              <Link href="/magicreels/refunds">Refunds and cancellations</Link>
              {" · "}
              <Link href="/magicreels/delete-account">Delete your account</Link>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export function H2({ id, children }: { id?: string; children: React.ReactNode }) {
  return <h2 id={id} className="font-bold mt-8 text-ink scroll-mt-24">{children}</h2>;
}

export function Mail() {
  return <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>;
}
