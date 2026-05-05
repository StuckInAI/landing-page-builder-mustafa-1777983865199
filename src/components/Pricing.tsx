import { Check } from 'lucide-react';
import clsx from 'clsx';
import styles from './Pricing.module.css';
import type { PricingPlan } from '@/types';

const plans: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 0,
    period: 'forever',
    description: 'Perfect for individuals and small projects getting started.',
    features: [
      'Up to 3 projects',
      '5 team members',
      'Basic analytics',
      '5GB storage',
      'Community support',
    ],
    isPopular: false,
    ctaLabel: 'Get started free',
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 29,
    period: 'month',
    description: 'For growing teams that need more power and flexibility.',
    features: [
      'Unlimited projects',
      'Up to 25 team members',
      'Advanced analytics',
      '100GB storage',
      'Priority email support',
      'Custom integrations',
      'Automation workflows',
    ],
    isPopular: true,
    ctaLabel: 'Start Pro trial',
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 99,
    period: 'month',
    description: 'For large organizations that need enterprise-grade solutions.',
    features: [
      'Unlimited everything',
      'Unlimited team members',
      'AI-powered insights',
      '1TB storage',
      'Dedicated support',
      'SSO & SAML',
      'SLA guarantee',
      'Custom contracts',
    ],
    isPopular: false,
    ctaLabel: 'Contact sales',
  },
];

export default function Pricing() {
  return (
    <section className={styles.section} id="pricing">
      <div className="container">
        <div className={styles.header}>
          <p className={styles.eyebrow}>Simple pricing</p>
          <h2 className={styles.title}>Plans that scale with you</h2>
          <p className={styles.subtitle}>
            Start free, upgrade when you need it. No hidden fees, no surprises.
          </p>
        </div>

        <div className={styles.grid}>
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={clsx(styles.card, { [styles.popularCard]: plan.isPopular })}
            >
              {plan.isPopular && (
                <div className={styles.popularBadge}>Most Popular</div>
              )}
              <div className={styles.planHeader}>
                <h3 className={styles.planName}>{plan.name}</h3>
                <div className={styles.price}>
                  {plan.price === 0 ? (
                    <span className={styles.priceValue}>Free</span>
                  ) : (
                    <>
                      <span className={styles.currency}>$</span>
                      <span className={styles.priceValue}>{plan.price}</span>
                      <span className={styles.period}>/{plan.period}</span>
                    </>
                  )}
                </div>
                <p className={styles.planDesc}>{plan.description}</p>
              </div>

              <ul className={styles.featureList}>
                {plan.features.map((feature) => (
                  <li key={feature} className={styles.featureItem}>
                    <Check size={16} className={styles.checkIcon} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#"
                className={clsx(styles.cta, { [styles.popularCta]: plan.isPopular })}
              >
                {plan.ctaLabel}
              </a>
            </div>
          ))}
        </div>

        <p className={styles.note}>
          All plans include a 14-day free trial. No credit card required.
        </p>
      </div>
    </section>
  );
}
