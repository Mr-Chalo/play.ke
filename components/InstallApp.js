import { useEffect, useState } from "react";

// Registers the service worker and offers an "Install app" button where the browser allows it.
export default function InstallApp() {
  const [prompt, setPrompt] = useState(null);
  const [iosHint, setIosHint] = useState(false);

  useEffect(() => {
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
    const onPrompt = (e) => {
      e.preventDefault();
      setPrompt(e);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    const standalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone;
    const ios = /iphone|ipad|ipod/i.test(window.navigator.userAgent);
    if (ios && !standalone && !window.localStorage.getItem("playke-ios-hint")) setIosHint(true);
    return () => window.removeEventListener("beforeinstallprompt", onPrompt);
  }, []);

  if (prompt)
    return (
      <button
        className="pk_btn pk_install"
        onClick={async () => {
          prompt.prompt();
          await prompt.userChoice.catch(() => {});
          setPrompt(null);
        }}
      >
        Install app
      </button>
    );

  if (iosHint)
    return (
      <button
        className="pk_btn ghost pk_install"
        style={{ background: "#1d1d1e", textTransform: "none" }}
        onClick={() => {
          window.localStorage.setItem("playke-ios-hint", "1");
          setIosHint(false);
        }}
      >
        To install: tap Share, then Add to Home Screen ✕
      </button>
    );

  return null;
}
