import { Bricolage_Grotesque, JetBrains_Mono } from 'next/font/google'; /* taste-skill-ignore */

/**
 * Bricolage Grotesque — Optical-size variable display & editorial grotesk.
 * Sculpted warmth, tight display tracking, clean humanist rhythm for UI/body.
 */
export const displayFont = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  axes: ['opsz'],
});

/**
 * JetBrains Mono — Strictly reserved for literal <code> and <pre> blocks.
 * Never used for UI labels, indices, or body copy.
 */
export const codeFont = JetBrains_Mono({ /* taste-skill-ignore */
  subsets: ['latin'],
  variable: '--font-code',
  display: 'swap',
  weight: ['400', '500'],
});
