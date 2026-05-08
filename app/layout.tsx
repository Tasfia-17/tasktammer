import type { Metadata } from 'next'
import './globals.css'
export const metadata: Metadata = {
  title: 'TaskTammer — Quest Board for Kids',
  description: 'Turn chores into quests. Remove mom from the negotiation loop.',
}
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div id="main">{children}</div>
      </body>
    </html>
  )
}
