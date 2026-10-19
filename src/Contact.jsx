import { useState } from "react";
import "./Contact.css";

function Contact() {

    const [submitted, setSubmitted] = useState(false);

    function handleSubmit(event) {
        event.preventDefault();

        setSubmitted(true);
    }

    return (
        <main className="contact-page">

            <section className="contact-hero">
                <h1>Contact Us</h1>
                <p>
                    Have a question? We'd love to hear from you.
                </p>
            </section>

            <section className="contact-content">

                <div className="contact-info">

                    <h2>Get in touch</h2>

                    <p>
                        Whether you have a question about our products,
                        your order, or becoming a retailer, send us a message.
                    </p>

                    <p>
                        We’ll get back to you as soon as possible.
                    </p>

                </div>

                <div className="contact-form">

                    {submitted ? (
                        <div className="contact-success">
                            <h2>Message Sent!</h2>
                            <p>
                                Thanks for contacting SkinForge.
                                We'll get back to you soon.
                            </p>
                        </div>
                    ) : (

                        <form onSubmit={handleSubmit}>

                            <label htmlFor="contact-name">
                                Name
                            </label>

                            <input
                                type="text"
                                id="contact-name"
                                required
                            />

                            <label htmlFor="contact-email">
                                Email
                            </label>

                            <input
                                type="email"
                                id="contact-email"
                                required
                            />

                            <label htmlFor="contact-message">
                                Message
                            </label>

                            <textarea
                                id="contact-message"
                                rows="6"
                                required
                            ></textarea>

                            <button
                                type="submit"
                                className="contact-submit-btn"
                            >
                                Send Message
                            </button>

                        </form>

                    )}

                </div>

            </section>

        </main>
    );
}

export default Contact;