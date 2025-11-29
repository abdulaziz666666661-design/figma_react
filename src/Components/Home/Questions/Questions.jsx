import React, { useState } from 'react'
import { FaPlus, FaMinus } from 'react-icons/fa'
import "./Questions.scss"

const faqData = [
  { id: 1, question: "What is StreamVibe?", answer: "StreamVibe is a streaming platform with lots of movies and shows." },
  { id: 2, question: "How do I sign up for StreamVibe?", answer: "You can sign up by creating an account using your email." },
  { id: 3, question: "What is the StreamVibe free trial?", answer: "StreamVibe offers a 7-day free trial for new users." },
  { id: 4, question: "How much does StreamVibe cost?", answer: "The platform offers different pricing plans." },
  { id: 5, question: "How do I contact StreamVibe customer support?", answer: "You can reach support via email or live chat." },
  { id: 6, question: "What content is available on StreamVibe?", answer: "Movies, series, documentaries and more." },
  { id: 7, question: "What are the StreamVibe payment methods?", answer: "We accept debit cards, credit cards, and PayPal." },
  { id: 8, question: "How can I watch StreamVibe?", answer: "You can watch on mobile, TV, laptop or tablet." },
];

const Questions = () => {

  const [openId, setOpenId] = useState(null);

  const toggle = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="home_blok3">

      <div className="blok3_text">
        <div className="text">
          <h1>Frequently Asked Questions</h1>
          <p>Got questions? We've got answers! Check out our FAQ section to find answers.</p>
        </div>
        <button>Ask a Question</button>
      </div>

      <div className="blok3_boxs">

        {faqData.map((item) => (
          <div key={item.id} className="booxs">
            <div className="boxs_box" onClick={() => toggle(item.id)} style={{ cursor: "pointer" }}>
              <div className="text">
                <h1>{String(item.id).padStart(2, '0')}</h1>
                <h2>{item.question}</h2>
              </div>

              {openId === item.id ? <FaMinus /> : <FaPlus />}
            </div>

            {/* Answer bo‘limi */}
            {openId === item.id && (
              <p className="answer">{item.answer}</p>
            )}

            <div className="line"></div>
          </div>
        ))}

      </div>

    </div>
  )
}

export default Questions;
