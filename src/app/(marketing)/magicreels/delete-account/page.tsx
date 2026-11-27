import React from "react";
import { generateMetadata } from '@/utils';
import { H2, LegalPage, Mail } from "../legal";

export const metadata = generateMetadata({
  title: "Delete Your MagicReels Account - RhythmiqCX",
  description: "How to delete your MagicReels account and data, what we delete and what we have to keep.",
  alternates: {
    canonical: "/magicreels/delete-account"
  },
});

export default function MagicReelsDeleteAccountPage() {
  return (
    <LegalPage title="Delete your MagicReels account" lede="How to delete your account and data, what we delete, and what the law makes us keep.">
      <H2>1. From the app</H2>
      <ol className="text-ink2">
        <li>Open MagicReels and tap Settings (top right).</li>
        <li>Tap Delete my account, then Send email.</li>
        <li>Your email app opens with your account ID already filled in. Send it.</li>
      </ol>

      <H2>2. Without the app</H2>
      <p className="text-ink2">
        Email <Mail /> with the subject &quot;Delete my MagicReels account&quot;. Include your account ID if
        you have it (Settings, under Help), or the phone number you used to buy credits, so we can find your
        account.
      </p>

      <H2>3. What we delete</H2>
      <p className="text-ink2">Within 7 days, and we confirm by email:</p>
      <ul className="text-ink2">
        <li>your account and its ID;</li>
        <li>all your reels: videos, pictures, voice, story text and the lines you wrote;</li>
        <li>your phone number, Instagram handle and Facebook name;</li>
        <li>your reports and the app usage data linked to your account.</li>
      </ul>
      <p className="text-ink2">
        Any credits left in your balance are lost when your account is deleted.
      </p>

      <H2>4. What we keep</H2>
      <p className="text-ink2">
        Records of payments (amount, date, Razorpay payment ID and the phone number on the receipt) are kept
        as long as Indian tax and accounting law requires, then deleted. Videos you saved to your phone or
        posted elsewhere are yours, so we can&apos;t delete those.
      </p>

      <H2>5. Uninstalling is not deleting</H2>
      <p className="text-ink2">
        Uninstalling the app does not delete your account. If you install it again on the same phone, your
        credits and reels come back. To remove them, ask us to delete your account.
      </p>
    </LegalPage>
  );
}
