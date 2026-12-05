import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FaFacebookF, FaGithub, FaInstagram, FaLinkedinIn, FaMugHot, FaWhatsapp, FaXTwitter } from "react-icons/fa6";
import { Reveal } from "./motion";

const socials = [
  { href: "https://wa.me/94718823065", label: "WhatsApp", Icon: FaWhatsapp },
  { href: "https://github.com/Pamudu2002", label: "GitHub", Icon: FaGithub },
  { href: "https://www.linkedin.com/in/pamudu-chandeepa", label: "LinkedIn", Icon: FaLinkedinIn },
  { href: "https://www.instagram.com/pamudu_chandeepa", label: "Instagram", Icon: FaInstagram },
  { href: "https://www.facebook.com/share/1JJcP3BUPw/", label: "Facebook", Icon: FaFacebookF },
  { href: "https://x.com/PamuduChandeepa", label: "X", Icon: FaXTwitter },
  { href: "https://buymeacoffee.com/pamudu_chandeepa", label: "Buy me a coffee", Icon: FaMugHot },
];

// EmailJS keys are public by design; they only allow sending this template.
const EMAILJS = { service: "service_dxhj1ga", template: "template_w0av6rf", key: "uEJ4A8kSn_96SwA-j" };

function ContactForm() {
  const form = useRef(null);
  const [state, setState] = useState("idle");

  const send = async (event) => {
    event.preventDefault();
    setState("sending");
    try {
      await emailjs.sendForm(EMAILJS.service, EMAILJS.template, form.current, EMAILJS.key);
      form.current.reset();
      setState("sent");
    } catch {
      setState("failed");
    }
  };

  return (
    <form ref={form} className="note" onSubmit={send}>
      <label>
        Your name
        <input name="user_name" autoComplete="name" required />
      </label>
      <label>
        Your email
        <input name="user_email" type="email" autoComplete="email" required />
      </label>
      <label>
        Message
        <textarea name="message" rows={4} required />
      </label>
      <button className="pill go" disabled={state === "sending"}>
        {state === "sending" ? "Sending…" : "Send message"}
      </button>
      <p role="status">
        {state === "sent" && "Thanks, your message was sent."}
        {state === "failed" && "Your message couldn’t be sent. Please email me instead."}
      </p>
    </form>
  );
}

export default function Contact() {
  return (
    <footer className="end" id="contact">
      <p className="mono label">
        <i />
        Contact
      </p>
      <Reveal as="h2">Let’s talk.</Reveal>
      <div className="reach">
        <div>
          <a className="mail" href="mailto:pclokuhewa@gmail.com">
            pclokuhewa@gmail.com
          </a>
          <p className="lead">
            Have a project in mind or want to work together? I’d love to hear from you. Send a message, email me, or call{" "}
            <a href="tel:+94718823065">+94 71 882 3065</a>.
          </p>
          <ul className="socials">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  <Icon aria-hidden="true" />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <ContactForm />
      </div>
      <div className="foot">
        <span>© {new Date().getFullYear()} Pamudu Chandeepa</span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
