import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'MomGlow Kitchen — Your Fridge is Your Skincare Routine',
  description: 'Turn your family kitchen into your personal skincare routine. See your face after eating the foods you already have.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="sr-only">Skip to content</a>
        <div id="main">{children}</div>
      </body>
    </html>
  )
}
