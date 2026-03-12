import { Playfair_Display, Inter } from 'next/font/google';
import './globals.css';

const heading = Playfair_Display({ 
  subsets: ['latin'], 
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-heading' 
});

const body = Inter({ 
  subsets: ['latin'], 
  variable: '--font-body',
  weight: ['300', '400', '500', '600', '700'],
});

export const metadata = {
  title: 'Haz Treats | Best Yoghurt in Lagos & Ibadan',
  description: 'Indulge in the freshest, creamiest gourmet yoghurt creations and premium catering services.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${heading.variable} ${body.variable} font-sans antialiased bg-[#FDFBF7]`}>
        <div className="max-w-[1600px] mx-auto min-h-screen relative shadow-[0_0_100px_rgba(0,0,0,0.03)] bg-[#FDFBF7]">
          {children}
        </div>
      </body>
    </html>
  );
}