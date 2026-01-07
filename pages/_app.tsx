import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Space_Grotesk, Inter, JetBrains_Mono } from 'next/font/google';
import CommandPalette from "@/components/CommandPalette";

const spaceGrotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-space' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const jetbrainsMono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jb-mono' });

export default function App({ Component, pageProps }: AppProps) {
  return (
    <main className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} font-sans antialiased bg-background text-foreground selection:bg-neon-green/30 selection:text-neon-green`}>
      <CommandPalette />
      <Component {...pageProps} />
    </main>
  );
}
