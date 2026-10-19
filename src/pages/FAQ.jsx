import { useState } from "react";
import "./FAQ.css";

function FAQ() {

    const [openQuestion, setOpenQuestion] = useState(null);

    const faqs = [
        {
            question: "What are device skins?",
            answer:
                "Device skins are thin adhesive coverings designed to protect and personalize your device without adding significant bulk."
        },
        {
            question: "Will the skin leave residue?",
            answer:
                "Our skins are designed to be removed cleanly when installed and removed correctly."
        },
        {
            question: "Are the skins reusable?",
            answer:
                "No. Once a skin has been applied and removed, we recommend using a new skin for the best fit and finish."
        },
        {
            question: "How do I install a skin?",
            answer:
                "Clean your device thoroughly, align the skin carefully with the device edges and camera openings, then apply it gradually while smoothing out any bubbles."
        },
        {
            question: "Do you offer skins for other devices?",
            answer:
                "We are continuously expanding our catalog. Check the Shop page for currently available devices and products."
        },
        {
            question: "Do you offer wholesale pricing?",
            answer:
                "Yes. Retailers can contact us to learn more about wholesale pricing and retailer opportunities."
        }
    ];

    function toggleQuestion(index) {
        setOpenQuestion(
            openQuestion === index ? null : index
        );
    }

    return (
        <main className="faq-page">

            <section className="faq-hero">

                <h1>Frequently Asked Questions</h1>

                <p>
                    Everything you need to know about SkinForge.
                </p>

            </section>

            <section className="faq-content">

                {faqs.map((faq, index) => (

                    <div
                        className="faq-item"
                        key={index}
                    >

                        <button
                            className="faq-question"
                            onClick={() => toggleQuestion(index)}
                        >
                            <span>{faq.question}</span>

                            <span>
                                {openQuestion === index ? "−" : "+"}
                            </span>
                        </button>

                        {openQuestion === index && (
                            <div className="faq-answer">
                                <p>{faq.answer}</p>
                            </div>
                        )}

                    </div>

                ))}

            </section>

        </main>
    );
}

export default FAQ;