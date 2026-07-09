import Image from 'next/image';
import Link from 'next/link';
import styles from './packages.module.css';

export const metadata = {
  title: 'Travel Packages | Royal Travel Services',
  description: 'Browse our curated travel packages including premium Umrah journeys.',
};

const packageCategories = [
  {
    slug: 'umrah',
    title: 'Umrah Packages',
    location: 'Saudi Arabia',
    description: 'Spiritual journeys with premium accommodations, guided tours, and seamless travel arrangements.',
    image: '/umrah.webp',
  },
];

export default function Packages() {
  return (
    <>
      <div className={styles.pageHero}>
        <div className="container">
          <h1 className={`heading-xl ${styles.pageHeroTitle}`}>Our Packages</h1>
          <p className={styles.pageHeroText}>
            Carefully curated travel packages designed for comfort, convenience, and unforgettable experiences.
          </p>
        </div>
      </div>

      <div className={styles.divider} />

      <section className={`section ${styles.sectionAlt}`}>
        <div className="container">
          <div className={styles.categoriesGrid}>
            {packageCategories.map((category) => (
              <Link
                key={category.slug}
                href={`/packages/${category.slug}`}
                className={styles.categoryCard}
              >
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 500px"
                  className={styles.categoryImage}
                />
                <div className={styles.categoryOverlay}>
                  <span className={styles.categoryLocation}>{category.location}</span>
                  <h2 className={styles.categoryTitle}>{category.title}</h2>
                  <p className={styles.categoryDesc}>{category.description}</p>
                  <span className={styles.categoryCta}>View Packages →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${styles.ctaSection}`}>
        <div className="container">
          <h2 className={`heading-lg ${styles.ctaTitle}`}>Need a custom package?</h2>
          <p className={styles.ctaText}>
            Our travel designers can tailor any package to your specific requirements and preferences.
          </p>
          <Link href="/contact" className="btn btn-primary">
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
