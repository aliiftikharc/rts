import Link from 'next/link';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brand}>
            <Link href="/" className={styles.logo}>
              Royal Travel Services
            </Link>
            <p className={styles.desc}>
              Experience the world with unparalleled luxury and comfort. We curate the most exquisite travel experiences tailored to your desires.
            </p>
          </div>
          
          <div>
            <h4 className={styles.title}>Company</h4>
            <ul className={styles.links}>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/services">Our Services</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className={styles.title}>Services</h4>
            <ul className={styles.links}>
              <li><Link href="/services">Visa Applications</Link></li>
              <li><Link href="/services">Hotel Booking</Link></li>
              <li><Link href="/services">Air Tickets</Link></li>
              <li><Link href="/services">Umrah Packages</Link></li>
              <li><Link href="/services">North of Pakistan</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className={styles.title}>Contact</h4>
            <ul className={styles.links}>
              <li>royaltravelfaisalabad@hotmail.com</li>
              <li>+923004894579</li>
              <li>Ahmad Mansion Sarghoda Road<br/>Faisalabad</li>
            </ul>
          </div>
        </div>
        
        <div className={styles.bottom}>
          <p>&copy; 1967 - {new Date().getFullYear()} Royal Travel Services. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
