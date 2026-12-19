import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import { normalizeKePhone } from "@/lib/phone";
import { loadProfile } from "@/lib/profile";

// For the demo, "logging in" finds the profile saved on this device.
export default function Login() {
  const router = useRouter();
  const [who, setWho] = useState("");
  const [err, setErr] = useState("");
  const submit = (e) => {
    e.preventDefault();
    const p = loadProfile();
    const v = who.trim().toLowerCase();
    const match = p && (p.email?.toLowerCase() === v || (normalizeKePhone(v) && normalizeKePhone(p.phone) === normalizeKePhone(v)));
    if (match) router.push("/profile/");
    else setErr("No profile with that email or phone on this device yet.");
  };
  return (
    <>
      <Head>
        <title>Login | Play KE</title>
      </Head>
      <div className="login_page">
        <div className="login_form">
          <h2 data-aos="fade-down">Sign in to your account</h2>
          <form onSubmit={submit}>
            <div className="login_input">
              <label htmlFor="who">Email or Phone</label>
              <input type="text" id="who" value={who} onChange={(e) => setWho(e.target.value)} required />
            </div>
            {err && (
              <p className="pk_error">
                {err} <Link href="/auth/signup/">Create one</Link>.
              </p>
            )}
            <div className="login_button">
              <button type="submit">LOG IN</button>
            </div>
            <p className="pk_small pk_muted mt-1">
              New here? <Link href="/auth/signup/">Create your player profile</Link>.
            </p>
          </form>
        </div>
      </div>
    </>
  );
}
