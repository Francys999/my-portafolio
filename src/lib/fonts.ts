import { Archivo, JetBrains_Mono } from "next/font/google";

/**
 * Two families, and only two.
 *
 * Archivo carries the voice — a grotesque with enough weight range to go
 * from a whisper (200) to the wordmark (900) without changing personality.
 * JetBrains Mono carries the machine — labels, indices, metadata, timestamps.
 *
 * The tension between those two registers *is* the brand: a person and the
 * instrument they build with.
 */
export const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
  weight: ["200", "300", "400", "500", "600", "700", "900"],
});

export const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
  weight: ["300", "400", "500"],
});
