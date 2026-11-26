import { useState } from 'react';
import { FiMail } from 'react-icons/fi';

const contactEmail = 'kobiowuq@gmail.com';

export default function Contact() {
  const [draftOpened, setDraftOpened] = useState(false);
  function openDraft(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Portfolio inquiry from ${fields.get('name').trim()}`);
    const body = encodeURIComponent(`Name: ${fields.get('name').trim()}\nEmail: ${fields.get('email').trim()}\n\n${fields.get('message').trim()}`);
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    setDraftOpened(true);
  }
  return (
    <section className="section-block contact-section" id="contact">
      <div className="shell contact-layout">
        <div id="collaboration">
          <p className="eyebrow"><span className="eyebrow-line" />Contact</p>
          <h2 className="section-title">Let’s work together<span>.</span></h2>
          <p>Have a backend problem, a platform to secure, or a role in mind? Tell me what you’re building.</p>
          <a className="contact-email" href={`mailto:${contactEmail}`}><FiMail />{contactEmail}</a>
        </div>
        <form className="contact-form" onSubmit={openDraft} onChange={() => setDraftOpened(false)}>
          <div className="contact-fields"><label>Name<input name="name" autoComplete="name" required /></label><label>Email<input name="email" type="email" autoComplete="email" required /></label></div>
          <label>Message<textarea name="message" rows="4" required /></label>
          <button type="submit" className="button button-blue"><FiMail />Open email draft</button>
          {draftOpened && <p role="status">Finish sending in your email app. You can also email {contactEmail} directly.</p>}
        </form>
      </div>
    </section>
  );
}
