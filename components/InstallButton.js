import { useEffect, useState } from "react";

// "Install app" button for the home page. Shows only where the browser offers installing.
export default function InstallButton() {
  const [prompt, setPrompt] = useState(null);
  const [installed, setInstalled] = useState(false);
  useEffect(() => {
    const on = (e) => {
      e.preventDefault();
      setPrompt(e);
    };
    window.addEventListener("beforeinstallprompt", on);
    setInstalled(window.matchMedia("(display-mode: standalone)").matches);
    return () => window.removeEventListener("beforeinstallprompt", on);
  }, []);
  if (installed) return <p className="pk_ok">You&apos;re using the app.</p>;
  if (!prompt) return null;
  return (
    <button
      className="btn_2"
      onClick={async () => {
        prompt.prompt();
        await prompt.userChoice.catch(() => {});
        setPrompt(null);
      }}
    >
      Install the app
    </button>
  );
}
