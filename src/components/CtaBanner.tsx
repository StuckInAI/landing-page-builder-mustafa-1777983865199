import { ArrowRight } from 'lucide-react';
import styles from './CtaBanner.module.css';

export default function CtaBanner() {
  return (
    <section className={styles.section}>
      <div className={styles.bg} />
      <div className="container">
        <div className={styles.inner}>
          <div className={styles.content}>
            <h2 className={styles.title}>
              Ready to supercharge
              <br /> your team?
            </h2>
            <p className={styles.subtitle}>
              Join 50,000+ teams already using Luminary.
              Start free — no credit card needed.
            </p>
          </div>
          <div className={styles.actions}>
            <a href="#" className={styles.primaryBtn}>
              Start for free
              <ArrowRight size={18} />
            </a>
            <a href="#" className={styles.secondaryBtn}>
              Schedule a demo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
