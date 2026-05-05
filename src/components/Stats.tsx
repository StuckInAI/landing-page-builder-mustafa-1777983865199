import { useEffect, useRef, useState } from 'react';
import styles from './Stats.module.css';
import type { Stat } from '@/types';

const stats: Stat[] = [
  { value: '50K+', label: 'Active Users' },
  { value: '99.9%', label: 'Uptime SLA' },
  { value: '3×', label: 'Faster Delivery' },
  { value: '$2M+', label: 'Saved by Teams' },
];

export default function Stats() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className={styles.stats}>
      <div className={styles.bg} />
      <div className="container">
        <div className={styles.grid}>
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={styles.item}
              style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(20px)',
                transition: `opacity 0.5s ease ${i * 0.1}s, transform 0.5s ease ${i * 0.1}s`,
              }}
            >
              <p className={styles.value}>{stat.value}</p>
              <p className={styles.label}>{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
