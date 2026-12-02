import React from "react";
import Link from "next/link";
import { generateMetadata } from '@/utils';
import { H2, LegalPage, Mail, OPERATOR_FULL } from "../legal";

export const metadata = generateMetadata({
  title: "MagicReels Refund and Cancellation Policy - RhythmiqCX",
  description: "MagicReels credit purchases are final. What happens with failed reels and payment problems.",
  alternates: {
    canonical: "/magicreels/refunds"
  },
});

export default function MagicReelsRefundsPage() {
  return (
    <LegalPage title="Refund and Cancellation Policy" lede="All MagicReels purchases are final. Here is what that means.">
      <p className="text-ink2">
        This policy applies to credits bought in the MagicReels app from {OPERATOR_FULL}.
      </p>

      <H2>1. All sales are final</H2>
      <p className="text-ink2">
        Credits are digital and added to your account as soon as your payment is received. Because of this,
        we don&apos;t offer refunds, returns or cancellations for any reason, including:
      </p>
      <ul className="text-ink2">
        <li>changing your mind after buying;</li>
        <li>credits you haven&apos;t used, or credits that have expired;</li>
        <li>reels you don&apos;t like, or AI results that aren&apos;t what you expected;</li>
        <li>mistakes in the line you typed or the options you picked;</li>
        <li>uninstalling the app, deleting your account, or an account closed for breaking our terms.</li>
      </ul>
      <p className="text-ink2">There is no subscription, so there is nothing to cancel.</p>

      <H2>2. Failed or refused reels</H2>
      <p className="text-ink2">
        If a reel fails or we refuse to make it, the credits it used go back to your credit balance
        automatically. This is a return of credits, not a refund of money.
      </p>

      <H2>3. Payment problems</H2>
      <ul className="text-ink2">
        <li>
          <strong>Money taken, credits missing.</strong> Credits usually arrive within a few minutes. If they
          don&apos;t, email us with the phone number you paid with and the payment ID from your receipt. Once we confirm
          the payment reached us, we add the credits to your account.
        </li>
        <li>
          <strong>Failed payments.</strong> If a payment fails, it never reaches us. Any amount held by your
          bank is returned by your bank or our payment partner on their own timeline, which we don&apos;t control.
        </li>
      </ul>

      <H2>4. Our liability</H2>
      <p className="text-ink2">
        We are not responsible for delays, charges or errors by banks, UPI apps, card networks, wallets or
        our payment partner. Our liability for any purchase is limited to the amount paid for that purchase.
      </p>

      <H2>5. Chargebacks</H2>
      <p className="text-ink2">
        If you raise a chargeback or dispute for a purchase whose credits were delivered, we may remove those
        credits and suspend your account.
      </p>

      <H2>6. Contact</H2>
      <p className="text-ink2">
        Payment questions: <Mail />. See also our <Link href="/magicreels/terms">terms of use</Link>.
      </p>
    </LegalPage>
  );
}
