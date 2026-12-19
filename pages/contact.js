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
        <title>Contact Us | Play KE</title>
      </Head>
      <div className="contact_page">
        <div className="top_contact">
          <div className="container">
            <div className="w-100" data-aos="fade-right">
              <div className="subtitle mtb-1">Do you have</div>
              <h2 className="title mb-1">Any questions?</h2>
            </div>
          </div>
          <div className="de-gradient-edge-bottom"></div>
        </div>
        <div className="contact_us_form">
          <div className="container contact_form">
            <p>If you have any questions, please send us a message. For a booking, include your team name and M-Pesa receipt.</p>
            {wa && (
              <p>
                <a className="btn_2 pk_wa" href={wa} target="_blank" rel="noreferrer">
                  <FaWhatsapp /> Chat with us on WhatsApp
                </a>
              </p>
            )}
            {SITE.email && (
              <p>
                Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </p>
            )}
            <form onSubmit={submit}>
              <div className="left_contact">
                <div className="login_input">
                  <label htmlFor="name">Name:</label>
                  <input type="text" id="name" placeholder="Your Name" value={f.name} onChange={set("name")} required autoComplete="name" />
                </div>
                <div className="login_input">
                  <label htmlFor="email">Email:</label>
                  <input type="email" id="email" placeholder="Your Email" value={f.email} onChange={set("email")} autoComplete="email" />
                </div>
                <div className="login_input">
                  <label htmlFor="phone">Phone:</label>
                  <input type="text" id="phone" placeholder="Your Phone" value={f.phone} onChange={set("phone")} inputMode="tel" autoComplete="tel" />
                </div>
                <div className="login_button">
                  <button type="submit" disabled={state.busy}>
                    {state.busy ? "SENDING…" : "SEND MESSAGE"}
                  </button>
                </div>
                {state.error && <p className="pk_error">{state.error}</p>}
                {state.done && <p className="pk_ok">Thanks, your message reached the organisers.</p>}
              </div>
              <div className="right_textara_contact">
                <label htmlFor="message">Message:</label>
                <textarea id="message" placeholder="Message" cols="30" rows="10" value={f.message} onChange={set("message")} required></textarea>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
