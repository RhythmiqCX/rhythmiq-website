import React from "react";
import { generateMetadata } from '@/utils';
import { H2, LegalPage, Mail } from "../legal";

export const metadata = generateMetadata({
  title: "MagicReels Refund Policy - RhythmiqCX",
  description: "When MagicReels refunds a credit pack, how to ask for a refund and how long it takes.",
  alternates: {
    canonical: "/magicreels/refunds"
  },
});

export default function MagicReelsRefundsPage() {
  return (
    <LegalPage title="MagicReels Refund Policy" lede="When we refund a credit pack and how to ask for it.">
      <H2>1. What you buy</H2>
      <p className="text-ink2">
        MagicReels sells packs of credits that you use to make reels. Credits are digital and added to your
        balance right after you pay. There is no subscription, so there is nothing to cancel.
      </p>

      <H2>2. Failed or refused reels</H2>
      <p className="text-ink2">
        If a reel fails or we refuse to make it, the credits it used go back to your balance automatically.
        You don&apos;t need to ask.
      </p>

      <H2>3. When we refund your money</H2>
      <ul className="text-ink2">
        <li><strong>Charged but no credits.</strong> Credits usually arrive within a minute. If they haven&apos;t arrived within an hour, email us. We either add the credits or refund you in full.</li>
        <li><strong>Charged twice.</strong> We refund the extra payment in full.</li>
        <li><strong>Changed your mind.</strong> If you haven&apos;t used any credits from a pack, you can ask for a full refund within 7 days of buying it.</li>
      </ul>
      <p className="text-ink2">
        Once you have used credits from a pack, that pack can&apos;t be refunded. Credits that have expired
        can&apos;t be refunded either.
      </p>

      <H2>4. How to ask for a refund</H2>
      <p className="text-ink2">
        Email <Mail /> with the phone number you used to pay and, if you have it, the Razorpay payment ID from
        your receipt. We reply within 2 working days.
      </p>

      <H2>5. How long it takes</H2>
      <p className="text-ink2">
        Approved refunds go back to the card, UPI account or wallet you paid with. Your bank usually shows
        them within 5 to 7 working days.
      </p>
    </LegalPage>
  );
}
