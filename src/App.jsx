import { useState } from 'react'


function App() {
    const faqData = [
    {
      question: "What is React?",
      answer: "React is a JavaScript library for building user interfaces."
    },
    {
      question: "How does useState work?",
      answer:
        "useState is a React Hook that allows you to add state to a functional component."
    },
    {
      question: "What is an Accordion?",
      answer:
        "An accordion is a UI element that lets users expand/collapse sections of content."
    }
  ];
  return (
    <>
    <div class="container">
     <div className="accordion">
      <h2>Accordion / FAQ</h2>
      {faqData.map((item, index) => (
        <AccordionItem key={index} {...item} />
      ))}
    </div> 
    </div> 
    </>
  )
}

export default App;


function AccordionItem({ question, answer }) {
  const[isOpen, setIsOpen] = useState(false);
  return(
    <>
      <div className="accordion-item">
      <button className="accordion-question" onClick={() => setIsOpen(!isOpen)}>
        {question}
        <span className={`arrow ${isOpen ? "open" : ""}`}>▼</span>
      </button>
      <div className={`accordion-answer ${isOpen ? "open" : ""}`}>
        <p>{answer}</p>
      </div>
    </div>
    </>
  );
};