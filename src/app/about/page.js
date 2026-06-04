import Link from 'next/link';
import { Award, Shield, Gem } from 'lucide-react';

export const metadata = {
  title: 'About Us | Royal Travel Services',
  description: 'Learn about Royal Travel Services, our history since 1967, and our commitment to luxury.',
};

export default function About() {
  const values = [
    {
      title: 'Excellence',
      desc: 'We accept nothing less than perfection in every detail of your journey.',
      icon: <Award size={40} strokeWidth={1.5} />
    },
    {
      title: 'Discretion',
      desc: 'We value your privacy and handle all arrangements with the utmost confidentiality.',
      icon: <Shield size={40} strokeWidth={1.5} />
    },
    {
      title: 'Exclusivity',
      desc: 'We provide access to experiences and places that are simply unavailable to the general public.',
      icon: <Gem size={40} strokeWidth={1.5} />
    }
  ];

  return (
    <>
      <div style={{ paddingTop: '150px', backgroundColor: 'var(--primary)', color: '#fff', paddingBottom: '4rem', textAlign: 'center' }}>
        <div className="container">
          <h1 className="heading-lg animate-fade-in-up" style={{ color: '#fff', marginBottom: '1rem' }}>About Royal Travel Services</h1>
          <p className="animate-fade-in-up delay-100" style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.2rem', color: 'rgba(255,255,255,0.8)' }}>
            Elevating the standard of luxury travel since 1967.
          </p>
        </div>
      </div>
      <div style={{ height: '1px', backgroundColor: 'var(--secondary)', width: '100%' }}></div>
      <section className="section" style={{ backgroundColor: 'var(--primary-light)' }}>
        <div className="container">
          {/* Our Story - Short and Middle Aligned */}
          <div className="animate-fade-in-up delay-100" style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <h2 className="heading-lg">Our Legacy</h2>
            <p className="text-lead" style={{ margin: '0 auto', maxWidth: '800px', color: 'var(--text-main)', lineHeight: '1.8' }}>
              Founded in 1967, Royal Travel Services was built on a singular vision: to provide discerning travelers with experiences that transcend the ordinary. For over five decades, we have cultivated a global network of premier partners, allowing us to orchestrate flawless, exclusive journeys that cater to your every desire.
            </p>
          </div>

          {/* Core Values Cards (Styled like Services) */}
          <div style={{ 
            display: 'flex', 
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '2.5rem'
          }}>
            {values.map((value, index) => (
              <div 
                key={index} 
                className="animate-fade-in-up glass-panel service-card-hover" 
                style={{ 
                  animationDelay: `${(index % 3) * 100}ms`,
                  padding: '3rem 2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  textAlign: 'center',
                  width: 'calc(33.333% - 1.67rem)',
                  minWidth: '300px'
                }}
              >
                <div style={{ 
                  width: '80px', 
                  height: '80px', 
                  borderRadius: '20px', 
                  background: 'rgba(37, 99, 235, 0.1)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  marginBottom: '1.5rem', 
                  color: 'var(--secondary)' 
                }}>
                  {value.icon}
                </div>
                <h3 className="heading-md" style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--accent)' }}>{value.title}</h3>
                <p className="text-lead" style={{ fontSize: '1rem', marginBottom: '0', color: 'var(--text-muted)', lineHeight: '1.6' }}>{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ backgroundColor: 'var(--primary)', color: '#fff', textAlign: 'center' }}>
        <div className="container text-center">
          <h2 className="heading-lg" style={{ color: '#fff' }}>Meet Our Experts</h2>
          <p className="text-lead mx-auto" style={{ margin: '0 auto 4rem', color: 'rgba(255,255,255,0.8)' }}>
            Our team of seasoned travel designers brings decades of combined experience and firsthand knowledge of the world's finest destinations.
          </p>
          <Link href="/contact" className="btn btn-primary">
            Speak to a Travel Designer
          </Link>
        </div>
      </section>
    </>
  );
}
