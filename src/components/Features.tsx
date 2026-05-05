import { Zap, Shield, BarChart2, Users, RefreshCw, Globe } from 'lucide-react';
import styles from './Features.module.css';

type FeatureItem = {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  bg: string;
};

const features: FeatureItem[] = [
  {
    icon: <Zap size={24} />,
    title: 'Lightning Fast',
    description: 'Optimized workflows and intelligent automation shave hours off your daily routine. Move at the speed of thought.',
    color: '#6c63ff',
    bg: '#ede9fe',
  },
  {
    icon: <Shield size={24} />,
    title: 'Enterprise Security',
    description: 'SOC 2 Type II certified with end-to-end encryption. Your data stays yours — always safe, always private.',
    color: '#10b981',
    bg: '#d1fae5',
  },
  {
    icon: <BarChart2 size={24} />,
    title: 'Powerful Analytics',
    description: 'Real-time dashboards and AI-powered insights help you make data-driven decisions with confidence.',
    color: '#f59e0b',
    bg: '#fef3c7',
  },
  {
    icon: <Users size={24} />,
    title: 'Team Collaboration',
    description: 'Invite your whole team, assign roles, and collaborate in real-time with built-in comments and mentions.',
    color: '#3b82f6',
    bg: '#dbeafe',
  },
  {
    icon: <RefreshCw size={24} />,
    title: 'Smart Automation',
    description: 'Set up powerful workflows once and let Luminary handle the repetitive tasks automatically.',
    color: '#ec4899',
    bg: '#fce7f3',
  },
  {
    icon: <Globe size={24} />,
    title: '100+ Integrations',
    description: 'Connect with Slack, GitHub, Figma, Jira, Notion, and 100+ tools your team already loves.',
    color: '#14b8a6',
    bg: '#ccfbf1',
  },
];

export default function Features() {
  return (
    <section className={styles.features} id="features">
      <div className="container">
        <div className={styles.header}>
          <p className={styles.eyebrow}>Everything you need</p>
          <h2 className={styles.title}>Features built for modern teams</h2>
          <p className={styles.subtitle}>
            From solo founders to enterprise squads — Luminary adapts to how your team works best.
          </p>
        </div>

        <div className={styles.grid}>
          {features.map((feature) => (
            <div key={feature.title} className={styles.card}>
              <div
                className={styles.iconWrap}
                style={{ background: feature.bg, color: feature.color }}
              >
                {feature.icon}
              </div>
              <h3 className={styles.cardTitle}>{feature.title}</h3>
              <p className={styles.cardDesc}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
