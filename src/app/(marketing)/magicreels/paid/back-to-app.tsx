"use client";

import { useEffect, useState } from "react";

// Opens the MagicReels app at magicreels://paid (Chrome's intent link, the surest way out of the browser on Android)
const APP = "intent://paid#Intent;scheme=magicreels;package=com.rhythmiq.magicreels;end";

export default function BackToApp() {
  const [paid, setPaid] = useState(true);

  useEffect(() => {
    // Razorpay adds razorpay_payment_link_status=paid to this page's address after a payment
    const status = new URLSearchParams(window.location.search).get("razorpay_payment_link_status");
    setPaid(!status || status === "paid");
    window.location.href = APP; // try at once; Android may block it, then the button below does it
  }, []);

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 bg-[#0E0B14] px-6 text-center text-[#F4EFFA]">
      {paid && (
        <>
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#22C55E] text-6xl font-bold text-white">✓</div>
          <h1 className="text-3xl font-extrabold">पेमेंट हो गया</h1>
          <p className="text-lg text-[#9C93AD]">Payment successful</p>
        </>
      )}
      <a href={APP} className="mt-4 w-full max-w-sm rounded-2xl bg-[#FFB020] px-6 py-5 text-xl font-extrabold text-[#0E0B14]">
        MagicReels पर वापस जाएँ
      </a>
      <p className="text-sm text-[#9C93AD]">Back to MagicReels</p>
    </div>
  );
}
