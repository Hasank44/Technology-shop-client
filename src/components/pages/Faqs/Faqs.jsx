import React, { useState } from "react";

const Faqs = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "1. What products do you sell?",
      answer:
        "We sell a wide range of technology products including smartphones, laptops, smart TVs, gaming accessories, and more.",
    },
    {
      question: "2. How can I track my order?",
      answer:
        "Once your order is shipped, you’ll receive an email and SMS with a tracking link so you can monitor your delivery in real-time.",
    },
    {
      question: "3. What is your return policy?",
      answer:
        "You can return any unused product within 7 days of delivery for a full refund or replacement, provided it meets our return conditions.",
    },
    {
      question: "4. Do you offer cash on delivery?",
      answer:
        "Yes, we offer cash on delivery (COD) for most locations across the country.",
    },
    {
      question: "5. How long does delivery take?",
      answer:
        "Delivery usually takes 2–5 business days depending on your location. Remote areas might take slightly longer.",
    },
    {
      question: "6. Are your products original?",
      answer:
        "Absolutely! We only sell 100% genuine and brand-authorized products.",
    },
    {
      question: "7. How can I contact customer support?",
      answer:
        "You can reach us via live chat, email (support@techshop.com), or our hotline number available 24/7.",
    },
    {
      question: "8. Can I cancel my order after placing it?",
      answer:
        "Yes, you can cancel your order before it has been shipped. Once shipped, cancellation won’t be possible.",
    },
    {
      question: "9. Do you provide product warranty?",
      answer:
        "Yes, most products come with a manufacturer warranty. The warranty period varies by product type and brand.",
    },
    {
      question: "10. How do I create an account?",
      answer:
        "Simply click on the 'Sign Up' button, fill in your basic details, and verify your email to activate your account.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="w-full h-auto mx-auto my-8 px-2 sm:px-4">
      <h2 className="text-2xl md:text-3xl font-bold text-center mb-6 text-gray-800">
        Frequently Asked Questions
      </h2>

      <div className="space-y-3">
        {faqs.map((faq, index) => (
          <div
            key={index}
            className="bg-white shadow-md rounded-xl border border-gray-200 overflow-hidden"
          >
            <button
              onClick={() => toggleFAQ(index)}
              className="w-full flex justify-between items-center text-left px-5 py-3 text-lg font-medium text-gray-800 hover:bg-gray-100 transition-all duration-300"
            >
              <span>{faq.question}</span>
              <span
                className={`transform transition-transform duration-300 ${
                  activeIndex === index ? "rotate-180" : "rotate-0"
                }`}
              >
                ▼
              </span>
            </button>
            {activeIndex === index && (
              <div className="px-5 pb-4 text-gray-600 text-base border-t border-gray-100 bg-gray-50 animate-fadeIn">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Faqs;
