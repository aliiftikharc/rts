import ContactMethodDropdown from '../../components/ContactMethodDropdown';

export const metadata = {
  title: 'Contact Us | Royal Travel Services',
  description: 'Get in touch with Royal Travel Services to begin planning your next luxury journey.',
};

export default function Contact() {
  return (
    <>
      <div style={{ paddingTop: '150px', backgroundColor: 'var(--primary)', color: '#fff', paddingBottom: '4rem', textAlign: 'center' }}>
        <div className="container">
          <h1 className="heading-xl animate-fade-in-up" style={{ color: '#fff' }}>Contact Us</h1>
          <p className="animate-fade-in-up delay-100" style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.2rem', color: 'rgba(255,255,255,0.8)' }}>
            Your extraordinary journey begins with a simple conversation. Reach out to our travel designers today.
          </p>
        </div>
      </div>
      <div style={{ height: '1px', backgroundColor: 'var(--secondary)', width: '100%' }}></div>
      <section className="section" style={{ backgroundColor: 'var(--primary-light)' }}>
        <div className="container">
          {/* Contact Info - Single Line & Middle Aligned */}
          <div className="animate-fade-in-up delay-100 contact-info-wrapper">
            <div>
              <h4 style={{ fontSize: '1.2rem', fontFamily: 'var(--font-serif)', color: 'var(--secondary)', marginBottom: '0.5rem' }}>Headquarters</h4>
              <p style={{ color: 'var(--text-muted)' }}>
                Ahmad Mansion Sarghoda Road<br />
                Faisalabad
              </p>
            </div>

            <div className="contact-divider"></div>

            <div>
              <h4 style={{ fontSize: '1.2rem', fontFamily: 'var(--font-serif)', color: 'var(--secondary)', marginBottom: '0.5rem' }}>Contact Details</h4>
              <p style={{ color: 'var(--text-muted)' }}>
                <strong>Phone:</strong> +923004894579<br />
                <strong>Email:</strong> royaltravelfaisalabad@hotmail.com
              </p>
            </div>

            <div className="contact-divider"></div>

            <div>
              <h4 style={{ fontSize: '1.2rem', fontFamily: 'var(--font-serif)', color: 'var(--secondary)', marginBottom: '0.5rem' }}>Office Hours</h4>
              <p style={{ color: 'var(--text-muted)' }}>
                Monday - Saturday: 9:00 AM - 6:00 PM (PKT)<br />
                <em>24/7 Concierge available.</em>
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="animate-fade-in-up delay-200 glass-panel contact-form-wrapper">
            <h3 className="heading-md" style={{ marginBottom: '2rem', textAlign: 'center' }}>Send an Inquiry</h3>
            <form action="https://formsubmit.co/shayaniftikharch@gmail.com" method="POST">
              <input type="hidden" name="_subject" value="New Inquiry from Royal Travel Services" />
              <input type="hidden" name="_captcha" value="false" />
              <div className="contact-form-grid">
                <div>
                  <label htmlFor="name" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>Full Name</label>
                  <input type="text" id="name" name="name" required style={{ width: '100%', padding: '1rem', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', outline: 'none', fontFamily: 'inherit' }} placeholder="John Doe" />
                </div>

                <div>
                  <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>Email Address</label>
                  <input type="email" id="email" name="email" required style={{ width: '100%', padding: '1rem', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', outline: 'none', fontFamily: 'inherit' }} placeholder="john@example.com" />
                </div>
              </div>

              <div className="contact-form-grid">
                <div>
                  <label htmlFor="phone" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>Phone Number</label>
                  <input type="tel" id="phone" name="phone" required style={{ width: '100%', padding: '1rem', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', outline: 'none', fontFamily: 'inherit' }} placeholder="+92 300 1234567" />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>Preferred Contact Method</label>
                  <ContactMethodDropdown />
                </div>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label htmlFor="destination" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>Destination of Interest</label>
                <input type="text" id="destination" name="destination" required style={{ width: '100%', padding: '1rem', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', outline: 'none', fontFamily: 'inherit' }} placeholder="e.g., Amalfi Coast, Maldives" />
              </div>

              <div style={{ marginBottom: '2.5rem' }}>
                <label htmlFor="message" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500', color: 'var(--text-main)' }}>Message</label>
                <textarea id="message" name="message" required rows="5" style={{ width: '100%', padding: '1rem', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', outline: 'none', fontFamily: 'inherit', resize: 'vertical' }} placeholder="Tell us about your ideal journey..."></textarea>
              </div>

              <button type="submit" className="btn btn-primary w-full" style={{ width: '100%' }}>Submit Inquiry</button>
            </form>
          </div>

        </div>
      </section>
    </>
  );
}
