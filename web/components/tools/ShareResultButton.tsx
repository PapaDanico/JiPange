"use client";

import { useState } from "react";
import { getStoredWhatsAppNumber } from "@/lib/storage";
import { useStorageValue } from "@/lib/hooks";

export default function ShareResultButton({ message }: { message: string }) {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const whatsappNumber = useStorageValue(getStoredWhatsAppNumber, () => null);

  const shareUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
  const selfUrl = whatsappNumber
    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    : null;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(message);
      setCopyState("copied");
      setTimeout(() => setCopyState("idle"), 2000);
      return;
    } catch {
      // Fall back to execCommand for older WebViews or denied clipboard permission.
    }
    try {
      const textarea = document.createElement("textarea");
      textarea.value = message;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopyState(ok ? "copied" : "failed");
    } catch {
      setCopyState("failed");
    }
    setTimeout(() => setCopyState("idle"), 2500);
  }

  return (
    <div className="space-y-2 print:hidden">
      <div className="flex gap-3">
        <a
          href={shareUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-11 flex-1 items-center justify-center rounded-full bg-[#0E7C56] text-sm font-medium text-white"
        >
          Share on WhatsApp
        </a>
        <button
          type="button"
          onClick={handleCopy}
          aria-live="polite"
          className="h-11 rounded-full border border-border px-4 text-sm font-medium text-ink-soft"
        >
          {copyState === "copied" ? "Copied!" : copyState === "failed" ? "Copy failed" : "Copy"}
        </button>
      </div>
      {selfUrl && (
        <a
          href={selfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block text-center text-xs font-medium text-ink-soft underline underline-offset-2"
        >
          Send to my own WhatsApp
        </a>
      )}
    </div>
  );
}
