import Header from '../components/Header';
import Footer from '../components/Footer';
import './globals.css';

export const metadata = {
  title: 'Royal Travel Services | Premium Luxury Travel',
  description: 'Experience the world with unparalleled luxury and comfort. We curate the most exquisite travel experiences tailored to your desires.',
};

export default function RootLayout({ children }) {
  return (
<html lang="en">
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
  </head>
  <body>
    <Header />
    <main>{children}</main>
    <Footer />
  </body>
</html>
  );
}
