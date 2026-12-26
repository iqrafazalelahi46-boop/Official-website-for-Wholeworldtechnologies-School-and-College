import React, { useEffect, useState } from 'react';
import { Download, MonitorDown, WifiOff, X } from 'lucide-react';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

export function usePWAInstall() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);

  useEffect(() => {
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone ===
        true;
    setIsInstalled(isStandalone);

    const userAgent = window.navigator.userAgent.toLowerCase();
    setIsIOS(/iphone|ipad|ipod/.test(userAgent));

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener(
        'beforeinstallprompt',
        handleBeforeInstallPrompt
      );
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const install = async () => {
    if (!deferredPrompt) return false;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsInstalled(true);
      setDeferredPrompt(null);
      return true;
    }
    return false;
  };

  return {
    isInstallable: !!deferredPrompt,
    isInstalled,
    isIOS,
    install,
  };
}

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}

function downloadDesktopShortcutFile() {
  const url = window.location.origin;
  const content = `[InternetShortcut]\r\nURL=${url}\r\nIconIndex=0\r\n`;
  const blob = new Blob([content], { type: 'application/internet-shortcut' });
  const objectUrl = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = objectUrl;
  a.download = 'Wholeworldtechnologies School.url';
  a.click();
  URL.revokeObjectURL(objectUrl);
}

export function PWAInstallButton({
  variant = 'footer',
}: {
  variant?: 'header' | 'admin' | 'footer' | 'drawer';
}) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) return null;

  // Header shows only when natively installable or on iOS to preserve clean nav density
  if (variant === 'header' && !isInstallable && !isIOS) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
    } else {
      setShowGuide(true);
    }
  };

  const label =
    variant === 'header'
      ? 'Install'
      : variant === 'admin'
        ? 'Save to Desktop'
        : isInstallable
          ? 'Install App'
          : 'Save to Desktop';

  const buttonClasses =
    variant === 'header'
      ? 'hidden xl:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-md border border-line-strong text-navy hover:border-navy hover:bg-canvas transition-colors whitespace-nowrap shrink-0 cursor-pointer'
      : variant === 'admin'
        ? 'inline-flex items-center gap-1.5 border border-gold/60 bg-gold/15 hover:bg-gold/25 px-3.5 py-2 rounded-md text-xs font-semibold text-white transition-colors whitespace-nowrap cursor-pointer'
        : variant === 'drawer'
          ? 'inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-md border border-line-strong text-navy hover:border-navy transition-colors whitespace-nowrap cursor-pointer'
          : 'inline-flex items-center gap-1.5 text-white/85 hover:text-gold-bright transition-colors whitespace-nowrap cursor-pointer';

  return (
    <>
      <button type="button" onClick={handleClick} className={buttonClasses}>
        <MonitorDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-deep/70 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="desktop-saver-title"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-md rounded-xl bg-white text-ink border border-line p-6 sm:p-7 shadow-xl space-y-5 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-gold-hover mb-1">
                  Desktop &amp; Mobile App Saver
                </p>
                <h2
                  id="desktop-saver-title"
                  className="font-serif-display text-2xl font-semibold text-navy"
                >
                  Save to Your Device
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label="Close guide"
                className="p-1.5 rounded-md text-ink-muted hover:text-navy hover:bg-canvas cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {isIOS ? (
              <ol className="space-y-2.5 text-sm text-ink-muted leading-relaxed list-decimal list-inside">
                <li>
                  Tap the <strong className="text-navy">Share</strong> button in
                  Safari&apos;s toolbar.
                </li>
                <li>
                  Scroll down and select{' '}
                  <strong className="text-navy">Add to Home Screen</strong>.
                </li>
                <li>
                  Tap <strong className="text-navy">Add</strong> to place the{' '}
                  <strong className="text-navy">WWT School</strong> app icon on
                  your screen.
                </li>
              </ol>
            ) : (
              <div className="space-y-4 text-sm text-ink-muted leading-relaxed">
                <p>
                  Keep one-click access to the public website and Admin Panel on
                  your desktop or taskbar:
                </p>
                <ul className="space-y-2 list-disc list-inside">
                  <li>
                    <strong className="text-navy">Chrome / Edge:</strong> Click
                    the install icon in the address bar, or open menu{' '}
                    <span className="font-medium text-navy">
                      (⋮) → Cast, save, and share → Install / Create shortcut
                    </span>
                    .
                  </li>
                  <li>
                    <strong className="text-navy">Offline Ready:</strong> Core
                    pages, crest logo, and campus photos are cached for fast
                    reloading even on weak connections.
                  </li>
                </ul>
                <button
                  type="button"
                  onClick={downloadDesktopShortcutFile}
                  className="w-full inline-flex items-center justify-center gap-2 bg-navy hover:bg-navy-soft text-white font-semibold px-4 py-2.5 rounded-md text-sm transition-colors cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  Download Desktop Shortcut (.url)
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="w-full rounded-md border border-line-strong py-2.5 text-sm font-medium text-navy hover:bg-canvas transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export function OfflineIndicator() {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-md bg-navy text-white border border-gold/60 px-3.5 py-2 text-xs font-medium shadow-lg"
    >
      <WifiOff className="w-3.5 h-3.5 text-gold-bright shrink-0" aria-hidden="true" />
      <span>Offline mode — viewing cached pages</span>
    </div>
  );
}
