import { generateMetadata } from '@/utils';
import BackToApp from "./back-to-app";

// Where Razorpay sends MagicReels buyers after paying (the payment link's callback_url). It covers the whole
// screen and takes them straight back into the app; when Android blocks that, one big button does it.
export const metadata = generateMetadata({
  title: "MagicReels: back to the app",
  description: "Your MagicReels payment is done. Go back to the app.",
  noIndex: true,
});

export default function MagicReelsPaidPage() {
  return <BackToApp />;
}
