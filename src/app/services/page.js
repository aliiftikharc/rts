import Link from 'next/link';
import { FileBadge, Hotel, Plane, Moon, Mountain } from 'lucide-react';

export const metadata = {
  title: 'Our Services | Royal Travel Services',
  description: 'Explore the bespoke travel services offered by Royal Travel Services.',
};

export default function Services() {
  const services = [
    {
      title: 'Visa Applications',
      desc: 'Seamless and hassle-free visa processing for destinations worldwide.',
      icon: <FileBadge size={40} strokeWidth={1.5} />
    },
    {
      title: 'Hotel Booking',
      desc: 'Exclusive rates and perks at the world’s most luxurious and premium hotels.',
      icon: <Hotel size={40} strokeWidth={1.5} />
    },
    {
      title: 'Air Tickets',
      desc: 'Premium flight bookings including first-class and business class.',
      icon: <Plane size={40} strokeWidth={1.5} />
    },
    {
      title: 'Umrah Packages',
      desc: 'Carefully curated spiritual journeys with premium accommodations and transport.',
      icon: <Moon size={40} strokeWidth={1.5} />
    },
    {
      title: 'North of Pakistan',
      desc: 'Exclusive tours to the breathtaking mountainous landscapes of northern Pakistan.',
      icon: <Mountain size={40} strokeWidth={1.5} />
    }
  ];

  return (
    <>
      <div style={{ paddingTop: '150px', backgroundColor: 'var(--primary)', color: '#fff', paddingBottom: '4rem', textAlign: 'center' }}>
        <div className="container">
          <h1 className="heading-xl animate-fade-in-up" style={{ color: '#fff' }}>Our Services</h1>
          <p className="animate-fade-in-up delay-100" style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.2rem', color: 'rgba(255,255,255,0.8)' }}>
            Comprehensive travel management tailored to your exact needs.
          </p>
        </div>
      </div>
      <div style={{ height: '1px', backgroundColor: 'var(--secondary)', width: '100%' }}></div>
      <section className="section" style={{ backgroundColor: 'var(--primary-light)' }}>
        <div className="container">
          <div style={{ 
            display: 'flex', 
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '2.5rem'
          }}>
            {services.map((service, index) => (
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
                  {service.icon}
                </div>
                <h3 className="heading-md" style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--accent)' }}>{service.title}</h3>
                <p className="text-lead" style={{ fontSize: '1rem', marginBottom: '0', color: 'var(--text-muted)', lineHeight: '1.6' }}>{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ backgroundColor: 'var(--primary)', color: '#fff', textAlign: 'center' }}>
        <div className="container">
          <h2 className="heading-lg" style={{ color: '#fff' }}>Looking for something specific?</h2>
          <p style={{ maxWidth: '600px', margin: '0 auto 2.5rem', fontSize: '1.2rem', color: 'rgba(255,255,255,0.8)' }}>
            Our capabilities extend far beyond what is listed here. If you can dream it, our team can arrange it.
          </p>
          <Link href="/contact" className="btn btn-primary">
            Request a Custom Service
          </Link>
        </div>
      </section>
    </>
  );
}
