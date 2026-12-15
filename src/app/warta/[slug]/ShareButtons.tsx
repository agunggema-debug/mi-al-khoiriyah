"use client";

import { useState } from "react";
import { Share2, Check, MessageCircle, Copy } from "lucide-react";

export function ShareButtons({
  title,
  url,
}: {
  title: string;
  url: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div className="flex flex-wrap gap-3">
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${title}\nBaca selengkapnya: ${url}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 min-h-11 px-4 py-2 bg-emerald-700 text-white rounded-xl text-sm font-bold hover:bg-emerald-800 transition-colors"
      >
        <MessageCircle className="w-4 h-4" />
        <span>Bagikan ke WhatsApp</span>
      </a>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 min-h-11 px-4 py-2 bg-blue-600 text-white rounded-xl text-sm font-bold hover:bg-blue-700 transition-colors"
      >
        <Share2 className="w-4 h-4" />
        <span>Bagikan ke Facebook</span>
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-2 min-h-11 px-4 py-2 bg-white border border-emerald-200 text-emerald-900 rounded-xl text-sm font-bold hover:bg-emerald-50 transition-colors cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="w-4 h-4 text-emerald-700" />
            <span>Tautan Disalin</span>
          </>
        ) : (
          <>
            <Copy className="w-4 h-4" />
            <span>Salin Tautan</span>
          </>
        )}
      </button>
    </div>
  );
}
