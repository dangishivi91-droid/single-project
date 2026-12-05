import { useState } from 'react';
import { ArrowRight, Check, Instagram, Mail, MapPin } from 'lucide-react';

const contactCss = `
.mero-contact{font-family:'DM Sans',sans-serif;color:#282d26;min-height:68vh;padding:30px 0 60px}.mero-contact *{box-sizing:border-box}.contact-breadcrumb{font-size:8px;letter-spacing:1.3px;color:#8a8c83;margin-bottom:29px}.contact-breadcrumb span{padding:0 8px;color:#b6b7ae}.contact-layout{display:grid;grid-template-columns:1fr .95fr;gap:10%;padding:28px 5% 45px}.contact-copy .contact-eyebrow{font-size:8px;letter-spacing:1.7px;color:#85877d}.contact-copy h1{font:500 clamp(44px,5vw,62px)/1.04 'Playfair Display',serif;letter-spacing:-1px;margin:15px 0}.contact-copy h1 em{font-weight:500;color:#78856f}.contact-intro{max-width:350px;font-size:10px;line-height:1.9;color:#7b7e75;margin-bottom:27px}.contact-detail{display:flex;align-items:flex-start;gap:12px;margin:18px 0;color:#56604f}.contact-detail>span{display:flex;flex-direction:column;gap:5px}.contact-detail small{font-size:7px;letter-spacing:1.35px;color:#92948a}.contact-detail a,.contact-detail p{margin:0;text-decoration:none;font-size:10px;color:#50554a}.contact-social{display:inline-flex;align-items:center;gap:9px;margin-top:18px;padding-top:17px;border-top:1px solid #e7e6df;text-decoration:none;font-size:9px;color:#5a6254}.contact-form-wrap{background:#eeeee7;padding:29px 31px;min-height:395px;display:flex;align-items:center}.contact-form{width:100%;display:flex;flex-direction:column}.contact-form h2{font:500 25px 'Playfair Display',serif;margin:0 0 20px}.contact-form label{font-size:9px;color:#555950;margin:0 0 7px}.contact-form input,.contact-form textarea{width:100%;border:1px solid #dfdfd7;background:#f8f7f3;padding:11px;margin-bottom:14px;font-size:10px;outline:none;resize:vertical;color:#282d26}.contact-form input:focus,.contact-form textarea:focus{border-color:#89937e}.contact-send{background:#43513e;color:white;border:0;display:flex;gap:20px;align-items:center;justify-content:center;padding:13px;font-size:10px;margin-top:3px}.contact-send:hover{background:#303e2c}.contact-success{text-align:center;width:100%}.contact-success-icon{width:42px;height:42px;margin:0 auto 16px;border-radius:50%;display:grid;place-items:center;background:#dfe4d9;color:#43513e}.contact-success h2{font:500 25px 'Playfair Display',serif;margin:0 0 8px}.contact-success p{font-size:10px;color:#81847a}.contact-another{border:0;border-bottom:1px solid #92968a;background:none;padding:0 0 5px;font-size:9px;color:#4b5247}
@media(max-width:650px){.mero-contact{padding-top:23px}.contact-breadcrumb{margin-bottom:18px}.contact-layout{grid-template-columns:1fr;gap:26px;padding:18px 0 35px}.contact-copy h1{font-size:52px}.contact-intro{max-width:440px}.contact-form-wrap{padding:23px 20px;min-height:360px}}
`;

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <main className="shop-content mero-contact">
      <style>{contactCss}</style>
      <div className="contact-breadcrumb">HOME <span>/</span> CONTACT</div>
      <section className="contact-layout">
        <div className="contact-copy">
          <span className="contact-eyebrow">WE’RE HERE FOR YOU</span>
          <h1>Let’s have a<br /><em>little chat.</em></h1>
          <p className="contact-intro">Questions about a piece, an order, or just want to say hello? Send us a note. A real person from our small team will get back to you.</p>
          <div className="contact-detail"><Mail size={16} /><span><small>EMAIL US</small><a href="mailto:hello@mero.store">hello@mero.store</a></span></div>
          <div className="contact-detail"><MapPin size={16} /><span><small>STUDIO HOURS</small><p>Monday–Friday · 9am–5pm</p></span></div>
          <a className="contact-social" href="https://instagram.com" target="_blank" rel="noreferrer"><Instagram size={15} /> Find us on Instagram <ArrowRight size={14} /></a>
        </div>

        <div className="contact-form-wrap">
          {sent ? (
            <div className="contact-success" role="status">
              <span className="contact-success-icon"><Check size={19} /></span>
              <h2>Thanks for the note.</h2>
              <p>Your message is ready. We’ll be in touch soon.</p>
              <button className="contact-another" onClick={() => setSent(false)}>Send another message</button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <h2>Drop us a line</h2>
              <label htmlFor="mero-contact-name">Your name</label>
              <input id="mero-contact-name" name="name" placeholder="Name" autoComplete="name" required />
              <label htmlFor="mero-contact-email">Email address</label>
              <input id="mero-contact-email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required />
              <label htmlFor="mero-contact-message">What’s on your mind?</label>
              <textarea id="mero-contact-message" name="message" rows="4" placeholder="Write us a little note…" required />
              <button className="contact-send" type="submit">Send your note <ArrowRight size={15} /></button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
