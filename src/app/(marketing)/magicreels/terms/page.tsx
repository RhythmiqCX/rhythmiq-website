import React from "react";
import Link from "next/link";
import { generateMetadata } from '@/utils';
import { H2, LegalPage, Mail, OPERATOR } from "../legal";

export const metadata = generateMetadata({
  title: "MagicReels Terms of Use - RhythmiqCX",
  description: "The rules for using the MagicReels app: credits, your stories and reels, what you can't make, and our responsibilities.",
  alternates: {
    canonical: "/magicreels/terms"
  },
});

export default function MagicReelsTermsPage() {
  return (
    <LegalPage title="MagicReels Terms of Use" lede="The rules for using MagicReels, in plain words.">
      <H2>1. About these terms</H2>
      <p className="text-ink2">
        MagicReels (the &quot;App&quot;) is made by {OPERATOR} (&quot;we&quot;, &quot;us&quot;). By using the
        App you agree to these terms and to our <Link href="/magicreels/privacy">privacy policy</Link>. You
        must be 18 or older to use the App.
      </p>

      <H2>2. Credits</H2>
      <ul className="text-ink2">
        <li>Making a reel uses credits. The App shows how many before you make each one.</li>
        <li>Credits come in packs. The price, the number of credits and how long they last are shown in the App before you pay (today: 25 credits for ₹299, valid for 3 months).</li>
        <li>Your first picture reel on a phone is free to watch. Downloading or sharing it uses 1 credit. Saving an Explore video uses 1 credit the first time.</li>
        <li>If a reel fails or we refuse to make it, its credits go back to your balance automatically.</li>
        <li>Credits are not money. They can&apos;t be transferred, sold or exchanged for cash, and they end on the expiry date shown in the App.</li>
        <li>Refunds follow our <Link href="/magicreels/refunds">refund policy</Link>.</li>
      </ul>

      <H2>3. Your stories and reels</H2>
      <ul className="text-ink2">
        <li>What you write stays yours. You let us and the services in our privacy policy use your lines to make your reels.</li>
        <li>You can use the reels you make, including posting them on social media.</li>
        <li>Reels are made by AI. They can contain mistakes, strange pictures or facts that are not true. Watch them before you share them.</li>
        <li>You are responsible for the reels you make and where you post them. When you post, follow that platform&apos;s rules for AI-made content, such as labelling it as made with AI.</li>
        <li>We won&apos;t show your reels to other people (for example in Explore or in our ads) without asking you first.</li>
      </ul>

      <H2>4. What you can&apos;t make</H2>
      <p className="text-ink2">Don&apos;t use the App to make or share:</p>
      <ul className="text-ink2">
        <li>sexual content or nudity, or anything sexual or harmful involving children;</li>
        <li>hate or harassment against any person or group;</li>
        <li>content that mocks or insults any religion, caste or community;</li>
        <li>content that promotes self-harm, drugs or crime;</li>
        <li>content meant to mislead people, such as fake news, fake endorsements or false claims about real people;</li>
        <li>anything else that is illegal in India.</li>
      </ul>
      <p className="text-ink2">
        You can make stories about real people, such as sports stars or historical figures, but you must not
        use them to defame anyone, put false words in their mouth or suggest they endorse something.
      </p>
      <p className="text-ink2">
        We may refuse lines, remove reels and suspend accounts that break these rules. If you keep breaking
        them, we may close your account without a refund.
      </p>

      <H2>5. Reporting</H2>
      <p className="text-ink2">
        Every reel and Explore video has a Report button. We review reports and act on the ones that break
        these terms. You can also email <Mail />.
      </p>

      <H2>6. Changes to the App</H2>
      <p className="text-ink2">
        We may change features and prices. New prices only apply to packs bought after the change. If we
        close the App, we will tell you in the App at least 30 days before.
      </p>

      <H2>7. Our responsibility</H2>
      <p className="text-ink2">
        We work hard to keep the App running and your reels safe, but the App is provided &quot;as is&quot;,
        without promises that it will always be available or free of errors. As far as the law allows, our
        total responsibility to you for any claim is limited to what you paid us in the 3 months before the
        claim.
      </p>

      <H2>8. Law and disputes</H2>
      <p className="text-ink2">
        These terms follow the laws of India, and the courts of India decide any dispute. Please email us
        first: most problems can be fixed quickly.
      </p>

      <H2>9. Contact us</H2>
      <p className="text-ink2">
        Questions about these terms: <Mail />
      </p>
    </LegalPage>
  );
}
