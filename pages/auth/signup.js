import Head from "next/head";
import { useRouter } from "next/router";
import { useState } from "react";
import { GAMES } from "@/lib/core";
import { normalizeKePhone } from "@/lib/phone";
import { saveProfile } from "@/lib/profile";

// Creates the player profile. For now it is saved on this device; player accounts
// with a password come with the database step.
export default function Signup() {
  const router = useRouter();
  const [f, setF] = useState({ name: "", ign: "", uid: "", phone: "", email: "", game: "pubg" });
  const [err, setErr] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    if (f.phone && !normalizeKePhone(f.phone)) return setErr("Please enter a Safaricom number like 0712 345 678.");
    saveProfile({ ...f, shot: "" });
    router.push("/profile/");
  };
  return (
    <>
      <Head>
        <title>Sign Up | Play KE</title>
      </Head>
      <div className="signup_page">
        <div className="singup_form">
          <h2 className="mb-1" data-aos="fade-up">
            Don&apos;t have an account? Register now.
          </h2>
          <p>Welcome to Play KE. Create your player profile once and your details fill in every tournament booking.</p>
          <form className="mt-2" onSubmit={submit}>
            <div className="login_input">
              <label htmlFor="name">Your Name:</label>
              <input type="text" id="name" value={f.name} onChange={set("name")} required autoComplete="name" />
            </div>
            <div className="login_input">
              <label htmlFor="ign">In-game Name:</label>
              <input type="text" id="ign" value={f.ign} onChange={set("ign")} />
            </div>
            <div className="login_input">
              <label htmlFor="uid">Game UID:</label>
              <input type="text" id="uid" value={f.uid} onChange={set("uid")} inputMode="numeric" required />
            </div>
            <div className="login_input">
              <label htmlFor="phone">M-Pesa Phone:</label>
              <input type="text" id="phone" value={f.phone} onChange={set("phone")} inputMode="tel" placeholder="0712 345 678" autoComplete="tel" />
            </div>
            <div className="login_input">
              <label htmlFor="email">Email Address:</label>
              <input type="email" id="email" value={f.email} onChange={set("email")} autoComplete="email" />
            </div>
            <div className="login_input">
              <label htmlFor="game">Main Game:</label>
              <select id="game" value={f.game} onChange={set("game")} className="pk_select">
                {Object.entries(GAMES).map(([k, g]) => (
                  <option key={k} value={k}>
                    {g.name}
                  </option>
                ))}
              </select>
            </div>
            {err && <p className="pk_error">{err}</p>}
            <div className="login_button">
              <button type="submit">CREATE PROFILE</button>
            </div>
            <p className="pk_small pk_muted mt-1">Saved on this device for the demo. Accounts with a password come with the database.</p>
          </form>
        </div>
      </div>
    </>
  );
}
