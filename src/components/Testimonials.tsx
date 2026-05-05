import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import clsx from 'clsx';
import styles from './Testimonials.module.css';
import type { Testimonial } from '@/types';

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Chen',
    role: 'CTO',
    company: 'TechFlow Inc.',
    avatar: 'https://i.pravatar.cc/80?img=47',
    quote: "Luminary completely transformed how our engineering team operates. We ship 3x faster and our on-call incidents dropped by 60%. It's the backbone of our entire operation.",
    rating: 5,
  },
  {
    id: 2,
    name: 'Marcus Webb',
    role: 'Head of Product',
    company: 'GrowthBase',
    avatar: 'https://i.pravatar.cc/80?img=52',
    quote: "The analytics alone are worth 10x the price. We finally have visibility into what's actually moving the needle. Our product decisions are now data-driven instead of gut-driven.",
    rating: 5,
  },
  {
    id: 3,
    name: 'Priya Nair',
    role: 'Founder & CEO',
    company: 'LaunchPad Studio',
    avatar: 'https://i.pravatar.cc/80?img=44',
    quote: "As a solo founder, Luminary is like having an extra team member. The automation features save me 2+ hours every single day. I genuinely can't imagine running my business without it.",
    rating: 5,
  },
  {
    id: 4,
    name: 'David Kim',
    role: 'Engineering Manager',
    company: 'Vertex Systems',
    avatar: 'https://i.pravatar.cc/80?img=53',
    quote: "We evaluated 12 tools before choosing Luminary. The integration ecosystem is unmatched, and the customer support team goes above and beyond. Best decision we made this year.",
    rating: 5,
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);

  const prev = () => setActive((a) => (a === 0 ? testimonials.length - 1 : a - 1));
  const next = () => setActive((a) => (a === testimonials.length - 1 ? 0 : a + 1));

  return (
    <section className={styles.section} id="testimonials">
      <div className="container">
        <div className={styles.header}>
          <p className={styles.eyebrow}>What people say</p>
          <h2 className={styles.title}>Loved by teams everywhere</h2>
          <p className={styles.subtitle}>
            Don't just take our word for it — hear from the teams who use Luminary every day.
          </p>
        </div>

        <div className={styles.carousel}>
          <div className={styles.track}>
            {testimonials.map((t, i) => (
              <div
                key={t.id}
                className={clsx(styles.card, { [styles.activeCard]: i === active })}
                aria-hidden={i !== active}
              >
                <div className={styles.stars}>
                  {Array.from({ length: t.rating }).map((_, si) => (
                    <Star key={si} size={16} fill="var(--color-secondary)" color="var(--color-secondary)" />
                  ))}
                </div>
                <blockquote className={styles.quote}>"{t.quote}"</blockquote>
                <div className={styles.author}>
                  <img src={t.avatar} alt={t.name} className={styles.avatar} />
                  <div>
                    <p className={styles.name}>{t.name}</p>
                    <p className={styles.role}>{t.role} · {t.company}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.controls}>
            <button className={styles.arrowBtn} onClick={prev} aria-label="Previous">
              <ChevronLeft size={20} />
            </button>
            <div className={styles.dots}>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={clsx(styles.dot, { [styles.activeDot]: i === active })}
                  onClick={() => setActive(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button className={styles.arrowBtn} onClick={next} aria-label="Next">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
