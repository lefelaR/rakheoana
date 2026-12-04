import React, { useState } from "react";
import ContactInformation from "components/atoms/contactInformation";
import LazyLoad from "components/molecules/LazyLoad";
import Layout from "components/layouts/frontendLayout";
import Email from "models/email.model";
import { sendEmail } from "services/mailServices";

type FormStatus = {
  type: "success" | "error";
  text: string;
};

const Contact = () => {
  const [item, setItem] = useState<Email>(() => new Email());
  const [status, setStatus] = useState<FormStatus | null>(null);
  const [sending, setSending] = useState(false);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;
    setItem((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (sending) {
      return;
    }

    const name = item.name?.trim() ?? "";
    const email = item.email?.trim() ?? "";
    const message = item.message?.trim() ?? "";
    if (!name || !email || !message) {
      setStatus({ type: "error", text: "Name, email, and a message are required." });
      return;
    }

    setSending(true);
    setStatus(null);
    try {
      await sendEmail({ name, email, message });
      setItem(new Email());
      setStatus({
        type: "success",
        text: "Message sent. A confirmation is on its way to your inbox.",
      });
    } catch (error) {
      setStatus({
        type: "error",
        text:
          error instanceof Error
            ? error.message
            : "The message could not be sent. Try again in a moment.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <Layout>    <section id="contact" className="contact-area pt-125 pb-130 ">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="section-title text-center pb-25">
              <h2 className="title">Get In Touch</h2>
              <p></p>
            </div>
          </div>
        </div>
        <ContactInformation />
        <div className="row">
          <div className="col-lg-6">
            <div className="contact-form pt-30">
              <form id="contact-form" onSubmit={handleSubmit}>
                <div className="single-form">
                  <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    aria-label="Name"
                    value={item.name}
                    onChange={handleChange}
                    required
                    disabled={sending}
                  />
                </div>

                <div className="single-form">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    aria-label="Email"
                    value={item.email}
                    onChange={handleChange}
                    required
                    disabled={sending}
                  />
                </div>
                <div className="single-form">
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    cols={50}
                    placeholder="Message"
                    aria-label="Message"
                    value={item.message}
                    onChange={handleChange}
                    required
                    disabled={sending}
                  ></textarea>
                </div>
                <p
                  className={status ? `form-message ${status.type}` : "form-message"}
                  role="status"
                >
                  {status?.text ?? ""}
                </p>
                <div className="single-form">
                  <input
                    className="main-btn"
                    type="submit"
                    name="submit"
                    value={sending ? "Sending..." : "Send Message"}
                    disabled={sending}
                  />
                </div>
              </form>
            </div>
          </div>

          <div className="col-lg-6">
            <LazyLoad intrinsicSize="500px">
            <div className="contact-map mt-60">
              <div className="gmap_canvas">
                <iframe
                  width="600"
                  height="500"
                  id="gmap_canvas"
                  src="https://www.google.com/maps/embed?pb=!1m10!1m8!1m3!1d6616.63711605911!2d18.4686462!3d-33.9843505!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sza!4v1614435543472!5m2!1sen!2sza"
                  style={{ border: "0" }}
                  loading="lazy"
                ></iframe>
              </div>
            </div>
            </LazyLoad>
          </div>
        </div>
      </div>
    </section>
    </Layout>
  );
};

export default Contact;
