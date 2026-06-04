"use client";

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Compass, Gem, Clock } from 'lucide-react';
import Threads from '../components/Threads';
import styles from './page.module.css';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.25, 0.8, 0.25, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 }
  }
};

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className={styles.hero}>
        <Threads
          amplitude={1.2}
          distance={0}
          color={[37 / 255, 99 / 255, 235 / 255]}
          enableMouseInteraction={true}
        />

        <div className={styles.heroContent}>
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
          >
            <motion.h1 className={`heading-xl`} variants={fadeUp}>
              Redefining <span className="text-secondary">Luxury</span> Travel
            </motion.h1>

            <motion.p className={`text-lead ${styles.heroSubtitle}`} variants={fadeUp}>
              Experience the world with unparalleled elegance. We curate exclusive, tailor-made journeys for the most discerning travelers.
            </motion.p>

            <motion.div className={styles.heroActions} variants={fadeUp}>
              <Link href="/services" className="btn btn-primary">
                Explore Services
              </Link>
              <Link href="/contact" className="btn btn-outline">
                Plan Your Journey
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className={`section ${styles.features}`}>
        <div className="container">
          <motion.div
            className="text-center"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.h2 className="heading-lg" variants={fadeUp}>The Royal Difference</motion.h2>
            <motion.p className="text-lead" style={{ margin: '0 auto' }} variants={fadeUp}>
              We go beyond standard itineraries to provide a concierge-level service that ensures every aspect of your journey is absolutely flawless.
            </motion.p>
          </motion.div>

          <motion.div
            className={styles.featuresGrid}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            {[
              {
                icon: <Compass size={32} strokeWidth={1.5} />,
                title: "Bespoke Itineraries",
                desc: "Every trip is custom-designed around your unique preferences, schedule, and sophisticated travel style."
              },
              {
                icon: <Gem size={32} strokeWidth={1.5} />,
                title: "VIP Access",
                desc: "Enjoy exclusive upgrades, private viewings, and priority access to elite properties and events worldwide."
              },
              {
                icon: <Clock size={32} strokeWidth={1.5} />,
                title: "24/7 Concierge",
                desc: "Our dedicated artisan travel designers are available around the clock to flawlessly execute your journey."
              }
            ].map((feature, i) => (
              <motion.div key={i} className={`glass-panel ${styles.featureCard}`} variants={fadeUp}>
                <div className={styles.featureIconWrapper}>
                  {feature.icon}
                </div>
                <h3 className={styles.featureTitle}>{feature.title}</h3>
                <p className={styles.featureText}>{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Destinations Preview */}
      <section className={styles.destinations}>
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="text-center"
          >
            <h2 className="heading-lg" style={{ marginBottom: '0.5rem' }}>Curated Destinations</h2>
            <p className="text-lead mx-auto" style={{ margin: '0 auto' }}>Discover our hand-picked collection of extraordinary places.</p>
          </motion.div>

          <motion.div
            className={styles.destScrollWrapper}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.div className={styles.destCard} variants={fadeUp}>
              <Image src="/umrah.webp" alt="Umrah Packages" fill className={styles.destImage} />
              <div className={styles.destOverlay}>
                <span className={styles.destSubtitle}>Saudi Arabia</span>
                <h3 className={styles.destTitle}>Umrah Packages</h3>
              </div>
            </motion.div>
            <motion.div className={styles.destCard} variants={fadeUp}>
              <Image src="/UK.jpg" alt="United Kingdom" fill className={styles.destImage} />
              <div className={styles.destOverlay}>
                <span className={styles.destSubtitle}>Europe</span>
                <h3 className={styles.destTitle}>United Kingdom</h3>
              </div>
            </motion.div>
            <motion.div className={styles.destCard} variants={fadeUp}>
              <Image src="/USA.jpg" alt="USA" fill className={styles.destImage} />
              <div className={styles.destOverlay}>
                <span className={styles.destSubtitle}>North America</span>
                <h3 className={styles.destTitle}>USA</h3>
              </div>
            </motion.div>
            <motion.div className={styles.destCard} variants={fadeUp}>
              <Image src="/CANADA.jpg" alt="Canada" fill className={styles.destImage} />
              <div className={styles.destOverlay}>
                <span className={styles.destSubtitle}>North America</span>
                <h3 className={styles.destTitle}>Canada</h3>
              </div>
            </motion.div>
            <motion.div className={styles.destCard} variants={fadeUp}>
              <Image src="/maldives.jpeg" alt="Maldives" fill className={styles.destImage} />
              <div className={styles.destOverlay}>
                <span className={styles.destSubtitle}>Indian Ocean</span>
                <h3 className={styles.destTitle}>The Maldives</h3>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`section ${styles.cta}`}>
        <div className="container">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
          >
            <motion.h2 className={`heading-lg ${styles.ctaTitle}`} variants={fadeUp}>
              Begin Your <span className="text-secondary">Journey</span>
            </motion.h2>
            <motion.p className={`text-lead ${styles.ctaText}`} variants={fadeUp}>
              Contact our expert travel designers today to start orchestrating your next masterpiece of a luxury getaway.
            </motion.p>
            <motion.div variants={fadeUp}>
              <Link href="/contact" className="btn btn-primary">
                Consult With Us
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
