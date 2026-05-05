import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import clsx from 'clsx';
import styles from './Faq.module.css';

type FaqItem = {
  question: string;
  answer: string;
};

const faqs: FaqItem[] = [
  {
    question: 'Can I try Luminary for free?',
    answer: 'Yes! Our Starter plan is completely free forever. You can also start a 14-day free trial on any paid plan — no credit card required.',
  },
  {
    question: 'How does billing work?',
    answer: 'We bill monthly or annually (annual plans save you 20%). You can upgrade, downgrade, or cancel at any time. If you cancel, you keep access until the end of your billing period.',
  },
  {
    question: 'Is my data safe with Luminary?',
    answer: 'Absolutely. We are SOC 2 Type II certified and use AES-256 encryption for all data at rest. Your data is backed up daily and we never sell it to third parties.',
  },
  {
    question: 'Can I import data from other tools?',
    answer: 'Yes! We support CSV imports and direct integrations with Jira, Trello, Notion, Asana, GitHub, and more. Our support team can help with custom migration needs.',
  },
  {
    question: 'Do you offer discounts for startups or non-profits?',
    answer: 'We offer a 50% discount for eligible startups and non-profits. Contact our team with proof of eligibility and we will set you up right away.',
  },
  {
    question: 'What kind of support do you offer?',
    answer: 'Starter plans get community support. Pro plans include priority email support with a 4-hour response time. Enterprise plans get a dedicated account manager and 24/7 phone support.',
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (i: number) => {
    setOpenIndex(openIndex === i ? null : i);
  };

  return (
    <section className={styles.section} id="faq">
      <div className="container">
        <div className={styles.header}>
          <p className={styles.eyebrow}>Got questions?</p>
          <h2 className={styles.title}>Frequently asked questions</h2>
          <p className={styles.subtitle}>
            Can't find the answer you're looking for? <a href="#" className={styles.link}>Chat with our team</a>.
          </p>
        </div>

        <div className={styles.list}>
          {faqs.map((faq, i) => (
            <div key={i} className={clsx(styles.item, { [styles.openItem]: openIndex === i })}>
              <button
                className={styles.question}
                onClick={() => toggle(i)}
                aria-expanded={openIndex === i}
              >
                <span>{faq.question}</span>
                <ChevronDown
                  size={20}
                  className={clsx(styles.chevron, { [styles.chevronOpen]: openIndex === i })}
                />
              </button>
              <div className={clsx(styles.answer, { [styles.answerOpen]: openIndex === i })}>
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
