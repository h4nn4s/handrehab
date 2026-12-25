import "./ContactForm.css";
import PageLayout from "./PageLayout";
import { useState } from "react";

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <PageLayout title="Kontakta oss" className="contact-form-page">

      <p className="contact-form-intro">
        Har du en fråga eller vill komma i kontakt med oss?
        Fyll i formuläret så återkommer vi.
      </p>

      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="contact-name">Namn *</label>
          <input
            id="contact-name"
            name="name"
            type="text"
            placeholder="Ditt namn"
            autoComplete="name"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="contact-email">E-postadress *</label>
          <input
            id="contact-email"
            name="email"
            type="email"
            placeholder="namn@exempel.se"
            autoComplete="email"
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="contact-phone">Telefonnummer</label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            placeholder="Ange telefonnummer"
            autoComplete="tel"
          />
        </div>

        <div className="form-field">
          <label htmlFor="contact-message">Meddelande *</label>
          <textarea
            id="contact-message"
            name="message"
            placeholder="Skriv ditt meddelande här..."
            rows="5"
            required
          />
        </div>

        <p className="contact-form-notice">
          Ange inte känsliga personuppgifter eller medicinska uppgifter
          i meddelandet.
        </p>

        <button type="submit" className="button">
          Skicka meddelande
        </button>
      </form>

      {submitted && (
        <p className="contact-form-feedback" role="status">
          Prototyp, inga uppgifter har skickats.
        </p>
      )}
    </PageLayout>
  );
}

export default ContactForm;
