import { Service } from '@angular/core';
import type { Quote } from './quote.model';

@Service()
export class ShareService {
  buildQuoteText(quote: Quote): string {
    return `"${quote.content}" — ${quote.author}`;
  }

  getQuoteUrl(quoteId: number, origin = window.location.origin): string {
    return `${origin}/quote/${quoteId}`;
  }

  buildTweetIntent(quote: Quote): string {
    const tweetText = encodeURIComponent(`${this.buildQuoteText(quote)}\n\n#DailyQuote #Motivation`);
    return `https://x.com/intent/post?text=${tweetText}`;
  }

  buildLinkedInIntent(quoteUrl: string): string {
    return `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(quoteUrl)}`;
  }

  buildFacebookIntent(quoteUrl: string): string {
    return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(quoteUrl)}`;
  }

  async copyText(text: string): Promise<void> {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }

  openShareWindow(url: string): Window | null {
    const win = window.open(url, '_blank', 'noopener,noreferrer');
    if (win) win.opener = null;
    return win;
  }
}
