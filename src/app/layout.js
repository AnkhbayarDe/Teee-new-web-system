import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AiChat from '@/components/AiChat';
import ThemeProvider from '@/components/ThemeProvider';

export const metadata = {
  title: 'TEE - The Essential Engineering Education',
  description: 'Боловсролыг инженерчлэв. 3-9 дүгээр ангийн сурагчдад зориулсан дижитал технологийн хөтөлбөр.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="mn" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <AiChat />
        </ThemeProvider>
      </body>
    </html>
  );
}
