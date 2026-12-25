"use client";

import Link from "next/link";
import { useState } from "react";
import type { FormEvent } from "react";

type DemoMessage = {
  name: string;
  email: string;
  message: string;
  createdAt: string;
};

const STORAGE_KEY = "elvora-contact-demo";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "saved" | "error">("idle");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const entry: DemoMessage = {
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };
    if (!entry.name || !entry.email || !entry.message) return;

    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      const parsed: unknown = stored ? JSON.parse(stored) : [];
      const previous: DemoMessage[] = Array.isArray(parsed) ? parsed : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...previous, entry].slice(-50)));
      setStatus("saved");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
    }
  }

  return (
    <main>
      <div className="announcement">ELVORA • DESIGNED FOR THE JOURNEY</div>
      <div className="page-shell">
        <header className="site-header">
          <Link className="wordmark" href="/">ELVORA<span>®</span></Link>
          <nav aria-label="Main navigation">
            <Link href="/shop">Shop</Link><Link href="/about">Our story</Link><Link href="/faq">FAQ</Link>
          </nav>
          <Link className="header-cta" href="/cart">Your bag ↗</Link>
        </header>
        <section className="editorial-hero">
          <p className="kicker">WE WOULD LOVE TO HEAR FROM YOU</p>
          <h1>Let&apos;s talk about <em>the journey.</em></h1>
          <p>Questions about the brand concept or the collection? Send a message below.</p>
        </section>
        <section className="contact-layout">
          <form className="contact-form" onSubmit={submit}>
            <label>Your name<input required maxLength={120} value={name} onChange={(event) => { setName(event.target.value); setStatus("idle"); }} placeholder="Name" /></label>
            <label>Email address<input required type="email" maxLength={254} value={email} onChange={(event) => { setEmail(event.target.value); setStatus("idle"); }} placeholder="you@example.com" /></label>
            <label>Message<textarea required maxLength={4000} rows={5} value={message} onChange={(event) => { setMessage(event.target.value); setStatus("idle"); }} placeholder="How can we help?" /></label>
            <button className="button" type="submit">Save demo message ↗</button>
            {status === "saved" && <p className="contact-success" role="status">Saved in this browser preview only. No email was sent.</p>}
            {status === "error" && <p className="contact-success" role="alert">This browser could not save the demo message. Nothing was sent.</p>}
          </form>
          <aside className="contact-aside">
            <p className="kicker">CUSTOMER CARE</p><h2>Here to help.</h2>
            <p>Official customer support details will be added before the store opens. This contact form is a local demo and does not transmit information.</p>
            <Link href="/faq" className="text-link">Read common questions ↗</Link>
          </aside>
        </section>
        <footer className="site-footer">
          <div className="footer-top"><Link className="wordmark" href="/">ELVORA<span>®</span></Link><p>Designed for the Journey.</p><Link href="/shop">Shop the edit ↗</Link></div>
          <div className="footer-bottom"><span>© 2026 ELVORA · DEMONSTRATION</span><span>MADE FOR THE JOURNEY.</span></div>
        </footer>
      </div>
    </main>
  );
}
