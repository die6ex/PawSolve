import {useState} from 'react';

interface AccordionItem {
  title: string;
  content: string;
}

interface AccordionProps {
  items: AccordionItem[];
}

const ChevronDown = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

export function Accordion({items}: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="accordion">
      {items.map((item, i) => (
        <div className="accordion-item" key={i}>
          <button
            className="accordion-trigger"
            onClick={() => toggle(i)}
            aria-expanded={openIndex === i}
          >
            {item.title}
            <ChevronDown />
          </button>
          <div className={`accordion-content${openIndex === i ? ' open' : ''}`}>
            <div className="accordion-content-inner">{item.content}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
