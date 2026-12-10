// Copie de freelance/sites/_salks : ne pas modifier ici, relancer sync.mjs.
import { Inter, JetBrains_Mono, Sora } from 'next/font/google';

/* Polices du kit (téléchargées au build et servies par le site : aucun appel à Google côté visiteur). */
const sora = Sora({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--font-sora', display: 'swap' });
const inter = Inter({ subsets: ['latin'], weight: ['400', '500', '600', '700'], variable: '--font-inter', display: 'swap' });
const jb = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '600'], variable: '--font-jb', display: 'swap' });

/** À poser sur <html className={fontVars}>. */
export const fontVars = `${sora.variable} ${inter.variable} ${jb.variable}`;
