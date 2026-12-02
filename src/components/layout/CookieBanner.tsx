import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Check, Cookie, Settings2, X } from "lucide-react";

const STORAGE_KEY = "fdppug-cookie-consent";

type Prefs = {
  necessary: true;
  functional: boolean;
  analytical: boolean;
  performance: boolean;
  advertisement: boolean;
  updated?: string;
};

const allOff: Prefs = {
  necessary: true,
  functional: false,
  analytical: false,
  performance: false,
  advertisement: false,
};

const allOn: Prefs = {
  necessary: true,
  functional: true,
  analytical: true,
  performance: true,
  advertisement: true,
};

const categories: Array<{ key: keyof Omit<Prefs, "necessary" | "updated">; title: string; text: string }> = [
  { key: "functional", title: "Functional", text: "Remember your preferences and enable features such as social sharing." },
  { key: "analytical", title: "Analytical", text: "Help us understand how visitors use the site, such as pages visited and traffic source." },
  { key: "performance", title: "Performance", text: "Help us analyse key indicators to improve the visitor experience." },
  { key: "advertisement", title: "Advertisement", text: "Used to deliver relevant advertisements and measure campaign effectiveness." },
];

function readPrefs(): Prefs | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Prefs>;
    return {
      necessary: true,
      functional: Boolean(parsed.functional),
      analytical: Boolean(parsed.analytical),
      performance: Boolean(parsed.performance),
      advertisement: Boolean(parsed.advertisement),
      updated: parsed.updated,
    };
  } catch {
    return null;
  }
}

function savePrefs(prefs: Prefs) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...prefs, updated: new Date().toISOString() }));
  } catch {
    // Storage can be unavailable in private browsing; the choice still applies for this visit.
  }
}

export function CookieBanner() {
  const [open, setOpen] = useState(false);
  const [customising, setCustomising] = useState(false);
  const [prefs, setPrefs] = useState<Prefs>(allOff);
  const [savedMessage, setSavedMessage] = useState("");
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const stored = readPrefs();
    if (stored) setPrefs(stored);
    const timer = window.setTimeout(() => {
      if (!stored) setOpen(true);
    }, 700);

    const onOpen = () => {
      setPrefs(readPrefs() ?? allOff);
      setCustomising(true);
      setOpen(true);
    };
    window.addEventListener("fdppug:cookie-preferences", onOpen);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("fdppug:cookie-preferences", onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) panelRef.current?.focus();
  }, [open]);

  const apply = (next: Prefs, message: string) => {
    setPrefs(next);
    savePrefs(next);
    setSavedMessage(message);
    setOpen(false);
    setCustomising(false);
    window.setTimeout(() => setSavedMessage(""), 4000);
  };

  return (
    <>
      <div aria-live="polite" className="sr-only">
        {savedMessage}
      </div>

      {open ? (
        <div
          ref={panelRef}
          tabIndex={-1}
          role="dialog"
          aria-label="Cookie consent"
          className="fixed inset-x-3 bottom-3 z-[70] max-h-[calc(100vh-1.5rem)] overflow-y-auto border border-line bg-white p-5 shadow-2xl shadow-ink/20 outline-none sm:inset-x-auto sm:bottom-5 sm:left-5 sm:w-[420px] sm:p-6"
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-soft text-brand">
                <Cookie className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 className="font-display text-[20px] text-ink">We value your privacy</h2>
            </div>
            <button
              type="button"
              onClick={() => {
                savePrefs(prefs);
                setOpen(false);
                setCustomising(false);
                setSavedMessage("Your preferences have been saved.");
              }}
              className="p-1 text-muted transition hover:text-ink"
              aria-label="Close cookie banner"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <p className="mt-3 text-[13px] leading-relaxed text-muted">
            We use cookies to help you navigate efficiently and perform certain functions. Cookies categorised as
            &ldquo;Necessary&rdquo; are stored on your browser as they are essential for the basic functionalities of
            the site. We also use functional, analytical, performance and advertisement cookies, but only with your
            consent.
          </p>

          {customising ? (
            <div className="mt-4 border-t border-line pt-4">
              <div className="flex items-center justify-between gap-3 py-2">
                <div>
                  <p className="text-[13px] font-medium text-ink">Necessary</p>
                  <p className="mt-0.5 text-[11.5px] leading-relaxed text-muted">Always active. Required for consent preferences and security.</p>
                </div>
                <span className="inline-flex items-center gap-1 text-[11.5px] text-muted">
                  <Check className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
                  On
                </span>
              </div>
              {categories.map((category) => (
                <label key={category.key} className="flex cursor-pointer items-start justify-between gap-4 border-t border-line py-2.5">
                  <span>
                    <span className="block text-[13px] font-medium text-ink">{category.title}</span>
                    <span className="mt-0.5 block text-[11.5px] leading-relaxed text-muted">{category.text}</span>
                  </span>
                  <input
                    type="checkbox"
                    checked={prefs[category.key]}
                    onChange={(event) => setPrefs((current) => ({ ...current, [category.key]: event.target.checked }))}
                    className="mt-1 h-4 w-4 shrink-0 accent-[#0f609f]"
                  />
                </label>
              ))}
              <button
                type="button"
                onClick={() => apply(prefs, "Your cookie preferences have been saved.")}
                className="btn-navy mt-4 w-full"
              >
                Save preferences
              </button>
            </div>
          ) : (
            <div className="mt-4 grid gap-2">
              <button type="button" onClick={() => apply(allOn, "All cookies accepted.")} className="btn-navy w-full">
                Accept All
              </button>
              <button type="button" onClick={() => apply(allOff, "Non-essential cookies rejected.")} className="btn-outline w-full">
                Reject Non-Essential
              </button>
              <button
                type="button"
                onClick={() => setCustomising(true)}
                className="inline-flex items-center justify-center gap-2 py-1 text-[12.5px] font-medium text-brand hover:text-navy-700"
              >
                <Settings2 className="h-3.5 w-3.5" aria-hidden="true" />
                Customise Preferences
              </button>
            </div>
          )}

          <p className="mt-3 text-[11px] leading-relaxed text-muted">
            Read the{" "}
            <Link to="/cookies" className="text-brand underline decoration-line underline-offset-2 hover:decoration-brand">
              Cookie Notice
            </Link>{" "}
            or change your choice at any time from the footer.
          </p>
        </div>
      ) : null}
    </>
  );
}

