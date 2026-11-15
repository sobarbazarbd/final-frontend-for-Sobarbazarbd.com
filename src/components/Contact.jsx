"use client";
import React from "react";
import Link from "next/link";
import styles from "./contact-page.module.css";

const Icon = ({ type }) => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
{type === "phone" ? <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 5.2 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.7l-1.3 1.3a16 16 0 0 0 4.6 4.6l1.3-1.3a2 2 0 0 1 1.7-.6l3 .5a2 2 0 0 1 1.7 2Z" /> : type === "mail" ? <><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m3 6 9 7 9-7" /></> : type === "pin" ? <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></> : type === "arrow" ? <path d="M4 12h16m-6-6 6 6-6 6" /> : <><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8A8.5 8.5 0 0 1 8.7 4a8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.4Z" /><path d="M8 12h8M8 8h5" /></>}
</svg>;

export default function Contact() {
 const sendMessage = (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const text = `Hello SobarbazarBD!\n\nName: ${data.get("name")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone") || "Not provided"}\nTopic: ${data.get("subject")}\n\n${data.get("message")}`;
  window.open(`https://wa.me/8801348080750?text=${encodeURIComponent(text)}`, "_blank", "noopener,noreferrer");
 };
 return <main className={styles.page}>
  <div className={styles.container}>
   <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>Contact us</span></nav>
   <header className={styles.hero}>
    <div><span className={styles.eyebrow}>LET’S TALK</span><h1>A little help.<br /><em>A better shopping experience.</em></h1><p>Questions about an order, a product, or selling with us?<br className={styles.desktopBreak} /> We’re here to help you find the next step.</p></div>
    <a className={styles.heroLink} href="https://wa.me/8801348080750" target="_blank" rel="noopener noreferrer"><span className={styles.heroIcon}><Icon type="chat" /></span><span><small>Prefer a quick conversation?</small><strong>Chat with us on WhatsApp <Icon type="arrow" /></strong></span></a>
   </header>
   <div className={styles.layout}>
    <aside className={styles.info}>
     <span className={styles.eyebrow}>GET IN TOUCH</span><h2>We’d love to hear<br />from you.</h2><p>Choose the way that works best for you.</p>
     <div className={styles.contactItem}><span className={styles.icon}><Icon type="phone" /></span><div><h3>Give us a call</h3><a href="tel:+8801348080750">+880 1348-080750</a><a href="tel:+8801713332003">+880 1713-332003</a></div></div>
     <div className={styles.contactItem}><span className={styles.icon}><Icon type="mail" /></span><div><h3>Drop us an email</h3><a href="mailto:support24@sobarbazarbd.com">support24@sobarbazarbd.com</a></div></div>
     <div className={styles.contactItem}><span className={styles.icon}><Icon type="pin" /></span><div><h3>Our address</h3><p>Muktijoddha K S Tower,<br />Sector-12, Uttara, Dhaka</p><a className={styles.direction} href="https://www.google.com/maps/search/?api=1&query=Muktijoddha+K+S+Tower+Sector+12+Uttara+Dhaka" target="_blank" rel="noopener noreferrer">Get directions <Icon type="arrow" /></a></div></div>
     <div className={styles.seller}><span>Grow with SobarbazarBD</span><p>Want to bring your products to our marketplace?</p><Link href="/become-seller">Become a seller <Icon type="arrow" /></Link></div>
    </aside>
    <section className={styles.formPanel} aria-labelledby="contact-form-title">
     <div className={styles.formHeading}><span className={styles.formIcon}><Icon type="chat" /></span><div><h2 id="contact-form-title">How can we help?</h2><p>Tell us a little about what you need.</p></div></div>
     <form onSubmit={sendMessage}>
      <div className={styles.fields}>
       <label>Full name <span>*</span><input name="name" autoComplete="name" placeholder="Your full name" required maxLength={100} /></label>
       <label>Email address <span>*</span><input name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} /></label>
       <label>Phone number <small>(optional)</small><input name="phone" type="tel" autoComplete="tel" placeholder="01XXXXXXXXX" maxLength={25} /></label>
       <label>What’s this about? <span>*</span><select name="subject" required defaultValue=""><option value="" disabled>Select a topic</option><option>Order support</option><option>Product enquiry</option><option>Delivery & returns</option><option>Seller support</option><option>Something else</option></select></label>
       <label className={styles.message}>Your message <span>*</span><textarea name="message" placeholder="How can we help you today? Include your order number if you have one." required minLength={10} maxLength={2500} rows={5} /></label>
      </div>
      <div className={styles.formBottom}><p>Your message will open in WhatsApp.<br />Review it there, then tap send.</p><button type="submit">Continue to WhatsApp <Icon type="arrow" /></button></div>
     </form>
    </section>
   </div>
   <section className={styles.quickHelp}><div><span className={styles.eyebrow}>A GOOD PLACE TO START</span><h2>Looking for something else?</h2></div><Link href="/dashboard">My account <Icon type="arrow" /></Link><Link href="/shop">Explore products <Icon type="arrow" /></Link><Link href="/vendor">Find a store <Icon type="arrow" /></Link></section>
  </div>
 </main>;
}
