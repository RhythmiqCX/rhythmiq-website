import React from "react";
import Link from "next/link";
import { generateMetadata } from '@/utils';
import { H2, LegalPage, Mail, OPERATOR_FULL } from "../legal";

export const metadata = generateMetadata({
  title: "MagicReels Terms of Use - RhythmiqCX",
  description: "The terms for using the MagicReels app: credits, AI-made reels, your responsibilities and the limits of our liability.",
  alternates: {
    canonical: "/magicreels/terms"
  },
});

export default function MagicReelsTermsPage() {
  return (
    <LegalPage title="MagicReels Terms of Use" lede="Please read these terms before using MagicReels.">
      <H2>1. Agreement</H2>
      <p className="text-ink2">
        These terms are an agreement between you and {OPERATOR_FULL} (&quot;we&quot;, &quot;us&quot;), which
        runs the MagicReels app (the &quot;App&quot;). By installing or using the App, you accept these terms,
        our <Link href="/magicreels/privacy">privacy policy</Link> and our{" "}
        <Link href="/magicreels/refunds">refund and cancellation policy</Link>. If you don&apos;t agree, don&apos;t
        use the App. You must be 18 or older to use it.
      </p>

      <H2>2. The App</H2>
      <p className="text-ink2">
        The App makes short videos (&quot;reels&quot;) with artificial intelligence from the lines you give it.
        We may change, limit, suspend or stop any part of the App, its features, prices, credit rules or free
        offers at any time, with or without notice.
      </p>

      <H2>3. Credits</H2>
      <p className="text-ink2">
        Credits let you use features of the App. They are not money, have no cash value, can&apos;t be
        transferred, sold or exchanged, and end on the expiry date shown in the App. Purchases are final and
        are not refunded, except as our <Link href="/magicreels/refunds">refund and cancellation policy</Link>{" "}
        says. We may remove credits that were obtained through fraud, a chargeback, a technical error or a
        breach of these terms. Free reels and free credits are offered at our discretion and can be changed or
        withdrawn at any time.
      </p>

      <H2>4. AI-made content</H2>
      <p className="text-ink2">
        Reels, stories, pictures and voices are generated automatically by third-party AI models. We don&apos;t
        review them before you see them. They may be inaccurate, unexpected, offensive or similar to other
        content, and we don&apos;t promise that they are original, correct or free of anyone else&apos;s rights.
        You use them at your own risk.
      </p>

      <H2>5. Your responsibility</H2>
      <p className="text-ink2">
        You are solely responsible for the lines you enter and for every reel you download, share or post,
        including making sure it follows the law and the rules of the platform you post it on (such as labelling
        it as made with AI). If you make reels about real people, you must not use them to defame,
        impersonate or mislead anyone, or to suggest that someone endorses something. Any claim about a reel
        you made or shared is your responsibility.
      </p>

      <H2>6. What you can&apos;t do</H2>
      <p className="text-ink2">
        Don&apos;t use the App to make or share sexual content or nudity, anything sexual or harmful involving
        children, hate or harassment, content that insults any religion, caste or community, content that
        promotes self-harm, drugs or crime, fake news or fake endorsements, or anything else that is illegal.
        Don&apos;t misuse the App, copy it, overload it, get around its limits or access it by automated means.
        We may refuse any line, remove any reel, and suspend or close any account at our sole discretion,
        without notice and without refund.
      </p>

      <H2>7. Permission to use your content</H2>
      <p className="text-ink2">
        You keep the rights you have in the lines you write. You give us a worldwide, free, permanent licence to
        store, use, copy, change and show your lines and reels to run, improve and promote the App.
      </p>

      <H2>8. No guarantees</H2>
      <p className="text-ink2">
        The App and everything it makes are provided &quot;as is&quot; and &quot;as available&quot;, without
        any guarantees or warranties of any kind, including that the App will work without interruption or
        errors, that reels will be accurate or suitable for any purpose, or that your reels will stay stored.
        Keep your own copy of reels you want to keep.
      </p>

      <H2>9. Limits of our liability</H2>
      <p className="text-ink2">
        As far as the law allows, we are not liable for any indirect, incidental, special or consequential
        loss, or for any loss of data, content, profits, income or reputation, arising from the App or any
        reel. Our total liability for any claim is limited to the amount you paid us in the 30 days before the
        claim arose.
      </p>

      <H2>10. Your promise to us</H2>
      <p className="text-ink2">
        You agree to protect us from, and pay for, any claims, losses and costs (including legal fees) that
        arise from your use of the App, the lines you enter, the reels you share or your breaking these terms.
      </p>

      <H2>11. Other services</H2>
      <p className="text-ink2">
        Payments are handled by our payment partner, and the App relies on other services such as Google and AI
        providers. We are not responsible for their services, failures or delays.
      </p>

      <H2>12. Changes to these terms</H2>
      <p className="text-ink2">
        We may change these terms at any time by updating this page. Using the App after a change means you
        accept the new terms.
      </p>

      <H2>13. Law and courts</H2>
      <p className="text-ink2">
        These terms are governed by the laws of India. The courts at Udham Singh Nagar, Uttarakhand have
        exclusive jurisdiction over any dispute.
      </p>

      <H2>14. Contact</H2>
      <p className="text-ink2">
        Questions or complaints: <Mail />
      </p>
    </LegalPage>
  );
}
