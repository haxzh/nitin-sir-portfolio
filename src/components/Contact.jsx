import { useState } from "react";
import { ArrowUpRight, Mail, MapPin, Send } from "lucide-react";
import SectionHeading from "./SectionHeading";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [notice, setNotice] = useState("");
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setNotice("Please complete all fields.");
      return;
    }
    const subject = encodeURIComponent("Business enquiry from " + form.name);
    const body = encodeURIComponent("Name: " + form.name + "\nEmail: " + form.email + "\n\n" + form.message);
    window.location.href = "mailto:contact@drnittin.com?subject=" + subject + "&body=" + body;
    setNotice("Your email application should open with the enquiry prepared. Please send it from your email client.");
  };
  return <section className="contact-section section-pad" id="contact">
    <div className="contact-copy"><SectionHeading eyebrow="OPEN TO CONVERSATION" title={<>Let's build<br /><em>the future together.</em></>} text="For business partnerships, global developments and professional enquiries, start a conversation." />
      <div className="contact-detail"><Mail size={18} /><span><small>EMAIL</small><a href="mailto:contact@drnittin.com">contact@drnittin.com</a></span><ArrowUpRight size={16} /></div>
      <div className="contact-detail"><MapPin size={18} /><span><small>GLOBAL HEADQUARTERS</small><b>Dubai, United Arab Emirates</b></span></div>
    </div>
    <form className="contact-form" onSubmit={submit}><span className="eyebrow">SEND AN ENQUIRY</span>
      <label>Your name<input name="name" value={form.name} onChange={update} placeholder="Full name" autoComplete="name" /></label>
      <label>Email address<input name="email" type="email" value={form.email} onChange={update} placeholder="you@example.com" autoComplete="email" /></label>
      <label>Your message<textarea name="message" value={form.message} onChange={update} placeholder="Tell us a little about your enquiry..." rows="4" /></label>
      <button className="button button-gold" type="submit">Prepare enquiry <Send size={16} /></button>
      {notice && <p className="form-notice" role="status">{notice}</p>}
      <small className="form-note">This form uses your email application. It does not send information to a website server.</small>
    </form>
  </section>;
}
