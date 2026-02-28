import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AiChat from '@/components/AiChat';

export const metadata = {
  title: 'TEE Education — Боловсролыг инженерчлэв',
  description: 'Монголын №1 дижитал технологийн сургууль. Австралийн дижитал технологийн хөтөлбөртэй. 3-9 дүгээр ангийн сурагчдад зориулсан.',
  keywords: ['TEE Education', 'Mongolia', 'coding school', 'digital technology', 'programming for kids'],
};

export default function RootLayout({ children }) {
  return (
    <html lang="mn">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <AiChat />
      </body>
    </html>
  );
}
