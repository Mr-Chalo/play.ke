import Head from "next/head";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { sendContact } from "@/lib/api";
import { SITE, whatsappLink } from "@/lib/site";

export default function Contact() {
  const router = useRouter();
  const [f, setF] = useState({ name: "", email: "", phone: "", message: "" });
  const [state, setState] = useState({ busy: false, done: false, error: "" });
  useEffect(() => {
    if (router.query.topic === "sponsorship") setF((x) => ({ ...x, message: x.message || "Hi, I'd like to talk about sponsoring Play KE." }));
  }, [router.query.topic]);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setState({ busy: true, done: false, error: "" });
    try {
      await sendContact(f);
      setState({ busy: false, done: true, error: "" });
      setF({ name: "", email: "", phone: "", message: "" });
    } catch (x) {
      setState({ busy: false, done: false, error: x.message });
    }
  };
  const wa = whatsappLink("Hi Play KE, ");
  return (
    <>
      <Head>
        <title>Contact | Play KE</title>
      </Head>
      <div className="pk_page">
        <div className="container">
          <div className="subtitle">Questions?</div>
          <h2 className="title mt-15" style={{ fontSize: "clamp(32px, 6vw, 44px)" }}>
            Contact us
          </h2>
          <div className="pk_two mt-2">
            <form className="pk_form pk_panel" onSubmit={submit}>
              <label htmlFor="name">Name</label>
              <input id="name" value={f.name} onChange={set("name")} required autoComplete="name" />
              <div className="pk_row">
                <div>
                  <label htmlFor="email">Email</label>
                  <input id="email" type="email" value={f.email} onChange={set("email")} autoComplete="email" />
                </div>
                <div>
                  <label htmlFor="phone">Phone</label>
                  <input id="phone" value={f.phone} onChange={set("phone")} inputMode="tel" autoComplete="tel" />
                </div>
              </div>
              <label htmlFor="message">Message</label>
              <textarea id="message" rows={6} value={f.message} onChange={set("message")} required />
              {state.error && <p className="pk_error">{state.error}</p>}
              {state.done && <p className="pk_ok mt-1">Thanks, your message reached the organisers.</p>}
              <button className="pk_btn mt-2" disabled={state.busy}>
                {state.busy ? "Sending…" : "Send message"}
              </button>
            </form>
            <div className="pk_panel">
              <h3>Quick help</h3>
              {wa ? (
                <a className="pk_btn green" href={wa} target="_blank" rel="noreferrer" style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
                  <FaWhatsapp /> Chat on WhatsApp
                </a>
              ) : (
                <p className="pk_muted">A WhatsApp chat button shows here once the support number is set.</p>
              )}
              {SITE.email && (
                <p className="mt-1">
                  Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </p>
              )}
              <p className="pk_muted mt-1">For a booking, include your team name and M-Pesa receipt so we can find it quickly.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
