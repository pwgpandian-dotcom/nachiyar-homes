import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';
import LoadingScreen from '@/components/LoadingScreen';

export const metadata = {
  title: 'Vasanthakumar Nachiyar Homes | Architecture & Construction Company',
  description:
    'Premier architecture and construction company in Chennai & Devakottai, Tamil Nadu. Specializing in luxury homes, villas, commercial spaces, and 3D elevation design.',
  keywords:
    'construction company Tamil Nadu, architecture Chennai, Devakottai construction, luxury homes, villa construction, 3D elevation design, interior design Tamil Nadu',
  authors: [{ name: 'Vasanthakumar Nachiyar Homes' }],
  metadataBase: new URL('https://nachiyarhomes.com'),
  openGraph: {
    title: 'Vasanthakumar Nachiyar Homes | Architecture & Construction',
    description: 'Building dreams with precision. Premium architecture & construction in Tamil Nadu.',
    url: 'https://nachiyarhomes.com',
    siteName: 'Nachiyar Homes',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vasanthakumar Nachiyar Homes',
    description: 'Premium architecture & construction in Tamil Nadu.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans bg-dark-900 text-white antialiased">
        <LoadingScreen />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
