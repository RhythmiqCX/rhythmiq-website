import React from "react";
import Link from "next/link";
import { generateMetadata } from '@/utils';
import { H2, LegalPage, Mail, OPERATOR_FULL } from "../legal";

export const metadata = generateMetadata({
  title: "MagicReels Privacy Policy - RhythmiqCX",
  description: "What the MagicReels app collects, why, which services help us make your reels, how long we keep them and how to delete your account.",
  alternates: {
    canonical: "/magicreels/privacy"
  },
});

export default function MagicReelsPrivacyPage() {
  return (
    <LegalPage title="MagicReels Privacy Policy" lede="What our app collects, why, who helps us run it, and how to delete your data.">
      <p className="text-ink2">
        MagicReels (the &quot;App&quot;) is an Android app that turns one line into a short story video made
        with AI. It is made by {OPERATOR_FULL} (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;). This policy
        explains what information the App collects and how it is used. It only covers the App.
      </p>

      <H2>1. Your account</H2>
      <p className="text-ink2">
        There is no sign-up. The first time you open the App, it creates an account for you with a random ID.
        We also keep a scrambled (hashed) form of your phone&apos;s Android ID, so your credits and reels come
        back if you reinstall the App. We never see your Google account, contacts, photos, files or location.
      </p>

      <H2>2. What we collect and why</H2>
      <ul className="text-ink2">
        <li>
          <strong>Your stories.</strong> The lines you type or speak, the language, style and voice you pick,
          and the reels we make from them (story text, pictures, voice and video). We use them to make your
          reels and show them to you in My reels.
        </li>
        <li>
          <strong>Voice typing.</strong> If you tap the mic, your phone&apos;s own speech service (usually
          Google&apos;s) turns your speech into text. We only receive the text, never the audio.
        </li>
        <li>
          <strong>Phone number.</strong> Only when you buy credits. We use it for the payment, your receipt
          and to find your purchase when you contact us. It is shared with our payment partner for the payment.
        </li>
        <li>
          <strong>Payments.</strong> Our payment partner handles your card, UPI or wallet details. We never see them. We
          keep the amount, date, status and the payment ID.
        </li>
        <li>
          <strong>Instagram handle and Facebook name.</strong> Only if you add them, so we can show them on
          the reels you choose.
        </li>
        <li>
          <strong>Reports.</strong> If you report a reel or an Explore video, the reason you picked.
        </li>
        <li>
          <strong>App usage.</strong> Events such as opening a screen or making, downloading or sharing a reel,
          with your device model, Android version, app version and approximate country (from your IP
          address), linked to your random account ID. We never send your story text to analytics. We use this
          to find problems and improve the App.
        </li>
        <li>
          <strong>Ad measurement.</strong> The App uses Meta&apos;s SDK to tell Meta (Facebook and Instagram) when
          the App is installed and opened, when you watch a reel, open the payment page or buy credits (with the
          amount), along with your phone&apos;s advertising ID and basic device details. Meta uses this to show us
          which of our ads work and to show our ads to people who may like the App. We never send Meta your
          story text, phone number or account ID. You can reset or delete your advertising ID in your
          phone&apos;s settings (Settings, then Google, then Ads), which stops this being linked to you.
        </li>
      </ul>

      <H2>3. Services that help us run the App</H2>
      <p className="text-ink2">Each service only gets what it needs to do its job:</p>
      <ul className="text-ink2">
        <li><strong>Supabase</strong> (servers in Mumbai, India): your account, reels and payment records.</li>
        <li><strong>Google Cloud</strong> (servers in Mumbai, India): puts the story, pictures and voice together into the video.</li>
        <li><strong>OpenAI</strong>: writes the story from your line, checks lines and pictures against our content rules and powers &quot;Write for me&quot;. <strong>Groq</strong> may be used as a backup story writer.</li>
        <li><strong>Picture and video AI services</strong>: draw the pictures and make the moving scenes from the story&apos;s scene descriptions, using AI models that run on their servers or on cloud computers we rent. We may change these services over time.</li>
        <li><strong>Sarvam AI</strong>: the narrator&apos;s voice.</li>
        <li><strong>Our payment partner</strong>: payments (UPI, cards and wallets).</li>
        <li><strong>PostHog</strong> (servers in the United States): app usage analytics.</li>
        <li><strong>Meta</strong> (Facebook and Instagram): measures which of our ads bring people to the App (see Ad measurement above).</li>
        <li><strong>Google</strong>: the Play Store, your phone&apos;s speech service, and notifications (if you allow them, we keep a notification address for your phone so we can tell you when a reel is ready).</li>
      </ul>
      <p className="text-ink2">
        These services handle data for us under their own terms and privacy policies. Some of them are outside
        India, so your data may be processed in other countries. We don&apos;t sell your personal information.
        The only data used for advertising is the ad measurement described above.
      </p>

      <H2>4. Content rules</H2>
      <p className="text-ink2">
        We check every line before making a reel and may refuse stories that break our{" "}
        <Link href="/magicreels/terms">terms of use</Link>. Refused lines are kept with your account ID so we
        can stop misuse.
      </p>

      <H2>5. How long we keep your data</H2>
      <ul className="text-ink2">
        <li>If you have never bought credits, the video and pictures of a reel are deleted 10 days after it is made. The App shows the date on each reel.</li>
        <li>If you have bought credits, your reels are kept while you use the App. They are deleted after 12 months without opening it.</li>
        <li>Your line and the story text stay in My reels after a video is deleted, until you delete your account.</li>
        <li>Payment records are kept as long as Indian tax and accounting law requires, even after you delete your account.</li>
        <li>Videos you saved to your phone or posted elsewhere are yours. We can&apos;t delete those.</li>
      </ul>

      <H2 id="delete">6. Deleting your account</H2>
      <p className="text-ink2">
        In the App, open Settings and tap Delete my account, or email <Mail /> with your ID (shown in
        Settings, under Help). We delete your account, reels, story text, phone number and handles within 30
        days. Payment records we must keep by law are kept. Full steps:{" "}
        <Link href="/magicreels/delete-account">delete your MagicReels account</Link>.
      </p>

      <H2>7. Children</H2>
      <p className="text-ink2">
        The App is for people aged 18 and over. We don&apos;t knowingly collect data from children. If you
        think a child has used the App, email us and we will delete their data.
      </p>

      <H2>8. Your rights</H2>
      <p className="text-ink2">
        Under India&apos;s Digital Personal Data Protection Act, 2023, and the laws where you live, you can ask
        to see, correct or delete your personal data, and you can withdraw your consent by deleting your
        account. Email us to do any of these. For complaints about how we handle your data, email us too:
        we reply within 30 days.
      </p>

      <H2>9. Security</H2>
      <p className="text-ink2">
        Data is encrypted on its way between the App and our servers. Your reels are stored privately and can
        only be opened through short-lived links made for your account.
      </p>

      <H2>10. Changes to this policy</H2>
      <p className="text-ink2">
        If we change this policy, we will update this page. For big changes, we will
        also tell you in the App.
      </p>

      <H2>11. Contact us</H2>
      <p className="text-ink2">
        Questions or requests about your privacy in MagicReels: <Mail />
      </p>
    </LegalPage>
  );
}
