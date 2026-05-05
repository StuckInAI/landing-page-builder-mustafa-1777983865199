import { Zap, Github, Twitter, Linkedin } from 'lucide-react';
import styles from './Footer.module.css';

type FooterColumn = {
  heading: string;
  links: { label: string; href: string }[];
};

const columns: FooterColumn[] = [
  {
    heading: 'Product',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Changelog', href: '#' },
      { label: 'Roadmap', href: '#' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Press', href: '#' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      { label: 'Documentation', href: '#' },
      { label: 'Help Center', href: '#' },
      { label: 'Integrations', href: '#' },
      { label: 'Status', href: '#' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Cookie Policy', href: '#' },
      { label: 'Security', href: '#' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.top}>
          <div className={styles.brand}>
            <a href="/" className={styles.logo}>
              <Zap size={24} className={styles.logoIcon} />
              <span>Luminary</span>
            </a>
            <p className={styles.tagline}>
              The all-in-one platform for modern teams to build, collaborate, and ship faster.
            </p>
            <div className={styles.socials}>
              <a href="#" className={styles.social} aria-label="GitHub"><Github size={18} /></a>
              <a href="#" className={styles.social} aria-label="Twitter"><Twitter size={18} /></a>
              <a href="#" className={styles.social} aria-label="LinkedIn"><Linkedin size={18} /></a>
            </div>
          </div>

          <div className={styles.columns}>
            {columns.map((col) => (
              <div key={col.heading} className={styles.column}>
                <h4 className={styles.colHeading}>{col.heading}</h4>
                <ul className={styles.colList}>
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className={styles.colLink}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copy}>
            © {new Date().getFullYear()} Luminary, Inc. All rights reserved.
          </p>
          <p className={styles.love}>
            Made with ❤️ for builders everywhere
          </p>
        </div>
      </div>
    </footer>
  );
}
