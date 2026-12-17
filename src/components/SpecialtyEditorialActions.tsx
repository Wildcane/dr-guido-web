"use client";

import { useState } from "react";
import { Check, Heart, Printer, Share2 } from "lucide-react";

interface SpecialtyEditorialActionsProps {
  title: string;
}

export function SpecialtyEditorialActions({
  title,
}: SpecialtyEditorialActionsProps) {
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${title} — Dr. Juan Pablo Guido`,
          url: shareUrl,
        });
        return;
      } catch {
        // Fallback to clipboard if user cancels or share fails
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-row flex-wrap items-center gap-5 lg:flex-col lg:items-start lg:gap-4">
      <button
        type="button"
        onClick={() => setSaved((prev) => !prev)}
        className={`inline-flex cursor-pointer items-center gap-2 text-xs font-medium transition-colors ${
          saved
            ? "text-[#2D3633]"
            : "text-[#475569] hover:text-[#1E2522]"
        }`}
      >
        <Heart
          className={`h-4 w-4 ${saved ? "fill-[#2D3633] text-[#2D3633]" : ""}`}
          strokeWidth={1.6}
        />
        <span>{saved ? "Guardado" : "Guardar"}</span>
      </button>

      <button
        type="button"
        onClick={handleShare}
        className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#475569] transition-colors hover:text-[#0F172A]"
      >
        {copied ? (
          <Check className="h-4 w-4 text-[#059669]" strokeWidth={1.75} />
        ) : (
          <Share2 className="h-4 w-4" strokeWidth={1.6} />
        )}
        <span>{copied ? "Copiado" : "Compartir"}</span>
      </button>

      <button
        type="button"
        onClick={handlePrint}
        className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#475569] transition-colors hover:text-[#0F172A]"
      >
        <Printer className="h-4 w-4" strokeWidth={1.6} />
        <span>Imprimir</span>
      </button>
    </div>
  );
}
