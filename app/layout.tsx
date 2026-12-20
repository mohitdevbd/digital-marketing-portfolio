import type {Metadata} from 'next';
import './globals.css';
export const metadata: Metadata = {
  title: 'Digital Marketing Expert | Web Strategist',
  description: 'High-end personal portfolio for a Digital Marketing Expert focusing on ROI and growth.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body className="bg-[#050505] text-white antialiased selection:bg-teal-500/30" suppressHydrationWarning><aside style={{position:"fixed",bottom:6,right:6,zIndex:9999,color:"white",background:"#171d29",padding:6,fontSize:12,pointerEvents:"none"}}>Illustrative content</aside>
        {children}
      </body>
    </html>
  );
}
