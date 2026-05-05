import { ArrowRight, Play, Star } from 'lucide-react';
import styles from './Hero.module.css';

export default function Hero() {
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className={styles.hero}>
      <div className={styles.bgOrb1} />
      <div className={styles.bgOrb2} />
      <div className={styles.bgOrb3} />

      <div className="container">
        <div className={styles.content}>
          <div className={styles.badge}>
            <Star size={14} fill="currentColor" />
            <span>Trusted by 50,000+ teams worldwide</span>
          </div>

          <h1 className={styles.heading}>
            Build faster,
            <br />
            <span className={styles.headingGradient}>ship smarter.</span>
          </h1>

          <p className={styles.subheading}>
            Luminary is the all-in-one platform that empowers your team to move
            faster, collaborate seamlessly, and deliver exceptional results — without the chaos.
          </p>

          <div className={styles.actions}>
            <a
              href="#pricing"
              className={styles.primaryBtn}
              onClick={(e) => handleScroll(e, '#pricing')}
            >
              Start for free
              <ArrowRight size={18} />
            </a>
            <a href="#" className={styles.secondaryBtn}>
              <span className={styles.playIcon}>
                <Play size={14} fill="currentColor" />
              </span>
              Watch demo
            </a>
          </div>

          <div className={styles.socialProof}>
            <div className={styles.avatars}>
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className={styles.avatar} style={{ backgroundImage: `url(https://i.pravatar.cc/40?img=${i + 10})`, backgroundSize: 'cover' }} />
              ))}
            </div>
            <div className={styles.proofText}>
              <div className={styles.stars}>
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} size={14} fill="var(--color-secondary)" color="var(--color-secondary)" />
                ))}
              </div>
              <span>4.9/5 from 2,000+ reviews</span>
            </div>
          </div>
        </div>

        <div className={styles.visual}>
          <div className={styles.card}>
            <div className={styles.cardHeader}>
              <div className={styles.dot} style={{ background: '#ff5f57' }} />
              <div className={styles.dot} style={{ background: '#febc2e' }} />
              <div className={styles.dot} style={{ background: '#28c840' }} />
              <span className={styles.cardTitle}>Project Dashboard</span>
            </div>
            <div className={styles.cardBody}>
              <div className={styles.statRow}>
                <StatCard label="Tasks Done" value="142" trend="+12%" color="var(--color-primary)" />
                <StatCard label="Team Velocity" value="98%" trend="+5%" color="var(--color-success)" />
              </div>
              <div className={styles.progressSection}>
                <p className={styles.progressLabel}>Sprint Progress</p>
                <div className={styles.progressBar}>
                  <div className={styles.progressFill} style={{ width: '72%' }} />
                </div>
                <span className={styles.progressPct}>72%</span>
              </div>
              <div className={styles.taskList}>
                {[
                  { label: 'Design system v2', done: true },
                  { label: 'API integration', done: true },
                  { label: 'Mobile beta launch', done: false },
                  { label: 'Performance audit', done: false },
                ].map((task) => (
                  <div key={task.label} className={styles.taskItem}>
                    <div className={clsx(styles.checkbox, task.done && styles.checked)} />
                    <span className={task.done ? styles.taskDone : ''}>{task.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className={styles.floatingBadge1}>
            <span className={styles.floatIcon}>🚀</span>
            <div>
              <p className={styles.floatTitle}>Ship Rate</p>
              <p className={styles.floatValue}>3× faster</p>
            </div>
          </div>

          <div className={styles.floatingBadge2}>
            <span className={styles.floatIcon}>✅</span>
            <div>
              <p className={styles.floatTitle}>New milestone</p>
              <p className={styles.floatValue}>Just deployed!</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import clsx from 'clsx';

type StatCardProps = {
  label: string;
  value: string;
  trend: string;
  color: string;
};

function StatCard({ label, value, trend, color }: StatCardProps) {
  return (
    <div className={styles.statCard} style={{ borderTop: `3px solid ${color}` }}>
      <p className={styles.statLabel}>{label}</p>
      <p className={styles.statValue}>{value}</p>
      <p className={styles.statTrend} style={{ color }}>{trend}</p>
    </div>
  );
}
