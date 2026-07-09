import Link from 'next/link';
import { Moon, ArrowLeft } from 'lucide-react';
import styles from '../packages.module.css';

export const metadata = {
  title: 'Umrah Packages | Royal Travel Services',
  description: 'Premium Umrah packages with luxury accommodations, guided tours, and complete travel arrangements.',
};

const umrahPackages = [
  {
    title: 'Economy Umrah',
    duration: '15 Days',
    description: 'A thoughtfully planned spiritual journey with comfortable accommodations near the Haram.',
    features: [
      'Return airfare',
      '3-star hotel near Haram',
      'Visa processing assistance',
      'Ground transportation',
      'Group ziyarat tours',
    ],
  },
  {
    title: 'Standard Umrah',
    duration: '21 Days',
    description: 'An elevated experience with premium stays and personalized guidance throughout your pilgrimage.',
    features: [
      'Return airfare',
      '4-star hotel near Haram',
      'Visa processing assistance',
      'Private airport transfers',
      'Guided ziyarat in Makkah & Madinah',
      'Daily breakfast included',
    ],
  },
  {
    title: 'Premium Umrah',
    duration: '30 Days',
    description: 'Our most exclusive offering with luxury accommodations and dedicated concierge support.',
    features: [
      'Return airfare (business class available)',
      '5-star hotel near Haram',
      'Priority visa processing',
      'Private chauffeur service',
      'Personal travel coordinator',
      'All meals included',
      'Extended ziyarat program',
    ],
  },
];

export default function UmrahPackages() {
  return (
    <>
      <div className={styles.pageHero}>
        <div className="container">
          <Link href="/packages" className={styles.backLink}>
            <ArrowLeft size={16} />
            All Packages
          </Link>
          <h1 className={`heading-xl ${styles.pageHeroTitle}`}>Umrah Packages</h1>
          <p className={styles.pageHeroText}>
            Carefully curated spiritual journeys with premium accommodations and seamless travel arrangements.
          </p>
        </div>
      </div>

      <div className={styles.divider} />

      <section className={`section ${styles.sectionAlt}`}>
        <div className="container">
          <div className={styles.packagesGrid}>
            {umrahPackages.map((pkg, index) => (
              <div
                key={index}
                className={`glass-panel service-card-hover ${styles.packageCard}`}
              >
                <div className={styles.packageIcon}>
                  <Moon size={40} strokeWidth={1.5} />
                </div>
                <h3 className={styles.packageTitle}>{pkg.title}</h3>
                <span className={styles.packageDuration}>{pkg.duration}</span>
                <p className={styles.packageDesc}>{pkg.description}</p>
                <ul className={styles.packageFeatures}>
                  {pkg.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>
                <Link href="/contact" className={`btn btn-primary ${styles.packageCta}`}>
                  Inquire Now
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${styles.ctaSection}`}>
        <div className="container">
          <h2 className={`heading-lg ${styles.ctaTitle}`}>Looking for something tailored?</h2>
          <p className={styles.ctaText}>
            Every pilgrim&apos;s journey is unique. Contact us to customize your Umrah package to your exact needs.
          </p>
          <Link href="/contact" className="btn btn-primary">
            Request a Custom Package
          </Link>
        </div>
      </section>
    </>
  );
}
