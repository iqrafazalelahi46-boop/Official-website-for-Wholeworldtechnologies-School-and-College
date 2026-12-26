import React, { useState } from 'react';
import { Check, Copy, Share2 } from 'lucide-react';
import { FacebookIcon, WhatsAppIcon } from './SocialIcons';

interface ShareBarProps {
  title: string;
  url?: string;
}

export function ShareBar({ title, url }: ShareBarProps) {
  const [copied, setCopied] = useState(false);
  const shareUrl =
    url || (typeof window !== 'undefined' ? window.location.href : '');
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedText = encodeURIComponent(
    `${title} — Wholeworldtechnologies School and College`
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3 pt-6 border-t border-line">
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy mr-1">
        <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
        Share this update
      </span>
      <a
        href={`https://wa.me/?text=${encodedText}%20${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-navy border border-line rounded-md hover:border-navy hover:bg-navy hover:text-white transition-colors whitespace-nowrap"
      >
        <WhatsAppIcon className="w-3.5 h-3.5" />
        WhatsApp
      </a>
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-navy border border-line rounded-md hover:border-navy hover:bg-navy hover:text-white transition-colors whitespace-nowrap"
      >
        <FacebookIcon className="w-3.5 h-3.5" />
        Facebook
      </a>
      <a
        href={`https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-navy border border-line rounded-md hover:border-navy hover:bg-navy hover:text-white transition-colors whitespace-nowrap"
      >
        Share on X
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-navy border border-line rounded-md hover:border-gold hover:text-gold-hover transition-colors whitespace-nowrap cursor-pointer"
      >
        {copied ? (
          <>
            <Check className="w-3.5 h-3.5" aria-hidden="true" />
            Copied
          </>
        ) : (
          <>
            <Copy className="w-3.5 h-3.5" aria-hidden="true" />
            Copy Link
          </>
        )}
      </button>
    </div>
  );
}
