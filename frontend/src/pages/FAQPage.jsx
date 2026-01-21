import React, { useState } from "react";
import "./FAQPage.css";

const faqs = [
  {
    question: "What is Stakeholder Name?",
    answer:
      "• Stakeholder Name is the name of an individual or group who can influence or be influenced by the organization’s activities, products, services, or performance.",
  },
  {
    question: "What is Role / Position / Institution?",
    answer:
      "• Role / Position / Institution refers to the official position, job title, or organization/institution where the stakeholder is affiliated.",
  },
  {
    question: "What is Stakeholder Type?",
    answer:
      "• Stakeholder Type is the stakeholder's category based on their role, for example:\n  - government\n  - community\n  - NGO\n  - company\n  - indigenous group",
  },
  {
    question: "What is Engagement Category?",
    answer:
      "• Engagement Category classifies stakeholders based on their level of influence, impact, interest, and engagement urgency.\n" +
      "1. Primary\n" +
      "   - Stakeholders who are directly impacted or have high influence, power, or control over project success.\n" +
      "   - There is usually mutual dependency or high risk if their interests are not met.\n" +
      "   - Engagement should be ongoing, proactive, and strategic.\n" +
      "2. Secondary\n" +
      "   - Stakeholders with moderate influence or impact; may serve as supporter, regulator, advisor, or monitor.\n" +
      "   - No direct decision-making power.\n" +
      "   - Engagement is periodic or issue-based.\n" +
      "3. Tertiary\n" +
      "   - Stakeholders with low direct influence or impact; important for reputation, symbolic value, or long-term strategy.\n" +
      "   - Engagement is representative, periodic, or goodwill-based.",
  },
  {
    question: "What is Location?",
    answer:
      "• Location is the geographical area where the stakeholder is based or operates their activities.",
  },
  {
    question: "What is Contact?",
    answer: "• Contact refers to relevant information for communication, such as phone number or email.",
  },
  {
    question: "What is Engagement Priority?",
    answer: "• Engagement Priority refers to the urgency or importance of engaging with this stakeholder.",
  },
  {
    question: "What is Engagement Relevance?",
    answer:
      "• Engagement Relevance measures how much influence or impact the stakeholder has on the project or organizational activities.",
  },
  {
    question: "What is Engagement Frequency?",
    answer: "• Engagement Frequency describes how often you interact or communicate with the stakeholder.",
  },
  {
    question: "What is Engagement Strategy?",
    answer:
      "• Engagement Strategy is the method or approach used to build, maintain, and manage stakeholder relationships.",
  },
  {
    question: "What are Key Concerns?",
    answer:
      "• Key Concerns are the main issues, expectations, or worries raised by stakeholders during engagement.",
  },
  {
    question: "What is a Mitigation Plan?",
    answer:
      "• Mitigation Plan is the actions or efforts planned to address and respond to stakeholder issues and concerns.",
  },
  {
    question: "What is the Objective?",
    answer: "• Objective is the purpose or result you want to achieve by engaging with the stakeholder.",
  },
  {
    question: "What is the Recommended Focal Point?",
    answer:
      "• Recommended Focal Point is the main person recommended to be the liaison or contact for stakeholder relations.",
  },
  {
    question: "What is a Backup / Support Focal Point?",
    answer:
      "• Backup / Support Focal Point is a supporting or backup person who can help or substitute for the main focal point if needed.",
  },
  {
    question: "What is a Re-engagement Trigger?",
    answer:
      "• Re-engagement Trigger refers to a condition or event requiring renewed stakeholder engagement.",
  },
  {
    question: "What are Trigger Reasons?",
    answer:
      "• Trigger Reasons are the explanations or background causes that make re-engagement with stakeholders necessary.",
  },
  // Tambahkan pertanyaan lainnya jika perlu
];

export default function FaqModal() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-container">
      <h2>Frequently Asked Question</h2>
      <ul className="faq-list">
        {faqs.map((faq, index) => (
          <li key={index} className="faq-question">
            <div
              tabIndex={0}
              role="button"
              onClick={() => toggle(index)}
              onKeyDown={(e) =>
                (e.key === "Enter" || e.key === " ") && toggle(index)
              }
              className="faq-question-header"
            >
              <span>{faq.question}</span>
              <span
                className={`faq-arrow ${openIndex === index ? "open" : ""}`}
                aria-hidden="true"
              >
                ▼
              </span>
            </div>

            {openIndex === index && (
              <div className="faq-answer-wrapper">
                <div className="faq-blur">
                  {faq.answer.split("\n").map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
